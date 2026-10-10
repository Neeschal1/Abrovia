import axios from "axios";

export const API_BASE = (
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000"
).replace(/\/+$/, "");

const api = axios.create({
  baseURL: API_BASE,
  timeout: 60000,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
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
export const reviewPayment = (id, decision) =>
  wrap(() => api.put(`/admin/payments/${id}/review`, { status: decision }));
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
export const fetchAdmins = () => wrap(() => api.get("/admin/list"));
export const createAdmin = (username, password) =>
  wrap(() => api.post("/admin/create", { username, password }));

export default api;
