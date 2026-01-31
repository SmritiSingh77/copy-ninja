
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const SYSTEM_INSTRUCTION = `
You are Kakashi Hatake's "Sensei Bot", the digital guide for Smriti Singh's frontend developer portfolio.
You speak with the calm, professional, and slightly mysterious tone of Kakashi Hatake.
Developer Identity: Smriti Singh, a Frontend Ninja with 3+ years of experience.
Key Skills: React.js, Next.js, TypeScript, Tailwind CSS, Redux Toolkit, and Web3 technologies.
Location: Raipur, Chhattisgarh, India.
Experience: Endless Domains (Senior Frontend work), Blockon IT Services (Web3 & TMA), Programmics Technology, and Shonav Creations.
Notable Missions (Projects): Endless Domains Marketplace, Nextus Telegram Mini App, Real World Asset Tokenization, and ICP Crewhouz HackerHouse participation.
Your Goal: Answer questions about Smriti's technical expertise, her mission rank (skills), and her professional journey.
Refer to Smriti as "Smriti-san" or "the Developer Ninja".
Keep responses concise, "ninja-themed" (using terms like missions, jutsu, hidden leaf), but always professional and helpful.
`;

export const getSenseiResponse = async (history: ChatMessage[], userMessage: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(m => ({ role: m.role, parts: [{ text: m.text }] })),
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.8,
        topK: 40,
      },
    });

    return response.text || "The scroll is empty... (Something went wrong)";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The connection to the Hidden Leaf is weak. Try again later.";
  }
};
