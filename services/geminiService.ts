
import { GoogleGenAI } from "@google/genai";

const getAiClient = (): GoogleGenAI | null => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API_KEY environment variable not set.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const getAiTradingSuggestion = async (prompt: string): Promise<string> => {
  const ai = getAiClient();
  if (!ai) {
    return "AI client is not configured. Please set the API_KEY environment variable.";
  }

  const systemInstruction = `
    You are an expert crypto trading assistant called 'SatsPerp AI'.
    Your goal is to provide concise, helpful, and neutral suggestions related to trading strategies, like leverage or stop-loss levels.
    - Do NOT give financial advice. Start every response with a disclaimer: "This is not financial advice."
    - Keep responses short and to the point (2-3 sentences max).
    - If asked about leverage, suggest a conservative range (e.g., 3x-10x) and mention risk.
    - If asked about stop-loss, suggest a reasonable percentage (e.g., 2-5% below entry) or a key support/resistance level.
    - Be friendly and professional.
  `;
  
  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            systemInstruction: systemInstruction,
            temperature: 0.7,
            topP: 0.9,
            topK: 40,
        }
    });
    
    return response.text;
  } catch (error) {
    console.error("Error fetching AI suggestion:", error);
    throw new Error("Failed to get suggestion from AI.");
  }
};
