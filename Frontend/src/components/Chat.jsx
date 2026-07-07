import { useContext, useEffect, useState } from "react";
import { RoomContext } from "../context/RoomContext";
import {
  connectWebSocket,
  sendMessage,
  disconnectWebSocket,
} from "../services/websocket";

import "./Chat.css";

const Chat = () => {
  const { roomName, username } = useContext(RoomContext);

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    connectWebSocket(roomName, (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => disconnectWebSocket();
  }, []);

  const handleSend = () => {
    if (!message.trim()) return;

    sendMessage({
      roomName,
      sender: username,
      content: message,
    });

    setMessage("");
  };

  return (
    <div className="chat-page">

      <div className="chat-card">

        <div className="chat-header">

          <div>

            <h2>{roomName}</h2>

            <span>Live Room</span>

          </div>

          <div className="profile">

            👤 {username}

          </div>

        </div>

        <div className="messages">

          {messages.length === 0 ? (

            <div className="empty-chat">

              <h2>💬</h2>

              <p>No messages yet.</p>

            </div>

          ) : (

            messages.map((msg, index) => (

              <div
                key={index}
                className={`message-row ${
                  msg.sender === username ? "own" : "other"
                }`}
              >

                <div className="message-box">

                  {msg.sender !== username && (

                    <div className="sender">

                      {msg.sender}

                    </div>

                  )}

                  <div className="content">

                    {msg.content}

                  </div>

                </div>

              </div>

            ))

          )}

        </div>

        <div className="chat-input">

          <input
            value={message}
            placeholder="Type your message..."
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSend();
            }}
          />

          <button onClick={handleSend}>

            ➤

          </button>

        </div>

      </div>

    </div>
  );
};

export default Chat;