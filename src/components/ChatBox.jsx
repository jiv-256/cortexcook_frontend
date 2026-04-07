import { useState } from "react";
import { askAI } from "../api/aiApi";

export default function ChatBox() {
  const [messages, setMessages] = useState([
    { role: "ai", text: "Hello! Ask me anything." }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = { role: "user", text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    try {
      const res = await askAI(input);
      setMessages(prev => [...prev, { role: "ai", text: res }]);
    } catch {
      setMessages(prev => [...prev, { role: "ai", text: "Error. Try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col gap-3 min-h-64 max-h-96 overflow-y-auto">
        {messages.map((m, i) => (
          <div key={i} className={`px-4 py-2 rounded-lg text-sm max-w-[85%] whitespace-pre-wrap
            ${m.role === "user" ? "bg-blue-50 text-blue-800 self-end" : "bg-gray-100 text-gray-800 self-start"}`}>
            {m.text}
          </div>
        ))}
        {loading && <div className="bg-gray-100 text-gray-500 px-4 py-2 rounded-lg text-sm self-start">Thinking...</div>}
      </div>
      <div className="flex gap-2">
        <input
          className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-gray-400"
          placeholder="Type your message..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}
          className="px-4 py-2 border border-gray-200 rounded-lg text-sm hover:bg-gray-50">
          Send
        </button>
      </div>
    </div>
  );
}