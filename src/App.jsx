import { useState } from "react";
import ChatBox from "./components/ChatBox";
import RecipeGenerator from "./components/RecipeGenerator";

export default function App() {
  const [page, setPage] = useState("chat");

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ✅ Fixed Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 
        bg-white/80 backdrop-blur-md border-b border-gray-200 
        px-6 h-[60px] flex items-center gap-4">

        <span className="text-sm font-medium mr-auto">
          Cortex Cook
        </span>

        {["chat", "recipe"].map(p => (
          <button
            key={p}
            onClick={() => setPage(p)}
            className={`text-sm px-3 py-1.5 rounded-lg border transition-all
              ${
                page === p
                  ? "bg-gray-100 border-gray-200 font-medium"
                  : "border-transparent text-gray-500 hover:text-gray-800"
              }`}
          >
            {p === "chat" ? "Chat" : "Recipe generator"}
          </button>
        ))}
      </nav>

      {/* ✅ Content pushed below navbar */}
      <main className="max-w-2xl mx-auto pt-[70px] px-4">

        {page === "chat" ? <ChatBox /> : <RecipeGenerator />}

      </main>

    </div>
  );
}