import { useEffect, useState } from "react";
import { connectWebSocket, sendMessage } from "../services/websocket";
import "./Chat.css";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [sender, setSender] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    connectWebSocket((message) => {
      setMessages((prev) => [...prev, message]);
    });
  }, []);

  const handleSend = () => {
    if (!sender.trim() || !content.trim()) return;

    sendMessage({ sender, content });
    setContent("");
  };

  return (
    <div className="chat-container">
      <h1>💬 Real-Time Chat</h1>

      <input
        className="name-input"
        placeholder="Enter your name"
        value={sender}
        onChange={(e) => setSender(e.target.value)}
      />

      <div className="messages">
        {messages.map((msg, index) => (
          <div className="message-card" key={index}>
            <div className="sender">{msg.sender}</div>
            <div>{msg.content}</div>
          </div>
        ))}
      </div>

      <div className="chat-input">
        <input
          placeholder="Type a message..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}
