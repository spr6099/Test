import axios from "axios";

export const baseUrl = "http://localhost:3001";

const axiosInstance = axios.create({
  baseURL: `${baseUrl}`,
  withCredentials: true,
});

// Axios interceptor

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default axiosInstance;
