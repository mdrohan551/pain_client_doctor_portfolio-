import { createAsyncThunk } from "@reduxjs/toolkit";

// Get API URL from environment variable
const API_URL = import.meta.env.VITE_API_URL;

// Login Thunk
export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
      });

      const data = await response.json();

      if (!response.ok) {
        return rejectWithValue(data.message || "Login failed");
      }

      // Store token in localStorage
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      return data;
    } catch (error) {
      return rejectWithValue(error.message || "Network error");
    }
  },
);

// Logout Thunk
export const logoutUser = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      // TODO: Add API call if needed
      // await fetch(`${API_URL}/logout`, { method: 'POST' });

      // Clear localStorage
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      return true;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);
