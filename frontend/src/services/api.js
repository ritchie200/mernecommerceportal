import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json"
  }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

const unwrap = (request) => request.then((response) => response.data);

export const authService = {
  register: (payload) => unwrap(api.post("/auth/register", payload)),
  login: (payload) => unwrap(api.post("/auth/login", payload)),
  me: () => unwrap(api.get("/auth/me"))
};

export const productService = {
  list: (params) => unwrap(api.get("/products", { params })),
  detail: (id) => unwrap(api.get(`/products/${id}`)),
  create: (payload) => unwrap(api.post("/products", payload)),
  update: (id, payload) => unwrap(api.put(`/products/${id}`, payload)),
  remove: (id) => unwrap(api.delete(`/products/${id}`))
};

export const orderService = {
  create: (payload) => unwrap(api.post("/orders", payload)),
  mine: () => unwrap(api.get("/orders/my")),
  all: () => unwrap(api.get("/orders")),
  updateStatus: (id, status) => unwrap(api.patch(`/orders/${id}/status`, { status }))
};

export const adminService = {
  summary: () => unwrap(api.get("/admin/summary"))
};

export const getApiError = (error) => error.response?.data?.message || error.message || "Request failed";

export default api;
