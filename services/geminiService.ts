
import { GoogleGenAI } from "@google/genai";

// Fix: Updated getZaytoonAIResponse to use process.env.API_KEY directly and ensure it returns string.
export const getZaytoonAIResponse = async (userQuery: string, context?: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are the Zaytoon Global Services AI Assistant. 
      We serve the UK diaspora community with 4 main branches:
      1. Zaytech Solutions: IT Compliance (Cyber Essentials, GDPR), Managed IT.
      2. Zaytoon Foods: Halal Meat Delivery, Subscriptions, Festive Packs.
      3. Zaytoon Travels: Flight booking, Umrah/Hajj packages, Visa support.
      4. Zaytoon Corporate: Franchising, Investment, Central Admin.
      
      User is asking: "${userQuery}"
      ${context ? `Current Context: ${context}` : ''}
      
      Provide a professional, warm, and helpful response (max 60 words). 
      Suggest the relevant Zaytoon subsidiary if applicable. 
      Tone: Professional, Reliable, Ethical.`,
    });

    return response.text || "How can Zaytoon Global Services assist you today?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm currently connected to our help desk. How can I assist you with our IT, Food, or Travel services?";
  }
};

// Fix: Added missing getTravelRecommendation export required by AIConcierge.tsx
export const getTravelRecommendation = async (prompt: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a travel concierge for Zaytoon Travels. 
      Based on the user's mood or request: "${prompt}", suggest one specific destination and why it's great. 
      Keep it under 50 words. Focus on destinations popular with the UK diaspora community such as Saudi Arabia (Hajj/Umrah), Turkey, Morocco, or Dubai.`,
    });

    return response.text || "We recommend visiting Istanbul, Turkey, for its incredible mix of history, culture, and halal culinary experiences.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I recommend exploring Marrakech, Morocco, for its beautiful vibrant culture and peaceful retreats.";
  }
};
