import { useState } from "react";
import { askAI } from "../services/openrouter";
function ChatWidget() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

 const sendMessage = async () => {
  console.log("Send button clicked");

  if (!input.trim()) return;

  const userMessage = input;

  setInput("");

  const aiReply = await askAI(userMessage);

  console.log("AI Reply:", aiReply);

  setMessages((prev) => [
    ...prev,
    {
      user: userMessage,
      bot: aiReply,
    },
  ]);
};

  return (
    <div className="chat-container">
      <h2>AI Chat Assistant</h2>

      <div className="chat-box">
        {messages.map((msg, i) => (
          <div key={i}>
            <div className="user-msg">{msg.user}</div>
            <div className="bot-msg">{msg.bot}</div>
          </div>
        ))}
      </div>

      <div className="input-area">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything..."
        />

        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default ChatWidget;