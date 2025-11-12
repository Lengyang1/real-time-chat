import React, { useState, useEffect, useRef } from "react";
import io from "socket.io-client";
import "./App.css";

const socket = io("http://localhost:3001"); // Connect to your backend server

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [connected, setConnected] = useState(false);
  const [username, setUsername] = useState("");
  const [hasSetUsername, setHasSetUsername] = useState(false);
  const [users, setUsers] = useState([]);
  const [currentUserId, setCurrentUserId] = useState("");
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    socket.on("connect", () => setConnected(true));
    socket.on("disconnect", () => setConnected(false));

    socket.on("receiveMessage", (msgData) => {
      setMessages((prevMessages) => [...prevMessages, msgData]);
    });

    socket.on("updateUserList", (userList) => {
      setUsers(userList);
    });

    // Store the socket ID to identify current user
    socket.on("connect", () => {
      setCurrentUserId(socket.id);
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("receiveMessage");
      socket.off("updateUserList");
    };
  }, []);

  const handleSetUsername = (e) => {
    e.preventDefault();
    if (username.trim()) {
      socket.emit("setUsername", username);
      setHasSetUsername(true);
    }
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (message.trim()) {
      socket.emit("sendMessage", message);
      setMessage("");
    }
  };

  // Group consecutive messages from the same user
  const groupedMessages = messages.reduce((groups, msg, index) => {
    const prevMsg = messages[index - 1];
    const isSameUser = prevMsg && prevMsg.id === msg.id;

    if (isSameUser) {
      // Add to the last group
      groups[groups.length - 1].messages.push(msg);
    } else {
      // Start a new group
      groups.push({
        userId: msg.id,
        username: msg.username,
        color: msg.color,
        messages: [msg],
      });
    }
    return groups;
  }, []);

  if (!hasSetUsername) {
    return (
      <div className="app-container">
        <div className="username-setup">
          <h2>Join the Chat</h2>
          <form onSubmit={handleSetUsername} className="username-form">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username..."
              maxLength="20"
              autoFocus
              className="username-input"
            />
            <button type="submit" className="username-button">
              Enter Chat
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="chat-layout">
        {/* User List Sidebar */}
        <div className="user-list-container">
          <div className="user-list-header">
            <h3>Online ({users.length})</h3>
          </div>
          <div className="user-list">
            {users.map((user) => (
              <div key={user.id} className="user-item">
                <span
                  className="user-avatar"
                  style={{ backgroundColor: user.color }}
                >
                  {user.username.charAt(0).toUpperCase()}
                </span>
                <span className="user-name">{user.username}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="chat-wrapper">
          {/* Header */}
          <div className="chat-header">
            <h1>Chat</h1>
            <div
              className={`status-indicator ${
                connected ? "connected" : "disconnected"
              }`}
            >
              <span className="status-dot"></span>
              <span className="status-text">
                {connected ? "Online" : "Offline"}
              </span>
            </div>
          </div>

          {/* Messages Container */}
          <div className="messages-container">
            {messages.length === 0 ? (
              <div className="empty-state">
                <p>No messages yet. Start a conversation!</p>
              </div>
            ) : (
              groupedMessages.map((group, groupIndex) => (
                <div
                  key={groupIndex}
                  className={`message-group-container ${
                    group.userId === currentUserId
                      ? "own-message"
                      : "other-message"
                  }`}
                >
                  {group.userId !== currentUserId && (
                    <div className="message-header">
                      <span
                        className="message-avatar"
                        style={{ backgroundColor: group.color }}
                      >
                        {group.username.charAt(0).toUpperCase()}
                      </span>
                      <span className="message-username">{group.username}</span>
                    </div>
                  )}
                  <div className="messages-group">
                    {group.messages.map((msg, index) => (
                      <div
                        key={index}
                        className={`message-group ${
                          msg.id === currentUserId
                            ? "own-message"
                            : "other-message"
                        }`}
                      >
                        <div
                          className="message-bubble"
                          style={
                            msg.id === currentUserId
                              ? { backgroundColor: "#667eea", color: "white" }
                              : { borderLeftColor: group.color }
                          }
                        >
                          <p>{msg.text}</p>
                        </div>
                        {msg.id === currentUserId && (
                          <div className="message-timestamp own-timestamp">
                            {msg.timestamp}
                          </div>
                        )}
                        {msg.id !== currentUserId &&
                          index === group.messages.length - 1 && (
                            <div className="message-timestamp">
                              {msg.timestamp}
                            </div>
                          )}
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <form onSubmit={sendMessage} className="message-form">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..."
              className="message-input"
              disabled={!connected}
            />
            <button type="submit" className="send-button" disabled={!connected}>
              <span>Send</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
