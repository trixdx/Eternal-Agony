import { GoogleGenAI, Type, Schema } from "@google/genai";
import { SceneData, GameState, CharacterId, DialogueLine, Choice, StatType, Language } from "../types";
import { INITIAL_CHARACTERS, CHARACTER_TRANSLATIONS } from "../constants";

// Helper to sanitize JSON string before parsing
const sanitizeJson = (str: string): string => {
  return str.replace(/```json\n?|\n?```/g, '').trim();
};

export const generateSceneContent = async (
  scene: SceneData,
  gameState: GameState
): Promise<{ narrative: string; dialogue: DialogueLine[]; choices: Choice[] }> => {
  
  if (!process.env.API_KEY) {
    console.error("API Key is missing!");
    return {
      narrative: "Error: API Key missing. Please configure the environment.",
      dialogue: [],
      choices: []
    };
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const modelId = "gemini-2.5-flash";

  // Construct context based on game state
  const charStats = gameState.characterStates;
  const luanMemory = charStats[CharacterId.LUAN].stats[StatType.MEMORY];
  const miewiResonance = charStats[CharacterId.MIEWI].stats[StatType.RESONANCE];
  const language = gameState.language || Language.EN;
  
  const systemPrompt = `
    You are the Game Master for a dark Visual Novel titled "Eternal Agony: The Last Resonance".
    
    Current Plot Context:
    - Scene: ${scene.title}
    - Description: ${scene.description}
    - Characters Present: ${scene.charactersPresent.join(', ')}
    
    State Context:
    - Luan Memory: ${luanMemory} (Low = confused, High = awakening)
    - Miewi Resonance: ${miewiResonance} (High = Miewi's true power is leaking through)
    - Language: ${language === Language.RU ? 'Russian (Русский)' : 'English'}
    
    Objective:
    Generate a JSON response containing:
    1. 'narrative': A vivid, emotional description of the current situation (approx 50-80 words). Style: Dark, poetic, mysterious. MUST BE IN ${language === Language.RU ? 'RUSSIAN' : 'ENGLISH'}.
    2. 'dialogue': An array of 3-5 dialogue lines. 
       - 'speaker' field MUST be one of these exact IDs: 'Luan', 'Cylene', 'Miewi', 'Hugo', 'Orie', 'Neiro', 'Al-Fion', 'Om-Grounn', 'System'. DO NOT translate the speaker ID.
       - If Miewi is present, she should be cryptic or silently observant. 
       - If Luan is present, he is confused but determined.
       - Include internal monologues using parenthesis for the speaker 'Luan' or 'Miewi'.
       - 'text' field MUST BE IN ${language === Language.RU ? 'RUSSIAN' : 'ENGLISH'}.
    3. 'choices': An array of exactly 2 or 3 choices for the player (Luan).
       - Each choice needs an 'id', 'text', and 'nextSceneId'.
       - Text MUST BE IN ${language === Language.RU ? 'RUSSIAN' : 'ENGLISH'}.
       - For 'nextSceneId', logic:
         - Prologue -> 'act1_ruins'
         - Act 1 -> 'act2_labyrinth'
         - Act 2 -> 'act3_betrayal'
         - Act 3 -> 'finale_decision'
         - Finale -> 'end_game'
       
    The tone must be serious, melancholic, and tense.
  `;

  const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      narrative: { type: Type.STRING },
      dialogue: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            speaker: { type: Type.STRING },
            text: { type: Type.STRING },
            emotion: { type: Type.STRING },
          },
          required: ['speaker', 'text']
        }
      },
      choices: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            text: { type: Type.STRING },
            nextSceneId: { type: Type.STRING },
          },
          required: ['id', 'text', 'nextSceneId']
        }
      }
    },
    required: ['narrative', 'dialogue', 'choices']
  };

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: systemPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.8, // Slightly creative
      }
    });

    const jsonStr = response.text;
    if (!jsonStr) throw new Error("Empty response from AI");
    
    const parsedData = JSON.parse(sanitizeJson(jsonStr));

    // Map string speakers to Enum robustly
    const mappedDialogue = parsedData.dialogue.map((d: any) => {
      let speakerId = CharacterId.NARRATOR;
      const rawSpeaker = d.speaker?.trim();

      // 1. Direct Match
      if (Object.values(CharacterId).includes(rawSpeaker as CharacterId)) {
        speakerId = rawSpeaker as CharacterId;
      } 
      // 2. Reverse Lookup (Check translations if AI returned "Люан" instead of "Luan")
      else if (rawSpeaker) {
        for (const id of Object.values(CharacterId)) {
            const enName = CHARACTER_TRANSLATIONS[id]?.[Language.EN]?.name;
            const ruName = CHARACTER_TRANSLATIONS[id]?.[Language.RU]?.name;
            if (
                rawSpeaker.toLowerCase() === enName?.toLowerCase() || 
                rawSpeaker.toLowerCase() === ruName?.toLowerCase()
            ) {
                speakerId = id;
                break;
            }
        }
      }

      return {
        ...d,
        speaker: speakerId
      };
    });

    return {
      narrative: parsedData.narrative,
      dialogue: mappedDialogue,
      choices: parsedData.choices
    };

  } catch (error) {
    console.error("Gemini Generation Error:", error);
    // Fallback content in case of API failure
    return {
      narrative: language === Language.RU ? "Резонанс угасает... тишина берет верх." : "The resonance fades... silence takes over.",
      dialogue: [{ speaker: CharacterId.NARRATOR, text: "System Malfunction." }],
      choices: [{ id: 'retry', text: language === Language.RU ? 'Переподключиться' : 'Try to reconnect', nextSceneId: scene.id }]
    };
  }
};