
import { GoogleGenAI, Type } from "@google/genai";
import { MENU_ITEMS } from "../constants";

// Updated initialization to use process.env.API_KEY directly as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIRecommendation = async (userPreference: string) => {
  try {
    const menuContext = MENU_ITEMS.map(item => `${item.name}: ${item.description} (${item.isVeg ? 'Veg' : 'Non-Veg'}, ${item.isSpicy ? 'Spicy' : 'Mild'})`).join('\n');
    
    // Using ai.models.generateContent directly with model and contents as per guidelines
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a culinary expert for Spice Garden Restaurant. Based on the user's request: "${userPreference}", recommend 2-3 dishes from our menu.
      
      Menu:
      ${menuContext}
      
      Respond in a warm, welcoming tone and briefly explain why you chose each dish.`,
      config: {
        temperature: 0.7,
      }
    });

    // Accessing .text property directly
    return response.text || "I'm sorry, I couldn't come up with a recommendation right now. Please check our menu!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having a bit of trouble connecting to our kitchen wisdom. Why not try our signature Butter Chicken in the meantime?";
  }
};
