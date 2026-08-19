const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const generateRecipe = async ({
  ingredients,
  cuisine,
  dietaryPreference,
  mealType,
}) => {
  const prompt = `
You are an expert professional chef and nutrition assistant.

Create a detailed recipe using the user's requirements.

Available ingredients:
${ingredients}

Preferred cuisine:
${cuisine || "Any"}

Dietary preference:
${dietaryPreference || "None"}

Meal type:
${mealType || "Any"}

Return ONLY valid JSON. Do not use markdown or code fences.

Use exactly this structure:

{
  "title": "Recipe name",
  "description": "Short description",
  "ingredients": [
    {
      "name": "ingredient",
      "quantity": "quantity"
    }
  ],
  "instructions": [
    "Step 1",
    "Step 2",
    "Step 3"
  ],
  "prepTime": "15 minutes",
  "cookTime": "25 minutes",
  "servings": 2,
  "nutrition": {
    "calories": "500 kcal",
    "protein": "25 g",
    "carbohydrates": "40 g",
    "fat": "20 g"
  },
  "cookingTips": [
    "Tip 1",
    "Tip 2"
  ]
}

Make the recipe practical and suitable for the specified dietary preference.
`;

  const models = [
    "gemini-3.6-flash",
    "gemini-3.5-flash",
    "gemini-2.5-flash-lite",
  ];

  let lastError;

  for (const model of models) {
    try {
      console.log(`Trying Gemini model: ${model}`);

      const response = await ai.models.generateContent({
        model,
        contents: prompt,
      });

      const text = response.text.trim();

      const cleanedText = text
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/i, "")
        .replace(/\s*```$/i, "")
        .trim();

      return JSON.parse(cleanedText);
    } catch (error) {
      console.error(`${model} failed:`, error.message);
      lastError = error;
    }
  }

  throw lastError;
};

module.exports = {
  generateRecipe,
};