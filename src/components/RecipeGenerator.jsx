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
    <div className="flex items-center justify-center 
      min-h-[calc(100vh-100px)] px-4">

      <div className="w-full max-w-2xl 
        bg-white/60 backdrop-blur-xl 
        border border-white/40 
        shadow-xl rounded-2xl p-6 space-y-5">

        {/* Header */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            Recipe Generator 🍳
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Tell me what you have, I'll tell you what to cook.
          </p>
        </div>

        {/* Ingredients */}
        <div>
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
            Ingredients
          </label>

          <input
            className="w-full mt-2 px-4 py-2 text-sm rounded-xl border 
              bg-white/70 focus:outline-none focus:ring-2 
              focus:ring-indigo-400"
            placeholder="e.g. potato, onion, paneer..."
            value={ingredients}
            onChange={e => setIngredients(e.target.value)}
          />
        </div>

        {/* Cuisine + Diet */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

          {/* Cuisine */}
          <div>
            <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
              Cuisine
            </label>

            <select
              className="w-full mt-2 px-4 py-2 text-sm rounded-xl border 
                bg-white/70 focus:outline-none focus:ring-2 
                focus:ring-indigo-400"
              value={cuisine}
              onChange={e => setCuisine(e.target.value)}
            >
              {["Indian", "Italian", "Chinese", "Mexican", "Thai", "Any"]
                .map(o => <option key={o}>{o}</option>)}
            </select>
          </div>

          {/* Diet */}
          <div>
            <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
              Dietary Restriction
            </label>

            <select
              className="w-full mt-2 px-4 py-2 text-sm rounded-xl border 
                bg-white/70 focus:outline-none focus:ring-2 
                focus:ring-indigo-400"
              value={diet}
              onChange={e => setDiet(e.target.value)}
            >
              {["None", "Vegetarian", "Vegan", "Gluten-free"]
                .map(o => <option key={o}>{o}</option>)}
            </select>
          </div>

        </div>

        {/* Button */}
        <button
          onClick={handleGenerate}
          disabled={!ingredients.trim() || loading}
          className={`w-full py-3 rounded-xl text-sm font-medium transition
            ${
              ingredients.trim() && !loading
                ? "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white hover:scale-[1.02] active:scale-95"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
        >
          {loading ? "Generating..." : "✨ Generate Recipe"}
        </button>

        {/* Result */}
        {result && (
          <div className="bg-white/70 border border-white/40 
            rounded-xl p-5 shadow-sm animate-fadeUp">

            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-md 
                bg-gradient-to-br from-indigo-500 to-purple-600 
                flex items-center justify-center text-white text-sm">
                🍽️
              </div>

              <span className="font-semibold text-gray-900">
                Your Recipe
              </span>
            </div>

            <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
              {result}
            </p>
          </div>
        )}

      </div>

      {/* Animation */}
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeUp {
          animation: fadeUp 0.3s ease-out;
        }
      `}</style>

    </div>
  );
}