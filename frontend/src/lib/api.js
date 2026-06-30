import axios from "axios";

const BACKEND = process.env.REACT_APP_BACKEND_URL;
export const API_BASE = `${BACKEND}/api`;

export const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});

// Public endpoints
export const submitContact = (payload) => api.post("/contact", payload).then((r) => r.data);
export const subscribeNewsletter = (email) => api.post("/newsletter", { email }).then((r) => r.data);
export const submitQuote = (payload) => api.post("/quote", payload).then((r) => r.data);
export const submitCareer = (payload) => api.post("/career", payload).then((r) => r.data);
export const fetchStats = () => api.get("/stats").then((r) => r.data);

// Admin (token-based)
export const adminLogin = (email, password) => api.post("/auth/login", { email, password }).then((r) => r.data);
