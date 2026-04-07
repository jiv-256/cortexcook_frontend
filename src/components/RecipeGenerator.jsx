import { useState } from "react";
import { generateRecipe } from "../api/aiApi";

export default function RecipeGenerator() {
  const [ingredients, setIngredients] = useState("");
  const [cuisine, setCuisine] = useState("Indian");
  const [diet, setDiet] = useState("None");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!ingredients.trim()) return;
    setLoading(true);
    setResult("");
    try {
      const res = await generateRecipe(ingredients, cuisine, diet);
      setResult(res);
    } catch {
      setResult("Error generating recipe. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="bg-white border border-gray-200 rounded-xl p-4">
        <label className="text-xs text-gray-500 mb-1 block">Ingredients</label>
        <input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-gray-400"
          placeholder="potato, onion, tomato..."
          value={ingredients} onChange={e => setIngredients(e.target.value)} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <label className="text-xs text-gray-500 mb-1 block">Cuisine</label>
          <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none"
            value={cuisine} onChange={e => setCuisine(e.target.value)}>
            {["Indian","Italian","Chinese","Mexican","Any"].map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <label className="text-xs text-gray-500 mb-1 block">Dietary restriction</label>
          <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none"
            value={diet} onChange={e => setDiet(e.target.value)}>
            {["None","Vegetarian","Vegan","Gluten-free"].map(d => <option key={d}>{d}</option>)}
          </select>
        </div>
      </div>
      <button onClick={handleGenerate}
        className="w-full border border-gray-200 rounded-xl py-2 text-sm hover:bg-gray-50">
        {loading ? "Generating..." : "Generate recipe"}
      </button>
      {result && (
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <p className="text-xs text-gray-500 mb-2">Recipe</p>
          <p className="text-sm whitespace-pre-wrap text-gray-800 leading-relaxed">{result}</p>
        </div>
      )}
    </div>
  );
}