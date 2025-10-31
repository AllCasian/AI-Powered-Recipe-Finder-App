import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: "AIzaSyCrhT3LZhOQFNiUZaYwpgN14IL68319bTE" });

export interface Recipe {
    title: string;
    total_cooking_time: string;
    ingredients: string[];
    steps: string[];
}

export async function generateRecipes(query: string): Promise<Recipe[]> {
    const prompt = `
You are a recipe generator AI. Given the user query "${query}", return 3-10 creative recipes.
For each recipe, include:
- title
- total cooking time
- ingredients (array)
- steps (array)
Give it a short title (2-4 words).
Return JSON array only, no extra text.
`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });

        let text = response.text as string;

        const firstBracket = text.indexOf("[");
        const lastBracket = text.lastIndexOf("]");
        if (firstBracket !== -1 && lastBracket !== -1) {
            text = text.slice(firstBracket, lastBracket + 1);
        } else {
            console.warn("Could not find JSON array in Gemini response:", text);
            return [];
        }

        return JSON.parse(text) as Recipe[];
    } catch (err) {
        console.warn("Error parsing Gemini response:", err);
        return [];
    }
}

