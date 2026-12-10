import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { getErrorMessage } from "../../utils/getErrorMessage";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return token ? { Authorization: `Bearer ${token}` } : undefined;
};

// GET /api/comments/:postId
export const fetchPostComments = createAsyncThunk(
  "comments/fetchPostComments",
  async (postId, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_URL}/api/comments/${postId}`,
      );

      return {
        postId,
        comments: response.data.comments,
        count: response.data.count,
      };
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Failed to load comments"));
    }
  },
);

// POST /api/comments/:postId
export const addPostComment = createAsyncThunk(
  "comments/addPostComment",
  async ({ postId, text }, { rejectWithValue }) => {
    if (!postId) {
      return rejectWithValue("Post id is required");
    }

    if (!text.trim()) {
      return rejectWithValue("Comment text is required");
    }

    try {
      const response = await axios.post(
        `${API_URL}/api/comments/${postId}`,
        { text: text.trim() },
        { headers: getAuthHeaders() },
      );

      return {
        postId,
        comment: response.data.comment,
      };
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Failed to add comment"));
    }
  },
);

// DELETE /api/comments/:commentId
export const deletePostComment = createAsyncThunk(
  "comments/deletePostComment",
  async ({ postId, commentId }, { rejectWithValue }) => {
    if (!commentId) {
      return rejectWithValue("Comment id is required");
    }

    try {
      await axios.delete(`${API_URL}/api/comments/${commentId}`, {
        headers: getAuthHeaders(),
      });

      return {
        postId,
        commentId,
      };
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Failed to delete comment"));
    }
  },
);