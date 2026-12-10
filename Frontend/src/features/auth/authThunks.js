/**
 *  API-запросы пишутся в authThunks.js

 Туда идут запросы к backend:
 POST /api/auth/login
 POST /api/auth/register
 POST /api/auth/forgot-password
 PATCH /api/auth/reset-password/:token
 */

import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { getErrorMessage } from "../../utils/getErrorMessage";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

// POST /api/auth/login
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_URL}/api/auth/login`, payload);
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Login failed"));
    }
  },
);

// POST /api/auth/register
export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_URL}/api/auth/register`,
        payload,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Registration failed"));
    }
  },
);
// rejectWithValue - это функция из createAsyncThunk, которая позволяет самой задать, что попадёт в action.payload, если запрос упал

// POST /api/auth/forgot-password
export const forgotPassword = createAsyncThunk(
  "auth/forgotPassword",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_URL}/api/auth/forgot-password`,
        payload,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Password reset request failed"),
      );
    }
  },
);

// PATCH /api/auth/reset-password/:token
export const resetPassword = createAsyncThunk(
  "auth/resetPassword",

  // async (payload, { rejectWithValue }) => {
  //   const token = payload.token;
  //   const password = payload.password;
  // }
  async ({ token, password }, { rejectWithValue }) => {
    try {
      const response = await axios.patch(
        `${API_URL}/api/auth/reset-password/${token}`,
        { password },
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Password reset failed"));
    }
  },
);