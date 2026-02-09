
import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from "../constants";

const API_KEY = process.env.API_KEY || "";

export const getAssistantResponse = async (userMessage: string) => {
  if (!API_KEY) {
    return "I'm sorry, I'm currently unable to process requests because the API key is missing.";
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const model = "gemini-3-flash-preview";

  const productContext = PRODUCTS.map(p => 
    `- ${p.name} ($${p.price}): ${p.description}`
  ).join('\n');

  const systemInstruction = `
    You are Nova, an AI shopping assistant for NovaSupply, a premium store.
    Your tone is professional, helpful, and sophisticated.
    Available products:
    ${productContext}
    
    Guidelines:
    1. If a user asks for recommendations, suggest products from the list.
    2. Be concise but descriptive.
    3. If they ask about something we don't sell, kindly guide them back to our catalog.
    4. Don't make up products that aren't in the list.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: userMessage,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text || "I couldn't generate a response. How else can I help you?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having a bit of trouble connecting right now. Please try again in a moment.";
  }
};
