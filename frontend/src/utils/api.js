import axios from 'axios';

// API Configuration
const API_BASE_URL = 'http://127.0.0.1:8000/api';

// Create axios instance with base configuration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests if available
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token') || localStorage.getItem('adminToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle responses
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Unauthorized - clear tokens and redirect to login
      localStorage.removeItem('token');
      localStorage.removeItem('adminToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Movies API
export const movieAPI = {
  getAll: () => apiClient.get('/movies/'),
  getById: (id) => apiClient.get(`/movies/${id}/`),
  create: (data) => apiClient.post('/movies/', data),
  update: (id, data) => apiClient.put(`/movies/${id}/`, data),
  delete: (id) => apiClient.delete(`/movies/${id}/`)
};

// Shows API
export const showAPI = {
  getAll: () => apiClient.get('/shows/'),
  getById: (id) => apiClient.get(`/shows/${id}/`),
  create: (data) => apiClient.post('/shows/', data),
  update: (id, data) => apiClient.put(`/shows/${id}/`, data),
  delete: (id) => apiClient.delete(`/shows/${id}/`)
};

// Bookings API
export const bookingAPI = {
  getAll: () => apiClient.get('/bookings/'),
  getById: (id) => apiClient.get(`/bookings/${id}/`),
  create: (data) => apiClient.post('/bookings/', data),
  cancel: (id) => apiClient.delete(`/bookings/${id}/`)
};

// Users API
export const userAPI = {
  getAll: () => apiClient.get('/users/'),
  getById: (id) => apiClient.get(`/users/${id}/`),
  create: (data) => apiClient.post('/users/', data),
  update: (id, data) => apiClient.put(`/users/${id}/`, data),
  delete: (id) => apiClient.delete(`/users/${id}/`)
};

// Seats API
export const seatAPI = {
  getByScreen: (screenId) => apiClient.get(`/seats/?screen=${screenId}`),
  getAll: () => apiClient.get('/seats/')
};

// Authentication API
export const authAPI = {
  login: (email, password) => apiClient.post('/login/', { email, password }),
  signup: (data) => apiClient.post('/signup/', data),
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('adminToken');
  }
};

export default apiClient;
