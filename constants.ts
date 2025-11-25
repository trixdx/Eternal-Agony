

import { CharacterId, CharacterState, SceneData, StatType, Language } from './types';

export const UI_TRANSLATIONS = {
  [Language.EN]: {
    start: "Begin",
    continue: "Continue",
    load: "Load Echo",
    settings: "Settings",
    library: "Archives",
    language: "Language",
    sound: "Sound",
    volume: "Volume",
    uploadMusic: "Upload Music",
    on: "On",
    off: "Off",
    back: "Back",
    restart: "Restart Cycle",
    loading: "Resonating...",
    clickToContinue: "Click to continue",
    unknown: "Unknown Entity",
    menu: "Menu",
    resume: "Resume",
    save: "Save Echo",
    exit: "Exit to Title",
    gameSaved: "Echo Recorded",
    saveError: "Resonance Failed",
    noSave: "No Echo Found"
  },
  [Language.RU]: {
    start: "Начать",
    continue: "Продолжить",
    load: "Загрузить Эхо",
    settings: "Настройки",
    library: "Архивы",
    language: "Язык",
    sound: "Звук",
    volume: "Громкость",
    uploadMusic: "Загрузить музыку",
    on: "Вкл",
    off: "Выкл",
    back: "Назад",
    restart: "Перезапустить Цикл",
    loading: "Резонанс...",
    clickToContinue: "Нажмите для продолжения",
    unknown: "Неизвестная сущность",
    menu: "Меню",
    resume: "Вернуться",
    save: "Сохранить Эхо",
    exit: "Выйти в Меню",
    gameSaved: "Эхо Записано",
    saveError: "Сбой Резонанса",
    noSave: "Эхо не найдено"
  }
};

export const CHARACTER_TRANSLATIONS: Record<CharacterId, Record<Language, { name: string, description: string, detailedDescription: string }>> = {
  [CharacterId.LUAN]: {
    [Language.EN]: { 
      name: 'Luan', 
      description: 'A warrior forged in forgotten battles. His memory is a shattered mirror.',
      detailedDescription: "Luan is not merely a warrior; he is a vessel constructed from the scattered remnants of fallen heroes. His 'memories' are echoes of battles he never fought. The sword he carries, 'Silence', absorbs the resonance of those it slays, feeding a hunger he does not understand. He seeks his past, unaware that finding it might unravel his very existence."
    },
    [Language.RU]: { 
      name: 'Люан', 
      description: 'Воин, закаленный в забытых битвах. Его память — разбитое зеркало.',
      detailedDescription: "Люан — не просто воин; он сосуд, созданный из разрозненных останков павших героев. Его «воспоминания» — это эхо битв, в которых он никогда не участвовал. Меч, который он носит, «Безмолвие», поглощает резонанс убитых им, питая голод, который он не понимает. Он ищет свое прошлое, не подозревая, что, найдя его, может разрушить само свое существование."
    }
  },
  [CharacterId.CYLENE]: {
    [Language.EN]: { 
      name: 'Cylene', 
      description: 'The enigma wrapped in twilight. She speaks of the "Old Laws" with familiarity.',
      detailedDescription: "Known to some as the 'Twilight Guide', Cylene guards the boundary between the waking world and the Rift. She bears the curse of 'Morpheus'—the ability to shape dreams into reality, but at the cost of her own memories. Every time she guides a soul to the Resonance, she loses a piece of herself. She watches Luan with a mix of pity and fear, knowing the truth of his creation."
    },
    [Language.RU]: { 
      name: 'Сайлин', 
      description: 'Загадка, окутанная сумерками. Она говорит о "Древних Законах" как о старых знакомых.',
      detailedDescription: "Известная некоторым как «Сумеречный Проводник», Сайлин охраняет границу между миром бодрствования и Разломом. Она несет проклятие «Морфея» — способность воплощать сны в реальность, но ценой собственных воспоминаний. Каждый раз, когда она направляет душу к Резонансу, она теряет часть себя. Она смотрит на Люана со смесью жалости и страха, зная правду о его создании."
    }
  },
  [CharacterId.MIEWI]: {
    [Language.EN]: { 
      name: 'Miewi', 
      description: 'An observer who exists between the frames of reality. Her silence is loud.',
      detailedDescription: "Miewi is the 'Anchor'. In a world tearing itself apart between Absolute Harmony and Dissonance, her consciousness holds the laws of physics together. She speaks rarely because her voice carries the power of Command. If she were to scream, reality would shatter. She travels with Luan not to be saved, but to judge if humanity is worth preserving in the next cycle."
    },
    [Language.RU]: { 
      name: 'Мьюи', 
      description: 'Наблюдатель, существующий между кадрами реальности. Её молчание громче крика.',
      detailedDescription: "Мьюи — это «Якорь». В мире, разрывающемся между Абсолютной Гармонией и Диссонансом, её сознание удерживает законы физики воедино. Она говорит редко, потому что её голос несет силу Повеления. Если бы она закричала, реальность бы разбилась. Она путешествует с Люаном не ради спасения, а чтобы судить, достойно ли человечество сохранения в следующем цикле."
    }
  },
  [CharacterId.HUGO]: {
    [Language.EN]: { 
      name: 'Hugo', 
      description: 'A bulwark of raw emotion and physical might. He protects Miewi with devotion.',
      detailedDescription: "Once a scholar, Hugo traded his intellect for brute strength to become Miewi's shield. The runes carved into his flesh are not tattoos, but binding seals that keep his exploding energy contained. Every blow he takes shortens his life. He knows Miewi's secret and carries the burden of silence, viewing Luan as a dangerous variable in an already fragile equation."
    },
    [Language.RU]: { 
      name: 'Хьюго', 
      description: 'Оплот чистой эмоции и физической мощи. Он защищает Мьюи с преданностью.',
      detailedDescription: "Некогда ученый, Хьюго променял свой интеллект на грубую силу, чтобы стать щитом Мьюи. Руны, вырезанные на его плоти — не татуировки, а сдерживающие печати, которые удерживают его взрывающуюся энергию. Каждый удар, который он принимает, сокращает его жизнь. Он знает тайну Мьюи и несет бремя молчания, рассматривая Люана как опасную переменную в и без того хрупком уравнении."
    }
  },
  [CharacterId.ORIE]: {
    [Language.EN]: { 
      name: 'Orie', 
      description: 'The weaver of threads. She stands in the shadows, nudging fate with whispers.',
      detailedDescription: "Orie serves neither light nor dark; she serves the 'Narrative'. She perceives time not as a line, but as a musical score. By pulling unseen strings, she manipulates encounters to ensure the 'Song' reaches its crescendo. She views individual suffering as necessary tension for a beautiful resolution. Is she a villain, or the only one seeing the bigger picture?"
    },
    [Language.RU]: { 
      name: 'Ориэй', 
      description: 'Ткачиха нитей. Она стоит в тени, подталкивая судьбу шепотом.',
      detailedDescription: "Ориэй не служит ни свету, ни тьме; она служит «Повествованию». Она воспринимает время не как линию, а как музыкальную партитуру. Дергая за невидимые нити, она манипулирует встречами, чтобы «Песнь» достигла своего крещендо. Она рассматривает индивидуальные страдания как необходимое напряжение для красивого разрешения. Злодейка ли она, или единственная, кто видит общую картину?"
    }
  },
  [CharacterId.NEIRO]: {
    [Language.EN]: { 
      name: 'Neiro', 
      description: 'The mediator seeking a middle path in a polarized world.',
      detailedDescription: "Neiro seeks to build bridges where only walls exist. A pacifist in a war of gods, his refusal to choose a side makes him an enemy to both. His scales do not measure weight, but 'Karma'. He hopes to find a third path—'Silence'—where neither Harmony nor Dissonance rules, unaware that Silence is the death of all vibration, the end of existence itself."
    },
    [Language.RU]: { 
      name: 'Нейро', 
      description: 'Посредник, ищущий срединный путь в полярном мире.',
      detailedDescription: "Нейро стремится строить мосты там, где существуют лишь стены. Пацифист в войне богов, его отказ выбрать сторону делает его врагом для обеих. Его весы измеряют не вес, а «Карму». Он надеется найти третий путь — «Тишину» — где не правит ни Гармония, ни Диссонанс, не подозревая, что Тишина — это смерть любой вибрации, конец самого существования."
    }
  },
  [CharacterId.AL_FION]: {
    [Language.EN]: { 
      name: 'Al-Fion', 
      description: 'The blinding light of Absolute Harmony. It seeks to unify all existence.',
      detailedDescription: "The entity of pure order. Al-Fion desires a crystalline universe where nothing changes, nothing decays, and nothing hurts. It is the peace of a frozen lake. To Al-Fion, free will is a disease that causes unnecessary suffering. It calls to Luan, promising an end to his confusion in exchange for his eternal servitude."
    },
    [Language.RU]: { 
      name: 'Аль-Фион', 
      description: 'Ослепительный свет Абсолютной Гармонии. Стремится объединить все сущее.',
      detailedDescription: "Сущность чистого порядка. Аль-Фион жаждет кристаллической вселенной, где ничто не меняется, ничто не разлагается и ничто не причиняет боль. Это покой замерзшего озера. Для Аль-Фиона свобода воли — это болезнь, причиняющая ненужные страдания. Он взывает к Люану, обещая положить конец его замешательству в обмен на его вечное служение."
    }
  },
  [CharacterId.OM_GRAUNN]: {
    [Language.EN]: { 
      name: 'Om-Grounn', 
      description: 'The roaring darkness of Dissonance. It demands chaos and suffering.',
      detailedDescription: "The primal scream. Om-Grounn is the fire that burns, the cell that mutates, the emotion that overwhelms. It believes that pain is the only proof of life. A world without conflict is a dead world. It tempts the characters to embrace their trauma and use it as fuel to burn down the old laws."
    },
    [Language.RU]: { 
      name: 'Ом-Граунн', 
      description: 'Ревущая тьма Диссонанса. Требует хаоса и страдания.',
      detailedDescription: "Первобытный крик. Ом-Граунн — это огонь, который жжет, клетка, которая мутирует, эмоция, которая переполняет. Он верит, что боль — единственное доказательство жизни. Мир без конфликтов — мертвый мир. Он искушает персонажей принять свою травму и использовать её как топливо, чтобы сжечь старые законы."
    }
  },
  [CharacterId.NARRATOR]: {
    [Language.EN]: { name: 'System', description: '', detailedDescription: '' },
    [Language.RU]: { name: 'Система', description: '', detailedDescription: '' }
  }
};

// Text colors for dialogue
export const CHARACTER_THEMES: Record<CharacterId, string> = {
  [CharacterId.LUAN]: '#e4e4e7', // Zinc-200 (Neutral/Silver)
  [CharacterId.CYLENE]: '#c084fc', // Purple-400 (Mystic)
  [CharacterId.MIEWI]: '#fcd34d', // Amber-300 (Gold)
  [CharacterId.HUGO]: '#f87171', // Red-400 (Aggressive)
  [CharacterId.ORIE]: '#94a3b8', // Slate-400 (Cold)
  [CharacterId.NEIRO]: '#34d399', // Emerald-400 (Balance)
  [CharacterId.AL_FION]: '#fef08a', // Yellow-200 (Light)
  [CharacterId.OM_GRAUNN]: '#7f1d1d', // Red-900 (Darkness)
  [CharacterId.NARRATOR]: '#a1a1aa' // Zinc-400 (System)
};

export const INITIAL_CHARACTERS: Record<CharacterId, CharacterState> = {
  [CharacterId.LUAN]: {
    id: CharacterId.LUAN,
    name: 'Luan',
    description: 'Warrior / Broken Memory',
    stats: {
      [StatType.HEALTH]: 100,
      [StatType.MEMORY]: 10,
      [StatType.EMOTION]: 50,
      [StatType.RESONANCE]: 0
    }
  },
  [CharacterId.CYLENE]: {
    id: CharacterId.CYLENE,
    name: 'Cylene',
    description: 'The Mystery',
    stats: {
      [StatType.HEALTH]: 80,
      [StatType.MEMORY]: 100,
      [StatType.EMOTION]: 40,
      [StatType.RESONANCE]: 20
    }
  },
  [CharacterId.MIEWI]: {
    id: CharacterId.MIEWI,
    name: 'Miewi',
    description: 'Quiet Observer',
    isHidden: true, // True role hidden initially
    stats: {
      [StatType.HEALTH]: 60,
      [StatType.MEMORY]: 100,
      [StatType.EMOTION]: 90,
      [StatType.RESONANCE]: 100
    }
  },
  [CharacterId.HUGO]: {
    id: CharacterId.HUGO,
    name: 'Hugo',
    description: 'Protector',
    stats: {
      [StatType.HEALTH]: 120,
      [StatType.MEMORY]: 70,
      [StatType.EMOTION]: 100,
      [StatType.RESONANCE]: 10
    }
  },
  [CharacterId.ORIE]: {
    id: CharacterId.ORIE,
    name: 'Orie',
    description: 'Mentor',
    stats: {
      [StatType.HEALTH]: 90,
      [StatType.MEMORY]: 100,
      [StatType.EMOTION]: 20,
      [StatType.RESONANCE]: 50
    },
    isHidden: true
  },
  [CharacterId.NEIRO]: {
    id: CharacterId.NEIRO,
    name: 'Neiro',
    description: 'Peacemaker',
    stats: {
      [StatType.HEALTH]: 70,
      [StatType.MEMORY]: 100,
      [StatType.EMOTION]: 60,
      [StatType.RESONANCE]: 60
    },
    isHidden: true
  },
  [CharacterId.AL_FION]: {
    id: CharacterId.AL_FION,
    name: 'Al-Fion',
    description: 'Harmony',
    stats: { [StatType.HEALTH]: 1000, [StatType.MEMORY]: 1000, [StatType.EMOTION]: 0, [StatType.RESONANCE]: 1000 },
    isHidden: true
  },
  [CharacterId.OM_GRAUNN]: {
    id: CharacterId.OM_GRAUNN,
    name: 'Om-Grounn',
    description: 'Dissonance',
    stats: { [StatType.HEALTH]: 1000, [StatType.MEMORY]: 1000, [StatType.EMOTION]: 1000, [StatType.RESONANCE]: 1000 },
    isHidden: true
  },
  [CharacterId.NARRATOR]: {
    id: CharacterId.NARRATOR,
    name: '',
    description: 'System',
    stats: { [StatType.HEALTH]: 0, [StatType.MEMORY]: 0, [StatType.EMOTION]: 0, [StatType.RESONANCE]: 0 },
    isHidden: true
  }
};

export const STORY_SCENES: Record<string, SceneData> = {
  'prologue_start': {
    id: 'prologue_start',
    title: 'Prologue: Awakening',
    description: 'Luan wakes up in a gray void. He has no memory. He encounters Miewi and Hugo for the first time. Miewi watches him intently but says little. Hugo is protective.',
    backgroundImage: 'radial-gradient(circle at center, #2a2a2a 0%, #000000 100%)',
    charactersPresent: [CharacterId.LUAN, CharacterId.MIEWI, CharacterId.HUGO]
  },
  'act1_ruins': {
    id: 'act1_ruins',
    title: 'Act I: Song of Silence',
    description: 'The group enters the Ruins of Silence. They face the "Shadow of Silence". Luan struggles to fight. Miewi secretly intervenes to save him, but Luan thinks it was his own reflex.',
    backgroundImage: 'linear-gradient(to bottom, #1a0f0f, #000000)',
    charactersPresent: [CharacterId.LUAN, CharacterId.MIEWI, CharacterId.CYLENE]
  },
  'act2_labyrinth': {
    id: 'act2_labyrinth',
    title: 'Act II: Labyrinth of Oblivion',
    description: 'Deep in the catacombs. Orie appears, whispering half-truths to Luan. Luan experiences a flashback that is actually Miewi\'s memory, confusing him. The Rift begins to manifest.',
    backgroundImage: 'linear-gradient(to top right, #0f172a, #000000)',
    charactersPresent: [CharacterId.LUAN, CharacterId.ORIE, CharacterId.MIEWI]
  },
  'act3_betrayal': {
    id: 'act3_betrayal',
    title: 'Act III: Heart of the Rift',
    description: 'Temple of False Gods. Cylene awakens as Morpheus. It is revealed that Luan is a construct/vessel. Miewi steps forward, dropping her facade. She is the anchor of reality.',
    backgroundImage: 'conic-gradient(from 180deg at 50% 50%, #312e81 0deg, #000000 180deg, #312e81 360deg)',
    charactersPresent: [CharacterId.LUAN, CharacterId.CYLENE, CharacterId.MIEWI, CharacterId.AL_FION]
  },
  'finale_decision': {
    id: 'finale_decision',
    title: 'Finale: The Last Resonance',
    description: 'The world is shattering. Miewi offers Luan a final choice. The player must choose the ending based on stats and previous interactions.',
    backgroundImage: 'radial-gradient(circle at 50% 50%, #4a0404 0%, #000000 70%)',
    charactersPresent: [CharacterId.MIEWI, CharacterId.LUAN]
  }
};
