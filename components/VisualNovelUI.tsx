
import React, { useEffect, useState, useRef, useMemo } from 'react';
import { GameState, Choice, CharacterId, CharacterState, Language } from '../types';
import { STORY_SCENES, UI_TRANSLATIONS, CHARACTER_TRANSLATIONS, CHARACTER_THEMES } from '../constants';
import CharacterCard from './CharacterCard';
import { audioService } from '../services/audioService';

interface Props {
  gameState: GameState;
  onChoiceSelected: (choice: Choice) => void;
  onMenuOpen: () => void;
}

const VisualNovelUI: React.FC<Props> = ({ gameState, onChoiceSelected, onMenuOpen }) => {
  const { currentSceneId, characterStates, generatedContent, isLoading, language } = gameState;
  const [displayedText, setDisplayedText] = useState('');
  const [currentDialogueIndex, setCurrentDialogueIndex] = useState(-1); // -1 is narrative, 0+ is dialogue
  const [showChoices, setShowChoices] = useState(false);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const uiText = UI_TRANSLATIONS[language] || UI_TRANSLATIONS[Language.EN];

  // Dust particles generation
  const particles = useMemo(() => {
    return [...Array(20)].map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      duration: 10 + Math.random() * 20,
      delay: Math.random() * 5,
    }));
  }, []);

  // Reset when content changes
  useEffect(() => {
    if (!generatedContent) return;
    setDisplayedText('');
    setCurrentDialogueIndex(-1);
    setShowChoices(false);
  }, [generatedContent]);

  // Ensure full text is displayed when choices appear (fixes skipped typing)
  useEffect(() => {
    if (showChoices && generatedContent?.dialogue?.length) {
      const lastLine = generatedContent.dialogue[generatedContent.dialogue.length - 1];
      if (lastLine) {
        setDisplayedText(lastLine.text);
      }
    }
  }, [showChoices, generatedContent]);

  // Typewriter effect
  useEffect(() => {
    if (!generatedContent || showChoices) return;

    let targetText = '';
    if (currentDialogueIndex === -1) {
      targetText = generatedContent.narrative || '';
    } else if (generatedContent.dialogue && currentDialogueIndex < generatedContent.dialogue.length && generatedContent.dialogue[currentDialogueIndex]) {
      targetText = generatedContent.dialogue[currentDialogueIndex].text || '';
    } else if (currentDialogueIndex >= (generatedContent.dialogue?.length || 0)) {
      setShowChoices(true);
      return;
    }

    let index = 0;
    const speed = 20;

    const timer = setInterval(() => {
      setDisplayedText(targetText.substring(0, index + 1));
      
      // Play soft typewriter click every 3 characters to avoid spam
      if (index % 3 === 0) {
        audioService.playTypewriterSound();
      }

      index++;
      if (index >= targetText.length) {
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [currentDialogueIndex, generatedContent, showChoices]);

  const handleNextClick = () => {
    if (!generatedContent || isLoading) return;
    
    // Play transition sound
    audioService.playNextSound();

    if (generatedContent.dialogue && currentDialogueIndex < generatedContent.dialogue.length - 1) {
      setCurrentDialogueIndex(prev => prev + 1);
    } else {
      setShowChoices(true);
    }
  };

  const getActiveSpeaker = (): CharacterId | null => {
    if (showChoices && generatedContent?.dialogue?.length) {
       // Return the speaker of the LAST line if we are in choice mode
       return generatedContent.dialogue[generatedContent.dialogue.length - 1].speaker;
    }
    if (currentDialogueIndex >= 0 && generatedContent?.dialogue?.[currentDialogueIndex]) {
      return generatedContent.dialogue[currentDialogueIndex].speaker;
    }
    return null;
  };

  // Determine text color based on speaker
  const activeSpeakerId = getActiveSpeaker();
  const textColor = activeSpeakerId ? CHARACTER_THEMES[activeSpeakerId] : '#d4d4d8'; // Default to zinc-300

  // Full Screen Transition Overlay (between scenes/choices when loading)
  const showTransitionLoader = isLoading;

  if (!generatedContent && !isLoading) return null;

  const charTranslation = activeSpeakerId ? CHARACTER_TRANSLATIONS[activeSpeakerId]?.[language] : null;
  const activeSpeakerName = charTranslation?.name || activeSpeakerId || '';
  
  // Logic to get emotion
  const activeSpeakerEmotion = (showChoices && generatedContent?.dialogue?.length) 
      ? generatedContent.dialogue[generatedContent.dialogue.length - 1].emotion
      : (currentDialogueIndex >= 0 && generatedContent?.dialogue?.[currentDialogueIndex]) 
        ? generatedContent.dialogue[currentDialogueIndex].emotion 
        : '';

  const presentCharacters = (Object.values(characterStates) as CharacterState[]).filter(c => 
     c.id === CharacterId.LUAN || c.id === CharacterId.MIEWI || c.id === activeSpeakerId
  );

  const backgroundStyle = STORY_SCENES[currentSceneId]?.backgroundImage || 'background: #000';

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-void-black text-white font-novel select-none">
      
      {/* Background Layer with Transition for Glow Effect */}
      <div 
        className={`absolute inset-0 transition-all duration-1000 transform
          ${showChoices ? 'scale-105 blur-2xl brightness-150 opacity-60' : 'scale-100 blur-0 brightness-100 opacity-100'}
        `}
        style={{ background: backgroundStyle }}
      />
      
      {/* Choice Mode Overlay - The "Glow" Backdrop */}
      <div 
        className={`absolute inset-0 bg-resonance-gold/5 pointer-events-none transition-opacity duration-1000 
        ${showChoices ? 'opacity-100' : 'opacity-0'}`} 
      />

      {/* Atmospheric Particles */}
      <div className={`absolute inset-0 pointer-events-none overflow-hidden transition-opacity duration-700 ${showChoices ? 'opacity-20' : 'opacity-100'}`}>
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute bg-white rounded-full opacity-10"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: '4px',
              height: '4px',
              animation: `float ${p.duration}s infinite linear`,
              animationDelay: `-${p.delay}s`
            }}
          />
        ))}
      </div>

      {/* Vignette */}
      <div className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 ${showChoices ? 'opacity-0' : 'opacity-100'}`}
           style={{ background: 'radial-gradient(circle at center, transparent 0%, rgba(5,5,5,0.2) 60%, rgba(0,0,0,0.9) 100%)' }}>
      </div>

      {/* Menu Button */}
      <button 
        onClick={onMenuOpen}
        onMouseEnter={() => audioService.playHoverSound()}
        className="absolute top-6 left-6 z-40 text-zinc-500 hover:text-white uppercase tracking-widest text-xs font-serif transition-colors"
      >
         [ {uiText.menu} ]
      </button>

      {/* Transition Loader Overlay */}
      {showTransitionLoader && (
        <div className="absolute inset-0 z-[100] bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center animate-fade-in">
           <div className="w-16 h-16 border-4 border-zinc-800 border-t-resonance-gold rounded-full animate-spin mb-6"></div>
           <p className="text-resonance-gold font-serif tracking-[0.3em] uppercase text-sm animate-pulse">{uiText.loading}</p>
        </div>
      )}

      {/* Character Stage - Floating Right Side */}
      {!showChoices && !showTransitionLoader && (
        <div className="absolute top-0 bottom-0 right-10 flex flex-col justify-center gap-4 z-10 pointer-events-none">
           {presentCharacters.map(char => (
              <div key={char.id} className={`transition-all duration-700 transform ${char.id === activeSpeakerId ? 'scale-110 translate-x-0 opacity-100' : 'scale-90 translate-x-4 opacity-40 blur-[1px]'}`}>
                <CharacterCard 
                  character={char} 
                  isActive={char.id === activeSpeakerId} 
                  language={language}
                />
              </div>
            ))}
        </div>
      )}

      {/* FULL SCREEN CHOICE UI */}
      {showChoices && !isLoading && generatedContent && (
        <div className="absolute inset-0 z-50 flex items-center justify-center animate-fade-in bg-black/40">
           {/* Glass Container for Buttons */}
           <div className="w-full max-w-4xl px-4 flex flex-col items-center gap-8">
              
              {/* LAST DIALOGUE CONTEXT */}
              <div className="text-center space-y-4 mb-4 animate-float-subtle w-full max-w-2xl bg-black/20 backdrop-blur-sm p-6 rounded-3xl border border-white/5">
                  {activeSpeakerName && activeSpeakerId !== CharacterId.NARRATOR && (
                      <div className="font-serif tracking-[0.2em] uppercase text-sm font-bold flex items-center justify-center gap-3" style={{ color: textColor }}>
                          <span className="h-[1px] w-8 bg-current opacity-50"></span>
                          {activeSpeakerName}
                          <span className="h-[1px] w-8 bg-current opacity-50"></span>
                      </div>
                  )}
                  <p 
                    className="text-2xl md:text-3xl font-novel leading-relaxed italic opacity-90 drop-shadow-lg"
                    style={{ color: textColor }}
                  >
                      "{displayedText}"
                  </p>
              </div>

              <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-zinc-500 to-transparent"></div>

              <div className="w-full flex flex-col gap-4">
                {generatedContent.choices.map((choice, index) => (
                  <button
                    key={choice.id}
                    onClick={() => onChoiceSelected(choice)}
                    onMouseEnter={() => audioService.playHoverSound()}
                    className="
                      group relative w-full py-6 md:py-8
                      bg-black/60 backdrop-blur-xl border border-zinc-700/50 
                      rounded-[2rem] 
                      hover:bg-zinc-900 hover:border-zinc-400 hover:scale-[1.02]
                      hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]
                      transition-all duration-300 ease-out
                    "
                  >
                      <div className="flex flex-col items-center gap-2 relative z-10">
                          <span className="text-xl md:text-2xl text-zinc-300 group-hover:text-white font-novel tracking-wide transition-colors">
                            {choice.text}
                          </span>
                      </div>
                      
                      {/* Inner Glow Effect on Hover */}
                      <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </button>
                ))}
              </div>
           </div>
        </div>
      )}

      {/* Dialogue Area - Hides when making choices or loading */}
      <div 
        className={`
            absolute bottom-10 left-4 right-4 md:left-24 md:right-24 z-20 transition-all duration-700
            ${showChoices || showTransitionLoader ? 'translate-y-full opacity-0' : 'translate-y-0 opacity-100'}
        `}
      >
        <div 
          className="
              mx-auto max-w-5xl
              bg-zinc-950/90 border border-zinc-800 
              rounded-[2.5rem] shadow-2xl
              min-h-[180px] p-8 md:p-10 relative group 
              backdrop-blur-md
          "
          onClick={handleNextClick}
          ref={textContainerRef}
        >
          
          {/* Speaker Capsule */}
          {activeSpeakerId && activeSpeakerId !== CharacterId.NARRATOR && !isLoading && (
             <div className="absolute -top-6 left-12 z-30">
               <div className="bg-black border border-zinc-700 px-8 py-3 rounded-full flex items-center gap-3 shadow-lg">
                  <span className="font-serif font-bold tracking-widest uppercase text-sm" style={{ color: textColor }}>
                      {activeSpeakerName}
                  </span>
                  {activeSpeakerEmotion && (
                      <span className="text-zinc-500 font-sans text-[10px] uppercase tracking-wider border-l border-zinc-700 pl-3">
                          {activeSpeakerEmotion}
                      </span>
                  )}
               </div>
             </div>
          )}

          {/* Text Content */}
          <div className="h-full flex flex-col justify-center">
              <p 
                className="font-novel text-xl md:text-3xl leading-relaxed text-center drop-shadow-md transition-colors duration-500"
                style={{ color: textColor }}
              >
                {displayedText}
              </p>
          </div>

          {/* Next Page Indicator */}
          {!isLoading && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-pulse-soft pointer-events-none opacity-50">
               <div className="w-12 h-1 rounded-full bg-zinc-600"></div>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};

export default VisualNovelUI;
