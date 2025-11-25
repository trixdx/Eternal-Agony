export enum CharacterId {
  LUAN = 'Luan',
  CYLENE = 'Cylene',
  MIEWI = 'Miewi',
  HUGO = 'Hugo',
  ORIE = 'Orie',
  AL_FION = 'Al-Fion',
  OM_GRAUNN = 'Om-Grounn',
  NEIRO = 'Neiro',
  NARRATOR = 'System'
}

export enum StatType {
  HEALTH = 'Health',
  MEMORY = 'Memory',
  EMOTION = 'Emotion',
  RESONANCE = 'Resonance' // Hidden stat for Miewi/Endings
}

export interface CharacterState {
  id: CharacterId;
  name: string;
  stats: Record<StatType, number>;
  description: string;
  isHidden?: boolean; // For Miewi's true nature
}

export enum GamePhase {
  MENU = 'MENU',
  PLAYING = 'PLAYING',
  GAME_OVER = 'GAME_OVER',
  ENDING = 'ENDING'
}

export enum Language {
  EN = 'EN',
  RU = 'RU'
}

export interface DialogueLine {
  speaker: CharacterId;
  text: string;
  emotion?: string; // e.g., "Sorrowful", "Angry"
}

export interface Choice {
  id: string;
  text: string;
  impact?: Partial<Record<CharacterId, Partial<Record<StatType, number>>>>;
  nextSceneId: string;
}

export interface SceneData {
  id: string;
  title: string;
  description: string; // Internal description for the AI
  backgroundImage: string; // Placeholder URL
  charactersPresent: CharacterId[];
  requiredFlags?: string[];
}

export interface GameState {
  phase: GamePhase;
  currentSceneId: string;
  characterStates: Record<CharacterId, CharacterState>;
  history: DialogueLine[];
  flags: string[]; // For tracking story decisions
  isLoading: boolean;
  language: Language;
  generatedContent?: {
    narrative: string;
    dialogue: DialogueLine[];
    choices: Choice[];
  };
}