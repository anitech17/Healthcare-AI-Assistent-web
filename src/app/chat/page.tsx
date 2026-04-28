"use client";

import { useState } from "react";

export default function ChatPage() {
  const [input, setInput] = useState("");

  const handleSend = () => {
    console.log("User input:", input);
    setInput("");
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">AI Chat</h1>

      <div className="border p-4 h-64 mb-4 overflow-y-auto">
        <p className="text-gray-500">Chat will appear here...</p>
      </div>

      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter symptoms..."
          className="flex-1 border p-2 rounded"
        />
        <button
          onClick={handleSend}
          className="bg-black text-white px-4 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}