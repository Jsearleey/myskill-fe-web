import axios from "axios";

// Ganti dengan URL backend setelah di-hosting di Vercel
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Sisipkan token JWT otomatis di setiap request jika ada
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("myskill_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
