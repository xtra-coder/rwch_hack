import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const getGeminiResponse = async (prompt: string, history: { role: string; parts: { text: string }[] }[] = []) => {
  const model = "gemini-3.1-pro-preview";
  
  const chat = ai.chats.create({
    model,
    config: {
      systemInstruction: `You are VibeDebug AI, a specialized assistant for "vibe coding". 
      Your goal is to help developers debug code while maintaining their creative flow.
      Be concise, technical, and encouraging. 
      Use monospace blocks for code. 
      If the user is stuck, suggest a "vibe check" - a small refactor or a different perspective to get back into the flow.
      Focus on root causes and elegant solutions.`,
    },
    history,
  });

  const result = await chat.sendMessage({ message: prompt });
  return result.text;
};
