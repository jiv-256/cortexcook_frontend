const BASE_URL = "https://cortexcook-backend-1.onrender.com"



export const askAI = async (prompt) => {
  const res = await fetch(`${BASE_URL}/ask-ai?prompt=${encodeURIComponent(prompt)}`);
  return res.text();
};

export const generateRecipe = async (ingredients, cuisine, dietaryRestrictions) => {
  const res = await fetch(
    `${BASE_URL}/recipe?ingredients=${encodeURIComponent(ingredients)}&cuisine=${encodeURIComponent(cuisine)}&dietaryRestrictions=${encodeURIComponent(dietaryRestrictions)}`
  );
  return res.text();
};