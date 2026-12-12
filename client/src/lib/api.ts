import axios from "axios";

const TOKEN_KEY = "token";

// The token lives in localStorage so the user stays logged in after a refresh.
// The window check keeps these safe to call during server-side rendering.
export const getToken = () =>
  typeof window === "undefined" ? null : localStorage.getItem(TOKEN_KEY);

export const setToken = (token: string) => {
  localStorage.setItem(TOKEN_KEY, token);
};

export const clearToken = () => {
  localStorage.removeItem(TOKEN_KEY);
};

const api = axios.create({ baseURL: process.env.NEXT_PUBLIC_BACKEND_URL });

// The backend uses DRF token auth, which expects "Authorization: Token <key>"
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
});

export default api;
