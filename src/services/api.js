import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://clg-bcknd.onrender.com/api',
  timeout: 15000, // Increased timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
API.interceptors.request.use(
  (config) => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      try {
        const token = JSON.parse(userInfo).token;
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      } catch (error) {
        console.error('Error parsing user info:', error);
        localStorage.removeItem('userInfo');
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Enhanced response interceptor with better error handling
API.interceptors.response.use(
  (response) => response,
  (error) => {
    const { response } = error;
    
    if (error.code === 'ERR_NETWORK') {
      console.error('Network error - Server might be down');
      error.message = 'Unable to connect to server. Please check your internet connection or try again later.';
    } else if (error.code === 'ECONNABORTED') {
      console.error('Request timeout');
      error.message = 'Request timeout. Please try again.';
    } else if (response?.status === 502) {
      console.error('Server error (502 Bad Gateway)');
      error.message = 'Server is temporarily unavailable. Please try again in a few moments.';
    } else if (response?.status === 503) {
      console.error('Service unavailable');
      error.message = 'Service is temporarily unavailable. Please try again later.';
    } else if (response?.status === 401) {
      localStorage.removeItem('userInfo');
      window.location.href = '/login';
    }
    
    return Promise.reject(error);
  }
);

export default API;