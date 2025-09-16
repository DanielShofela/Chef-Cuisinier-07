
import { GoogleGenAI, Type } from "@google/genai";
import { Recipe } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const recipeSchema = {
  type: Type.OBJECT,
  properties: {
    recipeName: {
      type: Type.STRING,
      description: "Le nom créatif de la recette.",
    },
    description: {
      type: Type.STRING,
      description: "Une description courte et appétissante du plat.",
    },
    prepTime: {
        type: Type.STRING,
        description: "Temps de préparation, ex: '15 minutes'."
    },
    cookTime: {
        type: Type.STRING,
        description: "Temps de cuisson, ex: '30 minutes'."
    },
    servings: {
        type: Type.INTEGER,
        description: "Nombre de personnes servies."
    },
    ingredients: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING,
        description: "Un ingrédient avec sa quantité, ex: '200g de farine'."
      },
    },
    instructions: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING,
        description: "Une étape claire de la préparation de la recette."
      },
    },
    chefTip: {
        type: Type.STRING,
        description: "Une astuce optionnelle du chef pour sublimer le plat."
    }
  },
  required: ["recipeName", "description", "prepTime", "cookTime", "servings", "ingredients", "instructions"],
};

export const generateRecipe = async (ingredients: string): Promise<Recipe> => {
  const prompt = `Agis comme un Chef Cuisinier de renommée mondiale, spécialisé dans la cuisine française créative et moderne. Crée une recette originale et délicieuse en utilisant principalement les ingrédients suivants : ${ingredients}. La recette doit être bien structurée, facile à suivre et inspirante. Fournis ta réponse exclusivement au format JSON en respectant le schéma défini.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: recipeSchema,
        temperature: 0.8,
      },
    });
    
    const text = response.text.trim();
    const recipeData = JSON.parse(text);
    
    return recipeData as Recipe;

  } catch (error) {
    console.error("Error generating recipe:", error);
    throw new Error("Désolé, une erreur est survenue lors de la création de votre recette. Veuillez réessayer.");
  }
};
