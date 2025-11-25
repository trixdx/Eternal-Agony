
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { GameState, GamePhase, CharacterId, Choice, StatType, Language, CharacterState } from './types';
import { INITIAL_CHARACTERS, STORY_SCENES, UI_TRANSLATIONS, CHARACTER_TRANSLATIONS } from './constants';
import { generateSceneContent } from './services/geminiService';
import { audioService } from './services/audioService';
import { saveGame, loadGame, hasSaveGame } from './services/storageService';
import VisualNovelUI from './components/VisualNovelUI';
import CharacterIcon from './components/CharacterIcon';

type MenuView = 'MAIN' | 'SETTINGS' | 'LIBRARY';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    phase: GamePhase.MENU,
    currentSceneId: 'prologue_start',
    characterStates: JSON.parse(JSON.stringify(INITIAL_CHARACTERS)), // Deep copy
    history: [],
    flags: [],
    isLoading: false,
    language: Language.EN
  });

  const [menuView, setMenuView] = useState<MenuView>('MAIN');
  const [volume, setVolume] = useState(0.5);
  const [selectedCharId, setSelectedCharId] = useState<CharacterId | null>(null);
  const [showPauseMenu, setShowPauseMenu] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  
  const uiText = UI_TRANSLATIONS[gameState.language];

  // Handle Fullscreen Toggle (F1)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Check for F1 key
      if (e.key === 'F1') {
        e.preventDefault(); // Prevent default browser help window
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen().catch(err => {
            console.error("Error attempting to enable fullscreen:", err);
          });
        } else {
          if (document.exitFullscreen) {
            document.exitFullscreen();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Function to load scene content via Gemini
  const loadScene = useCallback(async (sceneId: string) => {
    const sceneData = STORY_SCENES[sceneId];
    if (!sceneData) {
      console.error(`Scene ${sceneId} not found`);
      return;
    }

    setGameState(prev => ({ ...prev, isLoading: true, currentSceneId: sceneId }));

    const content = await generateSceneContent(sceneData, gameState);

    setGameState(prev => ({
      ...prev,
      isLoading: false,
      generatedContent: content
    }));
  }, [gameState.characterStates, gameState.flags, gameState.language]); 

  // Handle Game Start
  const startGame = () => {
    audioService.playClickSound();
    setGameState(prev => ({ ...prev, phase: GamePhase.PLAYING }));
    loadScene('prologue_start');
  };

  const handleLoadGame = () => {
    audioService.playClickSound();
    const loadedState = loadGame();
    if (loadedState) {
        setGameState(loadedState);
    }
  };

  const handleSaveGame = () => {
    audioService.playClickSound();
    const success = saveGame(gameState);
    setSaveMessage(success ? uiText.gameSaved : uiText.saveError);
    setTimeout(() => setSaveMessage(null), 2000);
  };

  const handlePause = () => {
    audioService.playClickSound();
    setShowPauseMenu(true);
  };

  const handleResume = () => {
    audioService.playClickSound();
    setShowPauseMenu(false);
  };

  const handleExitToMenu = () => {
    audioService.playClickSound();
    setShowPauseMenu(false);
    setGameState(prev => ({ ...prev, phase: GamePhase.MENU }));
    setMenuView('MAIN');
  };

  // Handle Choice Selection
  const handleChoice = (choice: Choice) => {
    audioService.playClickSound(); // Confirm choice
    const nextSceneId = choice.nextSceneId;
    
    // Update Stats based on generic logic (can be refined)
    setGameState(prev => {
      const newStats = { ...prev.characterStates };
      
      // Example: Every choice slightly restores Luan's memory but increases Pain
      if (newStats[CharacterId.LUAN].stats[StatType.MEMORY] < 100) {
        newStats[CharacterId.LUAN].stats[StatType.MEMORY] += 5;
      }

      // Hidden Mechanic: Miewi's Resonance increases as Acts progress
      if (nextSceneId.includes('act')) {
        newStats[CharacterId.MIEWI].stats[StatType.RESONANCE] += 10;
      }

      return {
        ...prev,
        characterStates: newStats,
        history: [...prev.history, ...((prev.generatedContent?.dialogue || []) as any)],
        currentSceneId: nextSceneId
      };
    });

    if (nextSceneId === 'end_game') {
        setGameState(prev => ({ ...prev, phase: GamePhase.ENDING }));
    } else {
        // Just trigger loadScene, isLoading state will handle the UI
        loadScene(nextSceneId);
    }
  };

  // Generate random sparks for menu
  const sparks = useMemo(() => {
    return [...Array(30)].map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: `${Math.random() * 2 + 1}px`,
      delay: `${Math.random() * 5}s`,
      duration: `${Math.random() * 3 + 4}s`
    }));
  }, []);

  // Title rendering helper
  const renderChaoticTitle = (text: string) => {
    return text.split('').map((char, index) => (
      <span
        key={index}
        className="animate-flicker inline-block"
        style={{
          // Much longer duration for slower, rarer flicker
          animationDelay: `${Math.random() * 5}s`,
          animationDuration: `${8 + Math.random() * 7}s` 
        }}
      >
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));
  };

  const toggleLanguage = () => {
    audioService.playClickSound();
    setGameState(prev => ({
        ...prev,
        language: prev.language === Language.EN ? Language.RU : Language.EN
    }));
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    audioService.setVolume(newVol);
  };

  const handleMusicUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      audioService.playClickSound();
      audioService.playUserFile(e.target.files[0]);
    }
  };

  const handleMenuClick = (action: () => void) => {
    audioService.playClickSound();
    action();
  }

  // "MEMORY SHARDS" Button Style - 5 Parts, Exploding Movement
  const MenuButton = ({ onClick, text, disabled = false }: { onClick: () => void; text: string; disabled?: boolean }) => (
    <button 
      onClick={() => {
        if (!disabled) {
            audioService.playClickSound();
            onClick();
        }
      }}
      onMouseEnter={() => {
        if (!disabled) audioService.playHoverSound();
      }}
      disabled={disabled}
      className={`group relative w-80 h-24 bg-transparent focus:outline-none my-3 perspective-[1000px] ${disabled ? 'opacity-30 grayscale cursor-not-allowed' : ''}`}
    >
      {/* Internal Glow on Hover (Shines through seams) - DIMMED */}
      <div className="absolute inset-0 bg-white/10 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Shard 1: Top Left - Moves Up Left */}
      <div 
        className="absolute inset-0 bg-black border border-zinc-800 transition-all duration-500 ease-out group-hover:border-zinc-500 group-hover:-translate-x-4 group-hover:-translate-y-3"
        style={{ clipPath: 'polygon(0% 0%, 60% 0%, 50% 50%, 0% 60%)' }}
      />

      {/* Shard 2: Top Right - Moves Up Right */}
      <div 
        className="absolute inset-0 bg-black border border-zinc-800 transition-all duration-500 ease-out group-hover:border-zinc-500 group-hover:translate-x-4 group-hover:-translate-y-3"
        style={{ clipPath: 'polygon(60.5% 0%, 100% 0%, 100% 60%, 50.5% 50%)' }}
      />

      {/* Shard 3: Bottom Left - Moves Down Left */}
      <div 
        className="absolute inset-0 bg-black border border-zinc-800 transition-all duration-500 ease-out group-hover:border-zinc-500 group-hover:-translate-x-4 group-hover:translate-y-3"
        style={{ clipPath: 'polygon(0% 60.5%, 50% 50.5%, 20% 100%, 0% 100%)' }}
      />

      {/* Shard 4: Bottom Center - Moves Down */}
      <div 
        className="absolute inset-0 bg-black border border-zinc-800 transition-all duration-500 ease-out group-hover:border-zinc-500 group-hover:translate-y-5"
        style={{ clipPath: 'polygon(20.5% 100%, 50.5% 50.5%, 80% 100%)' }}
      />

      {/* Shard 5: Bottom Right - Moves Down Right */}
      <div 
        className="absolute inset-0 bg-black border border-zinc-800 transition-all duration-500 ease-out group-hover:border-zinc-500 group-hover:translate-x-4 group-hover:translate-y-3"
        style={{ clipPath: 'polygon(100% 60.5%, 100% 100%, 80.5% 100%, 50.5% 50.5%)' }}
      />

      {/* Text Overlay - Static */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
        <span className="
            relative block 
            text-zinc-400 font-serif tracking-[0.2em] uppercase text-sm
            transition-colors duration-300
            group-hover:text-white
        ">
            {text}
        </span>
      </div>
    </button>
  );

  // Render Logic
  return (
    <div className="font-novel text-gray-100 bg-void-black min-h-screen selection:bg-agony-red selection:text-white">
      
      {/* MENU PHASE */}
      {gameState.phase === GamePhase.MENU && (
        <div className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
          {/* Menu Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-red-950 animate-pulse-slow"></div>
          
          {/* Central Glow / Light Source */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-resonance-gold/5 blur-[120px] rounded-full pointer-events-none animate-pulse-slow"></div>

          {/* Sparks Effect */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
             {sparks.map((spark) => (
                <div 
                  key={spark.id}
                  className="absolute bg-resonance-gold rounded-full opacity-0 animate-float shadow-[0_0_8px_rgba(212,175,55,0.8)]"
                  style={{
                    left: spark.left,
                    top: spark.top,
                    width: spark.size,
                    height: spark.size,
                    animationDelay: spark.delay,
                    animationDuration: spark.duration
                  }}
                />
             ))}
          </div>
          
          {/* Main Menu Content */}
          {menuView === 'MAIN' && (
              <div className="z-10 text-center space-y-12 p-8 max-w-5xl animate-fade-in flex flex-col items-center">
                <div>
                    <h1 className="text-5xl md:text-8xl font-serif font-bold text-zinc-100 mb-2 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] tracking-[0.1em]">
                    {renderChaoticTitle("Eternal Agony")}
                    </h1>
                    <h2 className="text-xs md:text-sm font-serif text-resonance-gold tracking-[0.8em] uppercase py-2 opacity-60 drop-shadow-md">
                    The Last Resonance
                    </h2>
                </div>
                
                {/* Clean Buttons */}
                <div className="flex flex-col items-center gap-2 pt-12">
                  <MenuButton onClick={startGame} text={uiText.start} />
                  <MenuButton 
                     onClick={handleLoadGame} 
                     text={uiText.load} 
                     disabled={!hasSaveGame()}
                  />
                  <MenuButton onClick={() => setMenuView('SETTINGS')} text={uiText.settings} />
                  <MenuButton onClick={() => setMenuView('LIBRARY')} text={uiText.library} />
                </div>
              </div>
          )}

          {/* Settings Modal - Rectangular */}
          {menuView === 'SETTINGS' && (
             <div className="z-20 w-full max-w-md p-8 animate-fade-in">
                 <div className="relative bg-black/90 backdrop-blur-xl border border-zinc-800 p-10 shadow-2xl">
                     <h2 className="text-2xl font-serif text-resonance-gold text-center mb-10 tracking-[0.2em] border-b border-zinc-800 pb-4 uppercase">
                        {uiText.settings}
                     </h2>
                     
                     <div className="space-y-8 relative z-10">
                         {/* Language Toggle */}
                         <div className="flex items-center justify-between group">
                             <span className="text-lg font-novel text-zinc-400 group-hover:text-zinc-200 transition-colors uppercase tracking-wider">{uiText.language}</span>
                             <button 
                                onClick={toggleLanguage}
                                className="px-8 py-2 border border-zinc-700 hover:border-white text-zinc-400 hover:text-white transition-all uppercase tracking-widest text-xs font-bold"
                             >
                                 {gameState.language === Language.EN ? 'English' : 'Русский'}
                             </button>
                         </div>

                         {/* Volume Slider */}
                         <div className="space-y-3">
                             <div className="flex items-center justify-between">
                                 <span className="text-lg font-novel text-zinc-400 uppercase tracking-wider">{uiText.volume}</span>
                                 <span className="text-xs text-zinc-500 font-mono">{Math.round(volume * 100)}%</span>
                             </div>
                             <input 
                               type="range" 
                               min="0" 
                               max="1" 
                               step="0.05" 
                               value={volume}
                               onChange={handleVolumeChange}
                               className="w-full h-1 bg-zinc-800 appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-resonance-gold"
                             />
                         </div>

                         {/* Upload Music */}
                         <div className="space-y-3 pt-4 border-t border-zinc-900">
                             <span className="text-lg font-novel text-zinc-400 uppercase tracking-wider block mb-2">{uiText.uploadMusic}</span>
                             <label className="flex flex-col items-center justify-center w-full h-24 border border-dashed border-zinc-700 hover:border-resonance-gold hover:bg-zinc-900/50 transition-all cursor-pointer">
                                <span className="text-zinc-500 text-xs uppercase tracking-widest mb-1">Select File</span>
                                <span className="text-zinc-700 text-[10px] uppercase">MP3 / WAV</span>
                                <input type="file" accept=".mp3, .wav" onChange={handleMusicUpload} className="hidden" />
                             </label>
                         </div>
                     </div>

                     <div className="mt-12 flex justify-center relative z-10">
                        <button 
                             onClick={() => { audioService.playClickSound(); setMenuView('MAIN'); }}
                             className="text-zinc-600 hover:text-zinc-300 font-serif tracking-[0.2em] text-xs uppercase transition-colors"
                             onMouseEnter={() => audioService.playHoverSound()}
                        >
                             — {uiText.back} —
                        </button>
                     </div>
                 </div>
             </div>
          )}

          {/* Library Modal */}
          {menuView === 'LIBRARY' && (
             <div className="z-20 w-full max-w-6xl p-4 md:p-8 animate-fade-in h-screen md:h-[90vh] flex flex-col">
                 <div className="relative bg-black/95 backdrop-blur-xl border border-zinc-800 p-6 md:p-10 shadow-2xl flex-1 flex flex-col overflow-hidden">
                     
                     {/* Background Data Streams */}
                     <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">
                         <div className="absolute top-0 left-10 w-[1px] h-full bg-gradient-to-b from-transparent via-zinc-500 to-transparent animate-pulse" />
                         <div className="absolute top-0 right-10 w-[1px] h-full bg-gradient-to-b from-transparent via-zinc-500 to-transparent animate-pulse" style={{ animationDelay: '1s'}} />
                         <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-500 to-transparent animate-pulse" style={{ animationDelay: '2s'}} />
                     </div>

                     <h2 className="text-3xl font-serif text-resonance-gold text-center mb-8 tracking-[0.3em] uppercase shrink-0 drop-shadow-[0_2px_4px_rgba(0,0,0,1)]">
                        {uiText.library}
                     </h2>
                     
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto relative z-10 scrollbar-hide pb-8 px-2">
                        {Object.values(INITIAL_CHARACTERS).filter(c => c.id !== CharacterId.NARRATOR).map((char: CharacterState) => {
                            const trans = CHARACTER_TRANSLATIONS[char.id]?.[gameState.language];
                            const name = trans?.name || char.name;
                            const desc = trans?.description || char.description;
                            
                            return (
                                <div 
                                    key={char.id} 
                                    className="group relative border border-zinc-800 bg-zinc-900/40 p-6 flex flex-col items-center hover:border-resonance-gold/30 hover:bg-black/80 transition-all duration-500 cursor-pointer"
                                    onClick={() => { audioService.playClickSound(); setSelectedCharId(char.id); }}
                                    onMouseEnter={() => audioService.playHoverSound()}
                                >
                                    {/* Top Right + Indicator */}
                                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <span className="text-[10px] text-resonance-gold font-mono">[ + ]</span>
                                    </div>

                                    {/* Animated Icon */}
                                    <div className="mb-6 opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500">
                                        <CharacterIcon id={char.id} className="w-16 h-16 md:w-20 md:h-20" />
                                    </div>
                                    
                                    <div className="text-center w-full relative">
                                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-[1px] bg-zinc-700 group-hover:w-16 group-hover:bg-resonance-gold transition-all duration-500" />
                                        
                                        <h3 
                                          className="text-resonance-gold font-serif text-xl uppercase tracking-[0.15em] mb-1 group-hover:text-white transition-colors decoration-zinc-800 underline underline-offset-4 hover:decoration-resonance-gold inline-block"
                                        >
                                          {name}
                                        </h3>
                                        <span className="text-zinc-600 text-[10px] font-mono tracking-widest uppercase mb-4 block group-hover:text-zinc-500">{char.id}</span>
                                        
                                        <p className="text-zinc-400 font-novel text-sm md:text-base leading-relaxed text-center opacity-80 group-hover:opacity-100 transition-opacity">
                                            {desc}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                     </div>

                     <div className="mt-4 flex justify-center relative z-10 shrink-0 pt-6 border-t border-zinc-800/50">
                        <button 
                             onClick={() => { audioService.playClickSound(); setMenuView('MAIN'); }}
                             className="text-zinc-500 hover:text-white font-serif tracking-[0.2em] text-sm uppercase transition-all duration-300 hover:scale-105"
                             onMouseEnter={() => audioService.playHoverSound()}
                        >
                             — {uiText.back} —
                        </button>
                     </div>

                     {/* DETAIL MODAL */}
                     {selectedCharId && (
                        <div 
                          className="absolute inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-8 animate-fade-in"
                          onClick={() => { audioService.playClickSound(); setSelectedCharId(null); }}
                        >
                           <div 
                             className="max-w-3xl w-full border border-zinc-800 bg-zinc-950 p-10 shadow-2xl relative"
                             onClick={(e) => e.stopPropagation()}
                           >
                              {/* Close Button */}
                              <button 
                                onClick={() => { audioService.playClickSound(); setSelectedCharId(null); }}
                                className="absolute top-4 right-4 text-zinc-600 hover:text-white transition-colors"
                              >
                                [ X ]
                              </button>

                              <div className="flex flex-col items-center">
                                  <div className="mb-8 scale-150">
                                      <CharacterIcon id={selectedCharId} className="w-24 h-24" />
                                  </div>
                                  
                                  <h2 className="text-3xl md:text-4xl font-serif text-resonance-gold tracking-[0.3em] uppercase mb-2">
                                    {CHARACTER_TRANSLATIONS[selectedCharId]?.[gameState.language]?.name}
                                  </h2>
                                  <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-zinc-500 to-transparent mb-8" />
                                  
                                  <div className="max-h-[50vh] overflow-y-auto scrollbar-hide">
                                    <p className="font-novel text-lg md:text-xl text-zinc-300 leading-relaxed text-justify px-4 md:px-10 first-letter:text-4xl first-letter:font-serif first-letter:text-resonance-gold first-letter:mr-2 first-letter:float-left">
                                      {CHARACTER_TRANSLATIONS[selectedCharId]?.[gameState.language]?.detailedDescription}
                                    </p>
                                  </div>

                                  <div className="mt-8 text-xs font-mono text-zinc-700 tracking-widest uppercase">
                                     SECURE ARCHIVE RECORD // {selectedCharId}
                                  </div>
                              </div>
                           </div>
                        </div>
                     )}

                 </div>
             </div>
          )}
          
          <div className="absolute bottom-8 text-[10px] text-zinc-800 font-mono tracking-widest uppercase">
             v1.4.3 • REACT • GEMINI • MEMORY SHARDS
          </div>
        </div>
      )}

      {/* PLAYING PHASE */}
      {gameState.phase === GamePhase.PLAYING && (
        <div className="relative">
            <VisualNovelUI 
                gameState={gameState} 
                onChoiceSelected={handleChoice} 
                onMenuOpen={handlePause}
            />

            {/* PAUSE MENU OVERLAY */}
            {showPauseMenu && (
                <div className="absolute inset-0 z-[60] bg-black/90 backdrop-blur-md flex items-center justify-center animate-fade-in">
                    <div className="w-full max-w-sm bg-zinc-950 border border-zinc-800 p-8 shadow-2xl flex flex-col gap-6 text-center">
                        <h2 className="text-2xl font-serif text-zinc-400 tracking-[0.3em] uppercase mb-4 border-b border-zinc-900 pb-4">
                            {uiText.menu}
                        </h2>
                        
                        <button 
                            onClick={handleResume}
                            className="text-white hover:text-resonance-gold font-novel text-xl tracking-wider hover:scale-105 transition-all"
                            onMouseEnter={() => audioService.playHoverSound()}
                        >
                            {uiText.resume}
                        </button>
                        
                        <button 
                            onClick={handleSaveGame}
                            className="text-zinc-400 hover:text-white font-novel text-lg tracking-wider hover:scale-105 transition-all"
                            onMouseEnter={() => audioService.playHoverSound()}
                        >
                            {uiText.save}
                        </button>

                        <button 
                            onClick={handleExitToMenu}
                            className="text-zinc-600 hover:text-agony-red font-novel text-lg tracking-wider hover:scale-105 transition-all mt-4"
                            onMouseEnter={() => audioService.playHoverSound()}
                        >
                            {uiText.exit}
                        </button>

                        {/* Save Feedback Message */}
                        {saveMessage && (
                            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-resonance-gold text-xs font-mono tracking-widest animate-pulse">
                                {saveMessage}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
      )}

      {/* ENDING PHASE */}
      {gameState.phase === GamePhase.ENDING && (
        <div className="h-screen w-full flex items-center justify-center bg-black">
           <div className="text-center space-y-6 animate-fade-in">
              <h1 className="text-4xl font-serif text-white tracking-widest">The Resonance Has Ended.</h1>
              <p className="text-zinc-500 font-novel text-xl tracking-wide">Your memories have returned to the void.</p>
              <button 
                onClick={() => window.location.reload()}
                className="mt-12 px-10 py-4 border border-zinc-700 hover:border-white text-zinc-400 hover:text-white font-novel uppercase tracking-[0.3em] transition-all duration-500 bg-black hover:bg-zinc-900"
                onMouseEnter={() => audioService.playHoverSound()}
              >
                {uiText.restart}
              </button>
           </div>
        </div>
      )}
    </div>
  );
};

export default App;
