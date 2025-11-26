import { GoogleGenAI } from "@google/genai";

export const getTravelRecommendation = async (preferences: string): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      console.warn("API Key missing");
      return "Experience the magic of Kyoto, Japan. Visit the Fushimi Inari Shrine early in the morning to avoid crowds and witness the mesmerizing torii gates in peaceful silence.";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    // Using gemini-2.5-flash for speed and efficiency in a UI context
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a world-class travel concierge for Zaytoon Travels. 
      The user is interested in: "${preferences}".
      
      Provide a SINGLE, short, specific, and inspiring travel recommendation (max 40 words). 
      Suggest a specific destination and one unique activity there. 
      Tone: Adventurous, premium, and inviting.`,
    });

    return response.text || "Discover the hidden beaches of Bali, where golden sands meet crystal clear waters.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Explore the historic streets of Rome, Italy. Toss a coin in the Trevi Fountain and enjoy authentic gelato near the Pantheon.";
  }
};