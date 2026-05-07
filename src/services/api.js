import axios from 'axios';

const baseUrl = import.meta.env.VITE_API_URL || '/api';
const API = axios.create({ baseURL: baseUrl });

API.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('token') || sessionStorage.getItem('company_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

API.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);

export const login = (data) => API.post('/auth/login', data);
export const register = (data) => API.post('/auth/register', data);
export const getProjects = (params) => API.get('/projects', { params });
export const getUnits = (params) => API.get('/units', { params });
export const getTenants = (params) => API.get('/tenants', { params });
export const getOwners = (params) => API.get('/owners', { params });
export const getOwnerById = (id) => API.get(`/owners/${id}`);
export const getLeases = (params) => API.get('/leases', { params });
export const getDashboardStats = () => API.get('/dashboard/stats');
export const getActivityLogs = (params) => API.get('/activity/activity-logs', { params });

export default API;
