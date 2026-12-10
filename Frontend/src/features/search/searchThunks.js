import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { getErrorMessage } from "../../utils/getErrorMessage";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

// GET /api/users/search?query=...
export const searchUsers = createAsyncThunk(
  "search/searchUsers",
  async (query, { rejectWithValue }) => {
    if (!query.trim()) {
      return {
        users: [],
        count: 0,
      };
    }

    try {
      const response = await axios.get(
        `${API_URL}/api/users/search`,
        {
          // Это способ axios добавить query-параметр в URL
          params: {
            query: query.trim(),
          },
        },
      );

      return {
        users: response.data.users,
        count: response.data.count,
      };
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Failed to search users"));
    }
  },
);