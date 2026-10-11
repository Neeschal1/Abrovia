import axios from "axios";

export const API_BASE = (
  import.meta.env.VITE_API_URL || "https://abrovia-f9fb.onrender.com"
).replace(/\/+$/, "");

const api = axios.create({
  baseURL: API_BASE,
  timeout: 60000,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

// Bearer token kept in memory only (never persisted): it authenticates every
// request even in browsers that block third-party cookies, and it vanishes
// on reload — so credentials are still asked on every visit.
let adminToken = null;
export const setAdminToken = (token) => {
  adminToken = token || null;
};

api.interceptors.request.use((config) => {
  if (adminToken) config.headers.Authorization = `Bearer ${adminToken}`;
  return config;
});

export const receiptUrl = (path) =>
  path ? `${API_BASE}/${String(path).replace(/^\/+/, "")}` : null;

const wrap = async (fn) => {
  try {
    const res = await fn();
    return { status: res.status, data: res.data };
  } catch (err) {
    return { status: err.response?.status || 0, data: err.response?.data || null };
  }
};

export const adminLogin = (username, password) =>
  wrap(() => api.post("/admin/login", { username, password }));
export const adminLogout = () => wrap(() => api.post("/admin/logout", {}));
export const fetchStats = () => wrap(() => api.get("/admin/stats"));
export const fetchUsers = (params = {}) => wrap(() => api.get("/admin/users", { params }));
export const fetchUserDetail = (id) => wrap(() => api.get(`/admin/users/${id}`));
export const toggleUserAdmin = (id, is_admin) =>
  wrap(() => api.put(`/admin/users/${id}/admin`, { is_admin }));
export const fetchPayments = (params = {}) => wrap(() => api.get("/admin/payments", { params }));
export const reviewPayment = (id, decision, plan) =>
  wrap(() => api.put(`/admin/payments/${id}/review`, { status: decision, plan }));
export const fetchReviews = (params = {}) => wrap(() => api.get("/admin/reviews", { params }));
export const deleteReview = (id) => wrap(() => api.delete(`/admin/reviews/${id}`));
export const fetchNotifications = (params = {}) =>
  wrap(() => api.get("/admin/notifications", { params }));
export const createNotification = (payload) =>
  wrap(() => api.post("/admin/notifications", payload));
export const deleteNotification = (id) =>
  wrap(() => api.delete(`/admin/notifications/${id}`));
export const fetchApiHits = () => wrap(() => api.get("/admin/api-hits"));
export const fetchPresence = () => wrap(() => api.get("/admin/presence"));

// Screenshots load as blobs (Authorization header works here, unlike plain
// <img> tags) and are cached per payment for the session.
const receiptCache = new Map();
export const fetchReceiptUrl = async (id) => {
  if (receiptCache.has(id)) return receiptCache.get(id);
  try {
    const res = await api.get(`/admin/payments/${id}/receipt`, { responseType: "blob" });
    const url = URL.createObjectURL(res.data);
    receiptCache.set(id, url);
    return url;
  } catch {
    receiptCache.set(id, null);
    return null;
  }
};
export const fetchAdmins = () => wrap(() => api.get("/admin/list"));
export const createAdmin = (username, password) =>
  wrap(() => api.post("/admin/create", { username, password }));
export const fetchServices = (params = {}) => wrap(() => api.get("/services", { params }));
export const createService = (payload) => wrap(() => api.post("/services", payload));
export const updateService = (id, payload) => wrap(() => api.put(`/services/${id}`, payload));
export const deleteService = (id) => wrap(() => api.delete(`/services/${id}`));

export default api;
