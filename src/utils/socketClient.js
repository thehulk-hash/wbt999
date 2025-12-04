// utils/socketClient.js
import { io } from "socket.io-client";

let socketCache = {}; // One socket per userId

export const initSocket = (userId) => {
  if (!userId) {
    console.warn("initSocket called without userId");
    return null;
  }

  if (socketCache[userId]) {
    return socketCache[userId]; // Return existing socket for this user
  }

  const socket = io(import.meta.env.VITE_SERVER_URL, {
    transports: ["websocket", "polling"],
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    query: { userId }, // Send userId to server
  });

  socketCache[userId] = socket;
  return socket;
};

export const getSocket = (userId) => socketCache[userId] || null;

export const disconnectSocket = (userId) => {
  if (socketCache[userId]) {
    socketCache[userId].disconnect();
    delete socketCache[userId];
  }
};
