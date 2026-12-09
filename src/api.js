import axios from "axios";

// Central API client. Phase 1 uses local fixtures; Phase 3 will connect the views.
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000",
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});
