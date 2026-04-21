// ============================================================
// FILE: frontend/src/services/api.js
// ROLE: All backend API calls using Axios
//       Change BASE_URL to your machine's IP when testing
//       on a real device (not localhost)
// ============================================================
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// ⚠️ Change this to your computer's local IP if testing on phone
// e.g. 'http://192.168.1.5:5000/api'
export const BASE_URL = 'http://192.168.31.116:5000/api';

const api = axios.create({ baseURL: BASE_URL });

// Attach JWT token to every request automatically
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ── AUTH ─────────────────────────────────────────────────
export const login = (email, password) =>
  api.post('/auth/login', { email, password });

export const register = (name, email, password, role) =>
  api.post('/auth/register', { name, email, password, role });

// ── PRODUCTS ──────────────────────────────────────────────
export const addProduct = (data) =>
  api.post('/products', data);

export const getMyProducts = () =>
  api.get('/products/my');

export const getAllProducts = () =>
  api.get('/products');

export const getProductById = (id) =>
  api.get(`/products/${id}`);

// ── FEEDBACK ─────────────────────────────────────────────
export const submitFeedback = (productId, rating, comment) =>
  api.post('/feedback', { productId, rating, comment });

export const getFeedback = (productId) =>
  api.get(`/feedback/${productId}`);

export default api;