import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { getErrorMessage } from "../../utils/getErrorMessage";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return token ? { Authorization: `Bearer ${token}` } : undefined;
};

// GET /api/likes/:postId
export const fetchPostLikes = createAsyncThunk(
  "likes/fetchPostLikes",
  async (postId, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_URL}/api/likes/${postId}`,
      );

      return {
        postId,
        likes: response.data.likes,
        count: response.data.count,
      };
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Failed to load likes"));
    }
  },
);

// POST /api/likes/:postId
export const togglePostLike = createAsyncThunk(
  "likes/togglePostLike",
  async (postId, { rejectWithValue }) => {
    if (!postId) {
      return rejectWithValue("Post id is required");
    }

    try {
      const response = await axios.post(
        `${API_URL}/api/likes/${postId}`,
        {},
        { headers: getAuthHeaders() },
      );

      return {
        postId,
        liked: response.data.liked,
        like: response.data.like,
      };
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Failed to toggle like"));
    }
  },
);