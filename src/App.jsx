import { useState } from "react";
import ChatBox from "./components/ChatBox";
import RecipeGenerator from "./components/RecipeGenerator";

export default function App() {
  const [page, setPage] = useState("chat");

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 px-6 h-13 flex items-center gap-4">
        <span className="text-sm font-medium mr-auto">Cortex Cook</span>
        {["chat", "recipe"].map(p => (
          <button key={p} onClick={() => setPage(p)}
            className={`text-sm px-3 py-1.5 rounded-lg border transition-all
              ${page === p ? "bg-gray-100 border-gray-200 font-medium" : "border-transparent text-gray-500 hover:text-gray-800"}`}>
            {p === "chat" ? "Chat" : "Recipe generator"}
          </button>
        ))}
      </nav>
      <main className="max-w-2xl mx-auto p-6">
        {page === "chat" ? <ChatBox /> : <RecipeGenerator />}
      </main>
    </div>
  );
}