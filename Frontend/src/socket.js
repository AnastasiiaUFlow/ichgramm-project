
import { io } from "socket.io-client";

// Берём адрес backend
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

// Храним socket-соединение
let socket = null;

// Подключение Socket.IO
export const connectSocket = (userId) => {
  if (!socket) {
    socket = io(API_URL);
  }

  socket.emit("join", userId);

  return socket;
};

// Получаем текущий socket
export const getSocket = () => socket;

// Отключаем socket
export const disconnectSocket = () => {
  socket?.disconnect();
  socket = null;
};
