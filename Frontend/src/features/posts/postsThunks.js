import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { getErrorMessage } from "../../utils/getErrorMessage";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return token ? { Authorization: `Bearer ${token}` } : undefined;
};

// GET /api/posts/explore
export const fetchExplorePosts = createAsyncThunk(
  "posts/fetchExplorePosts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_URL}/api/posts/explore`,
      );

      return response.data.posts;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Failed to load explore posts"));
    }
  },
);

// GET /api/posts
export const fetchAllPosts = createAsyncThunk(
  "posts/fetchAllPosts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/api/posts`);

      return response.data.posts;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Failed to load posts"));
    }
  },
);

// GET /api/posts/:id
export const fetchPostById = createAsyncThunk(
  "posts/fetchPostById",
  async (postId, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_URL}/api/posts/${postId}`,
      );

      return response.data.post;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Failed to load post"));
    }
  },
);

// POST /api/posts
export const createPost = createAsyncThunk(
  "posts/createPost",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_URL}/api/posts`,
        formData,
        {
          headers: getAuthHeaders(),
        },
      );

      return response.data.post;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Failed to create post"));
    }
  },
);

// PATCH /api/posts/:id
export const updatePost = createAsyncThunk(
  "posts/updatePost",
  async ({ postId, formData }, { rejectWithValue }) => {
    try {
      const response = await axios.patch(
        `${API_URL}/api/posts/${postId}`,
        formData,
        {
          headers: getAuthHeaders(),
        },
      );

      return response.data.post;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Failed to update post"));
    }
  },
);

// DELETE /api/posts/:id
export const deletePost = createAsyncThunk(
  "posts/deletePost",
  async (postId, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_URL}/api/posts/${postId}`, {
        headers: getAuthHeaders(),
      });

      return postId;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Failed to delete post"));
    }
  },
);