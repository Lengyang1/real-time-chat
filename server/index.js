// server/index.js
import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import cors from "cors";

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // Your React app's URL
    methods: ["GET", "POST"],
  },
});

app.use(cors());

// Store connected users
const users = new Map();

io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  socket.on("setUsername", (username) => {
    users.set(socket.id, {
      id: socket.id,
      username: username,
      color: generateColor(),
    });
    // Broadcast updated user list to all clients
    io.emit("updateUserList", Array.from(users.values()));
    console.log(`User ${username} connected. Total users: ${users.size}`);
  });

  socket.on("sendMessage", (message) => {
    const user = users.get(socket.id);
    if (user) {
      io.emit("receiveMessage", {
        id: socket.id,
        username: user.username,
        text: message,
        color: user.color,
        timestamp: new Date().toLocaleTimeString(),
      });
    }
  });

  socket.on("disconnect", () => {
    const user = users.get(socket.id);
    if (user) {
      console.log(`User ${user.username} disconnected`);
    }
    users.delete(socket.id);
    // Broadcast updated user list to all clients
    io.emit("updateUserList", Array.from(users.values()));
  });
});

// Helper function to generate consistent colors for users
function generateColor() {
  const colors = [
    "#FF6B6B",
    "#4ECDC4",
    "#45B7D1",
    "#FFA07A",
    "#98D8C8",
    "#F7DC6F",
    "#BB8FCE",
    "#85C1E2",
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
