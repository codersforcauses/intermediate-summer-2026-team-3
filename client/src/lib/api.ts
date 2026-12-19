import axios from "axios";

const TOKEN_KEY = "token";

export const getToken = () =>
  typeof window !== "undefined" ? localStorage.getItem(TOKEN_KEY) : null;

export const setToken = (token: string) =>
  localStorage.setItem(TOKEN_KEY, token);

export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

const api = axios.create({ baseURL: process.env.NEXT_PUBLIC_BACKEND_URL });

// DRF TokenAuthentication expects "Token <key>", not "Bearer"
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Token ${token}`;
  return config;
});

export default api;
