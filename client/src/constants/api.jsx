import axios from "axios";
import { getToken } from "../utils/authToken";
import { getConsent } from "../utils/consent";

const baseURL = import.meta.env.DEV
  ? import.meta.env.VITE_DEVELOPMENT_SERVER_API_URL || "http://localhost:8000/"
  : import.meta.env.VITE_PRODUCTION_SERVER_API_URL || "https://abrovia-f9fb.onrender.com/";

const api = axios.create({
  baseURL,
  timeout: 15000,
  withCredentials: true,
});

// Coalesce concurrent identical GETs (parallel components often request the
// same endpoint on mount, e.g. subscription status). One network request,
// N waiters — halves burst load without changing data semantics.
const inflight = new Map();

const inflightKey = (url, params) =>
  `get::${url}::${JSON.stringify(params || {})}`;

const _get = api.get.bind(api);
api.get = (url, config = {}) => {
  const key = inflightKey(url, config.params);
  const existing = inflight.get(key);
  if (existing) return existing;
  const promise = _get(url, config);
  inflight.set(key, promise);
  const settle = () => {
    if (inflight.get(key) === promise) inflight.delete(key);
  };
  promise.then(settle, settle);
  return promise;
};

api.interceptors.request.use((config) => {
  // Rejected cookies => no credentialed requests and no persisted session:
  // the server still sets its cookie, but the browser won't store/send it.
  if (getConsent() === "rejected") {
    config.withCredentials = false;
  }
  // Bearer header authenticates even where the cross-site cookie is dropped.
  const token = getToken();
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use((response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      if (error.response.status === 401) {
        console.log("Authentication required.");
      } else {
        console.error("API Error:", error.response.status, error.response.data,);
      }
    } else if (error.code === "ECONNABORTED") {
      console.error("API timeout:", error.message);
    } else {
      console.error("Network Error:", error.message);
    }

    return Promise.reject(error);
  },
);

export default api;
