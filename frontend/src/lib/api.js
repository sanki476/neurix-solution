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

// Razorpay (25% deposit)
export const fetchPaymentsConfig = () => api.get("/payments/config").then((r) => r.data);
export const createDepositOrder = (payload) =>
  api.post("/payments/create-order", payload).then((r) => r.data);
export const verifyDeposit = (payload) =>
  api.post("/payments/verify", payload).then((r) => r.data);

// Admin
export const adminLogin = (email, password) =>
  api.post("/auth/login", { email, password }).then((r) => r.data);

// Load Razorpay checkout.js script once
let _rzpPromise = null;
export function loadRazorpayCheckout() {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);
  if (_rzpPromise) return _rzpPromise;
  _rzpPromise = new Promise((resolve) => {
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.async = true;
    s.onload = () => resolve(true);
    s.onerror = () => { _rzpPromise = null; resolve(false); };
    document.body.appendChild(s);
  });
  return _rzpPromise;
}
