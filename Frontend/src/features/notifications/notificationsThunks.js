import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { getErrorMessage } from "../../utils/getErrorMessage";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return token ? { Authorization: `Bearer ${token}` } : undefined;
};

// GET /api/notifications
export const fetchNotifications = createAsyncThunk(
  "notifications/fetchNotifications",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_URL}/api/notifications`,
        { headers: getAuthHeaders() },
      );

      return {
        notifications: response.data.notifications,
        count: response.data.count,
        unreadCount: response.data.unreadCount,
      };
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to load notifications"),
      );
    }
  },
);

// PATCH /api/notifications/:notificationId/read
export const markNotificationAsRead = createAsyncThunk(
  "notifications/markNotificationAsRead",
  async (notificationId, { rejectWithValue }) => {
    if (!notificationId) {
      return rejectWithValue("Notification id is required");
    }

    try {
      const response = await axios.patch(
        `${API_URL}/api/notifications/${notificationId}/read`,
        {},
        { headers: getAuthHeaders() },
      );

      return response.data.notification;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to mark notification as read"),
      );
    }
  },
);

// PATCH /api/notifications/read-all
export const markAllNotificationsAsRead = createAsyncThunk(
  "notifications/markAllNotificationsAsRead",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.patch(
        `${API_URL}/api/notifications/read-all`,
        {},
        { headers: getAuthHeaders() },
      );

      return response.data.modifiedCount;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to mark notifications as read"),
      );
    }
  },
);