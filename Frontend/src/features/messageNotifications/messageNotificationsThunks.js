import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { getErrorMessage } from "../../utils/getErrorMessage";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return token ? { Authorization: `Bearer ${token}` } : undefined;
};

// GET /api/message-notifications
export const fetchMessageNotifications = createAsyncThunk(
  "messageNotifications/fetchMessageNotifications",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_URL}/api/message-notifications`,
        { headers: getAuthHeaders() },
      );

      return {
        notifications: response.data.notifications,
        count: response.data.count,
        unreadCount: response.data.unreadCount,
      };
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to load message notifications"),
      );
    }
  },
);

// PATCH /api/message-notifications/:notificationId/read
export const markMessageNotificationAsRead = createAsyncThunk(
  "messageNotifications/markMessageNotificationAsRead",
  async (notificationId, { rejectWithValue }) => {
    if (!notificationId) {
      return rejectWithValue("Notification id is required");
    }

    try {
      const response = await axios.patch(
        `${API_URL}/api/message-notifications/${notificationId}/read`,
        {},
        { headers: getAuthHeaders() },
      );

      return response.data.notification;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to mark message notification as read"),
      );
    }
  },
);

// PATCH /api/message-notifications/read-all
export const markAllMessageNotificationsAsRead = createAsyncThunk(
  "messageNotifications/markAllMessageNotificationsAsRead",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.patch(
        `${API_URL}/api/message-notifications/read-all`,
        {},
        { headers: getAuthHeaders() },
      );

      return response.data.modifiedCount;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to mark message notifications as read"),
      );
    }
  },
);