import axios from 'axios';
import { getGuestId } from './utils';

const ENV_API_URL = process.env.NEXT_PUBLIC_API_URL;
const API_BASE_URL =
  typeof window !== 'undefined'
    ? '/api/proxy'
    : ENV_API_URL || 'https://api.nalmarafashion.com/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      config.headers['x-guest-id'] = getGuestId();
      try {
        const token = localStorage.getItem('auth_token');
        if (token) {
          config.headers['Authorization'] = `Bearer ${token}`;
        }
      } catch {
        // Ignore storage restriction errors; HttpOnly cookie still works
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message || error.message || 'An unexpected error occurred';
    return Promise.reject({ ...error, customMessage: message });
  }
);
