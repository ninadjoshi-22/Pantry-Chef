
import { GoogleGenAI, Type } from "@google/genai";
import type { Recipe } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const recipeSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      recipeName: {
        type: Type.STRING,
        description: 'The name of the recipe.',
      },
      description: {
        type: Type.STRING,
        description: 'A short, enticing description of the dish.',
      },
      prepTime: {
        type: Type.STRING,
        description: 'Estimated preparation and cook time (e.g., "30 minutes").',
      },
      ingredientsUsed: {
        type: Type.ARRAY,
        description: 'A list of ingredients from the provided list that are used in this recipe.',
        items: {
          type: Type.STRING,
        },
      },
      instructions: {
        type: Type.ARRAY,
        description: 'Step-by-step cooking instructions.',
        items: {
          type: Type.STRING,
        },
      },
    },
    required: ["recipeName", "description", "prepTime", "ingredientsUsed", "instructions"],
    propertyOrdering: ["recipeName", "description", "prepTime", "ingredientsUsed", "instructions"],
  },
};


export async function generateRecipes(ingredients: string[]): Promise<Recipe[]> {
  const prompt = `You are a creative chef helping a home cook reduce food waste. Based on the following ingredients, generate 3 diverse and delicious recipes. Prioritize using the provided ingredients. The user has: ${ingredients.join(', ')}. Provide the response in JSON format according to the schema.`;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: recipeSchema,
      },
    });

    const jsonText = response.text.trim();
    if (!jsonText) {
        throw new Error("Received empty response from API.");
    }

    const recipes: Recipe[] = JSON.parse(jsonText);
    return recipes;

  } catch (error) {
    console.error("Error generating recipes:", error);
    throw new Error("Failed to generate recipes from Gemini API.");
  }
}
