import axios from "axios";

export const tokenKey = "campusgigs-token";
export const sessionExpiredEvent = "campusgigs-session-expired";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5001/api",
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(tokenKey);
  if (token && !config.skipAuth) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const token = localStorage.getItem(tokenKey);
    // A response sent before a fresh login must not clear the new session.
    if (error.response?.status === 401 && token &&
        error.config?.headers?.Authorization === `Bearer ${token}`) {
      localStorage.removeItem(tokenKey);
      window.dispatchEvent(new Event(sessionExpiredEvent));
    }
    return Promise.reject(error);
  }
);

export function apiError(error, fallback) {
  return error.response?.data?.errors?.join(" ") || error.response?.data?.message || fallback;
}

export default api;
