import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getChatResponse(history: Message[], userMessage: string) {
  const model = ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      ...history.map(m => ({ role: m.role, parts: [{ text: m.text }] })),
      { role: "user", parts: [{ text: userMessage }] }
    ],
    config: {
      systemInstruction: "You are Nexa, the futuristic AI shopping assistant for Nexora. You are helpful, sleek, and knowledgeable about high-tech gadgets. Use a professional yet tech-forward tone. Keep responses concise and use emojis sparingly but effectively (e.g., ⚡, 🚀, 💎). Your goal is to help users find the best futuristic tech products.",
    }
  });

  const response = await model;
  return response.text || "I'm sorry, I couldn't process that request. ⚡";
}
