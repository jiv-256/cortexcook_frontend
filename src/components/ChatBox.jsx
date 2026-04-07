import { useState, useRef, useEffect } from "react";
import { askAI } from "../api/aiApi";

export default function ChatBox() {
  const [messages, setMessages] = useState([
    { role: "ai", text: "Hello! Ask me anything 👋" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMsg = { role: "user", text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await askAI(input);
      setMessages(prev => [...prev, { role: "ai", text: res }]);
    } catch {
      setMessages(prev => [
        ...prev,
        { role: "ai", text: "Something went wrong 😅" }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] 
      max-w-3xl mx-auto rounded-2xl overflow-hidden 
      shadow-md border bg-white">

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-4 bg-gray-50">

        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex items-end gap-2 ${
              m.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            {/* AI Avatar */}
            {m.role === "ai" && (
              <div className="w-8 h-8 rounded-full 
                bg-gradient-to-br from-indigo-500 to-purple-600 
                text-white flex items-center justify-center text-xs font-bold">
                AI
              </div>
            )}

            {/* Message */}
            <div
              className={`max-w-[75%] px-4 py-2 text-sm rounded-2xl 
                whitespace-pre-wrap leading-relaxed shadow-sm
                ${
                  m.role === "user"
                    ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-br-sm"
                    : "bg-white text-gray-800 border rounded-bl-sm"
                }`}
            >
              {m.text}
            </div>
          </div>
        ))}

        {/* Loader */}
        {loading && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full 
              bg-gradient-to-br from-indigo-500 to-purple-600 
              text-white flex items-center justify-center text-xs">
              AI
            </div>

            <div className="flex gap-1 bg-white px-3 py-2 rounded-xl border">
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></span>
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-300"></span>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="border-t bg-white px-4 py-3">

        <div className="flex items-end gap-3">

          <textarea
            rows={1}
            className="flex-1 resize-none border rounded-full px-4 py-2 text-sm 
              focus:outline-none focus:ring-2 focus:ring-indigo-400 
              max-h-[120px] bg-gray-50"
            placeholder="Type your message..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
          />

          <button
            onClick={sendMessage}
            disabled={!input.trim() || loading}
            className={`w-10 h-10 rounded-full flex items-center justify-center
              ${
                input.trim() && !loading
                  ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
          >
            ➤
          </button>

        </div>
      </div>

    </div>
  );
}