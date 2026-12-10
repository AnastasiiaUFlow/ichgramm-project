import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { getErrorMessage } from "../../utils/getErrorMessage";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return token ? { Authorization: `Bearer ${token}` } : undefined;
};

const getUserId = (user) =>
  typeof user === "string" ? user : user._id || user.userId || user.id || "";

// Загружает с сервера информацию о подписках пользователя
// GET /api/subscriptions/:userId/followers
// GET /api/subscriptions/:userId/following
export const fetchSubscriptionSummary = createAsyncThunk(
  "subscriptions/fetchSummary",
  async ({ userId, currentUserId }, { rejectWithValue }) => {
    try {
      const headers = getAuthHeaders();
      const [followersResponse, followingResponse] = await Promise.all([
        axios.get(
          `${API_URL}/api/subscriptions/${userId}/followers`,
          { headers },
        ),
        axios.get(
          `${API_URL}/api/subscriptions/${userId}/following`,
          { headers },
        ),
      ]);

      return {
        userId,
        followersCount: followersResponse.data.count,
        followingCount: followingResponse.data.count,
        isFollowing: followersResponse.data.followers.some(
          (item) => getUserId(item.follower) === currentUserId,
        ),
      };
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to load subscriptions"),
      );
    }
  },
);

// POST /api/subscriptions/:userId
export const followUser = createAsyncThunk(
  "subscriptions/followUser",
  async (userId, { rejectWithValue }) => {
    if (!userId) {
      return rejectWithValue("User id is required");
    }
    try {
      await axios.post(
        `${API_URL}/api/subscriptions/${userId}`,
        {},
        { headers: getAuthHeaders() },
      );

      return userId;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Failed to follow user"));
    }
  },
);

// DELETE /api/subscriptions/:userId
export const unfollowUser = createAsyncThunk(
  "subscriptions/unfollowUser",
  async (userId, { rejectWithValue }) => {
    if (!userId) {
      return rejectWithValue("User id is required");
    }
    try {
      await axios.delete(`${API_URL}/api/subscriptions/${userId}`, {
        headers: getAuthHeaders(),
      });

      return userId;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Failed to unfollow user"));
    }
  },
);

// GET /api/subscriptions/:userId/followers
export const fetchUserFollowers = createAsyncThunk(
  "subscriptions/fetchUserFollowers",
  async (userId, { rejectWithValue }) => {
    if (!userId) {
      return rejectWithValue("User id is required");
    }

    try {
      const response = await axios.get(
        `${API_URL}/api/subscriptions/${userId}/followers`,
        { headers: getAuthHeaders() },
      );

      return {
        userId,
        users: response.data.followers
          .map((item) => item.follower)
          .filter((user) => Boolean(user)),
        count: response.data.count,
      };
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to load followers"),
      );
    }
  },
);

// GET /api/subscriptions/:userId/following
export const fetchUserFollowing = createAsyncThunk(
  "subscriptions/fetchUserFollowing",
  async (userId, { rejectWithValue }) => {
    if (!userId) {
      return rejectWithValue("User id is required");
    }

    try {
      const response = await axios.get(
        `${API_URL}/api/subscriptions/${userId}/following`,
        { headers: getAuthHeaders() },
      );

      return {
        userId,
        users: response.data.following

          // берёт из каждого объекта только пользователя. Было: [{ follower: user1 }, { follower: user2 }] стало: [user1, user2]
          .map((item) => item.following)
          // после фильтра здесь точно остались только User, не undefined.
          .filter((user) => Boolean(user)),
        count: response.data.count,
      };
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to load following"),
      );
    }
  },
);