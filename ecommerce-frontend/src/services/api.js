import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
});

API.interceptors.request.use((config) => {
  const userInfo = localStorage.getItem('userInfo');
  if (userInfo) {
    const { token } = JSON.parse(userInfo);
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const login = (email, password) =>
  API.post('/users/login', { email, password });

export const register = (name, email, password) =>
  API.post('/users', { name, email, password });

export const getProducts = () => API.get('/products');

export const getProductById = (id) => API.get(`/products/${id}`);

export const createOrder = (order) => API.post('/orders', order);

export const getMyOrders = () => API.get('/orders/myorders');

export default API;
