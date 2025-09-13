import axios from "axios";

// Vite exposes env vars on import.meta.env and expects a VITE_ prefix.
// Use VITE_API_URL in a .env file, otherwise fall back to localhost.
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    // AuthContext stores the token under STORAGE_KEYS.TOKEN = 'somani_finance_token'.
    // Check localStorage/sessionStorage and also fallback to legacy 'token' key.
    const token =
      localStorage.getItem("somani_finance_token") ||
      sessionStorage.getItem("somani_finance_token") ||
      localStorage.getItem("token") ||
      sessionStorage.getItem("token");

    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;
