import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { getErrorMessage } from "../../utils/getErrorMessage";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return token ? { Authorization: `Bearer ${token}` } : undefined;
};

// GET /api/comments/likes/:commentId
export const fetchCommentLikes = createAsyncThunk(
  "commentLikes/fetchCommentLikes",
  async (commentId, { rejectWithValue }) => {
    if (!commentId) {
      return rejectWithValue("Comment id is required");
    }

    try {
      const response = await axios.get(
        `${API_URL}/api/comments/likes/${commentId}`,
      );

      return {
        commentId,
        likes: response.data.likes,
        count: response.data.count,
      };
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to load comment likes"),
      );
    }
  },
);

// POST /api/comments/likes/:commentId
export const toggleCommentLike = createAsyncThunk(
  "commentLikes/toggleCommentLike",
  async (commentId, { rejectWithValue }) => {
    if (!commentId) {
      return rejectWithValue("Comment id is required");
    }

    try {
      const response = await axios.post(
        `${API_URL}/api/comments/likes/${commentId}`,
        {},
        { headers: getAuthHeaders() },
      );

      return {
        commentId,
        liked: response.data.liked,
        like: response.data.like,
        count: response.data.count,
      };
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to toggle comment like"),
      );
    }
  },
);