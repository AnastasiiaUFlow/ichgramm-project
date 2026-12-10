import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { getErrorMessage } from "../../utils/getErrorMessage";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return token ? { Authorization: `Bearer ${token}` } : undefined;
};

// GET /api/users/me
export const fetchMyProfile = createAsyncThunk(
  "profile/fetchMyProfile",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_URL}/api/users/me`,
        { headers: getAuthHeaders() },
      );

      return response.data.user;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to load profile"),
      );
    }
  },
);

// GET /api/posts/user/:userId
export const fetchMyPosts = createAsyncThunk(
  "profile/fetchMyPosts",
  async (userId, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_URL}/api/posts/user/${userId}`,
      );

      return response.data.posts;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to load profile posts"),
      );
    }
  },
);

// PATCH /api/users/me
export const updateMyProfile = createAsyncThunk(
  "profile/updateMyProfile",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axios.patch(
        `${API_URL}/api/users/me`,
        formData,
        {
          headers: getAuthHeaders(),
        },
      );

      return response.data.user;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to update profile"),
      );
    }
  },
);