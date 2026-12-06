// services/api.js
// One shared Axios instance for every backend call.
// Usage later: api.get("/gigs"), api.post("/auth/login", data)
import axios from "axios";

const api = axios.create({
  // Read from client/.env -> VITE_API_URL=http://localhost:5000/api
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
});

// Module 2: add an interceptor here to attach the JWT token to each request.

export default api;
