import express from "express";
import { WebSocketServer } from "ws";
import http from "http";

const app = express();
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

app.get("/", (req, res) => {
  res.send("✅ WebSocket server is running");
});

wss.on("connection", (ws) => {
  console.log("🔗 ESP32 connected");

  ws.on("message", (msg) => {
    console.log("📩 Received:", msg.toString());
    ws.send("Received: " + msg.toString());
  });

  ws.on("close", () => {
    console.log("❌ ESP32 disconnected");
  });
});

const PORT = process.env.PORT || 10000;
server.listen(PORT, () => console.log(`✅ Server live on port ${PORT}`));
