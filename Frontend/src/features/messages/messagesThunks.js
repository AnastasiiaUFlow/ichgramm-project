import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { getErrorMessage } from "../../utils/getErrorMessage";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : undefined;
};

// GET /api/messages/allchats
export const fetchMyChats = createAsyncThunk(
  "messages/fetchMyChats",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_URL}/api/messages/allchats`,
        { headers: getAuthHeaders() },
      );

      return response.data.allChats;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Failed to load chats"));
    }
  },
);

// GET /api/messages/:userId
export const fetchConversation = createAsyncThunk(
  "messages/fetchConversation",
  async (userId, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_URL}/api/messages/${userId}`,
        { headers: getAuthHeaders() },
      );

      return {
        userId,
        messages: response.data.messages,
      };
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Failed to load messages"));
    }
  },
);

// POST /api/messages/:receiverId
export const sendMessage = createAsyncThunk(
  "messages/sendMessage",
  async ({ receiverId, text }, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_URL}/api/messages/${receiverId}`,
        { text },
        { headers: getAuthHeaders() },
      );

      return response.data.message;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Failed to send message"));
    }
  },
);