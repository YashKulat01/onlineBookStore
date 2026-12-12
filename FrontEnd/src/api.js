import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8082",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export function getErrorMessage(error, fallback) {
  return error.response?.data?.message || error.response?.data?.error || error.message || fallback;
}

export function getImageUrl(path) {
  if (!path) return "";
  if (/^(https?:)?\/\//i.test(path) || path.startsWith("data:")) return path;
  let cleanPath = path.replace(/\\/g, "/").replace(/^\/+/, "");
  if (!cleanPath.includes("/")) cleanPath = `uploads/books/${cleanPath}`;
  const root = api.defaults.baseURL.replace(/\/+$/, "");
  return `${root}/${cleanPath}`;
}
