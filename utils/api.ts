// utils/api.ts (Dengan Pengecekan Browser)

import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_API || "http://localhost:8000/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
  withXSRFToken: true,
});

api.interceptors.request.use(
  (config) => {
    // Cek apakah kode sedang berjalan di browser
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    // Jika di Server, token tidak akan ditambahkan, yang dapat menyebabkan masalah AUTH
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
