import axios from "axios";

const baseURL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");
export const api = axios.create({
  baseURL,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
  timeout: 20000,
});

let accessToken = null;
let refreshPromise = null;

export function setAccessToken(token) {
  accessToken = token || null;
}

export function getApiError(error) {
  return error?.response?.data?.error?.message || error?.message || "Something went wrong. Please try again.";
}

api.interceptors.request.use((config) => {
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
  return config;
});

api.interceptors.response.use((response) => response, async (error) => {
  const original = error.config;
  const isAuthRoute = original?.url?.includes("/api/auth/");
  if (error.response?.status !== 401 || !original || original._retried || isAuthRoute) {
    if (error.response?.status === 401 && !isAuthRoute) {
      accessToken = null;
      window.dispatchEvent(new Event("taskflow:auth-expired"));
    }
    return Promise.reject(error);
  }
  original._retried = true;
  try {
    if (!refreshPromise) {
      refreshPromise = axios.post(`${baseURL}/api/auth/refresh`, {}, { withCredentials: true, timeout: 20000 })
        .then((response) => {
          accessToken = response.data.data.accessToken;
          return accessToken;
        })
        .finally(() => { refreshPromise = null; });
    }
    const token = await refreshPromise;
    original.headers = { ...original.headers, Authorization: `Bearer ${token}` };
    return api(original);
  } catch (refreshError) {
    accessToken = null;
    window.dispatchEvent(new Event("taskflow:auth-expired"));
    return Promise.reject(refreshError);
  }
});
