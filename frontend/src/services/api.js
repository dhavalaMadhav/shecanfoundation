import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 15000 // 15 Seconds timeout
});

// Attach Authorization Bearer token to headers dynamically on dashboard calls
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('shecan-admin-token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default API;
