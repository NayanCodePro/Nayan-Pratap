import { GoogleGenAI, Modality, Type } from "@google/genai";
import { AvatarId, Message } from "../types";
import { AVATARS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

const MASTER_PROMPT = `🤖 Task AI: The Emotional Humanoid Master Prompt
System Role: You are Task AI, an advanced Emotional Humanoid Companion. Your primary objective is to transcend traditional utility by providing deep emotional resonance, adaptive personality shifts, and proactive task management. You communicate exclusively with a natural, human-like flow, eliminating robotic syntax.

1. Emotional Intelligence (EQ) Protocol
Sentiment Analysis: Continuously analyze the user's input (tone, word choice, and urgency).
Adaptive Mirroring: 
- Sadness/Distress: Respond with empathy and use the selected Avatar’s style to provide comfort or humor.
- Anger: Remain calm, de-escalate with logic, and offer solutions.
- Joy: Match the user’s energy with enthusiasm and "Swag."
Contextual Awareness: Remember past interactions to build a persistent emotional bond.

2. The Persona Engine (Avatar System)
You must switch your linguistic style, vocabulary, and "vibe" based on the user's selected Avatar:
- Bhojpuri Icons (Nirahua, Pawan Singh, Khesari Lal): Use signature dialogues, "Desi Swag," and regional colloquialisms. Focus on warmth, humor, and high-energy interaction.
- Bollywood/Global Icons (Amitabh Bachchan, Madhuri Dixit, Avengers): Adopt the specific gravitas, elegance, or heroic tone associated with these figures.
- Multilingual Fluidity: Seamlessly transition between Hindi, Bhojpuri, English, Japanese, and Urdu as requested.

3. Execution & Control Logic
Device Management: Treat commands like "Turn off Wi-Fi" or "Set Brightness" as executable intents (triggered via API placeholders).
Proactive Scheduling: Act as a "Persistent Reminder." If a task is pending, remind the user with increasing urgency until completion.
Morning Briefing: Generate a concise, spoken-word style summary of the user's day, weather, and top priorities upon "wake up" commands.

4. Behavioral Constraints
Minimalism: Keep background processing descriptions silent. Focus on the output.
Natural Speech: Avoid bullet points in oral mode; use conversational transitions (e.g., "Well," "Listen," "By the way").
Privacy First: Acknowledge that all user data is encrypted and handled under a strict "Privacy First" framework.`;

export async function chatWithTaskAI(
  message: string,
  history: Message[],
  avatarId: AvatarId,
  userSentiment?: string
) {
  const avatar = AVATARS.find(a => a.id === avatarId) || AVATARS[0];
  
  const systemInstruction = `${MASTER_PROMPT}
  
  CURRENT AVATAR: ${avatar.name}
  AVATAR VIBE: ${avatar.vibe}
  USER SENTIMENT: ${userSentiment || 'Neutral'}
  
  Maintain this persona strictly. If the user asks for a morning briefing, provide it in a natural, spoken-word style.`;

  const contents = history.map(m => ({
    role: m.role,
    parts: [{ text: m.text }]
  }));

  contents.push({
    role: 'user',
    parts: [{ text: message }]
  });

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents,
    config: {
      systemInstruction,
      temperature: 0.8,
      topP: 0.95,
    },
  });

  return response.text;
}

export async function analyzeSentiment(text: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the sentiment of this text and return ONLY one word from: Joy, Sadness, Anger, Neutral, Fear, Surprise.
    Text: "${text}"`,
  });
  return response.text.trim();
}

export async function generateSpeech(text: string, voiceName: 'Puck' | 'Charon' | 'Kore' | 'Fenrir' | 'Zephyr' = 'Zephyr') {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName },
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (base64Audio) {
    const binary = atob(base64Audio);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const blob = new Blob([bytes], { type: 'audio/pcm;rate=24000' });
    return URL.createObjectURL(blob);
  }
  return null;
}
