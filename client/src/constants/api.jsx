import axios from "axios";
import { getToken, getRefreshToken, saveToken, clearToken, clearRefreshToken } from "../utils/authToken";
import { getNotice } from "../utils/notice";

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

// Sliding session: one shared refresh flight for concurrent 401s.
// Retries ride out cold starts / blips; tokens are wiped ONLY on an
// explicit 401 (dead session) — never on timeouts or network errors.
let refreshFlight = null;
let refreshDead = false;
const refreshAccessToken = (oldAccessToken = null) => {
  if (!refreshFlight) {
    refreshDead = false;
    refreshFlight = (async () => {
      try {
        for (let attempt = 0; attempt < 3; attempt++) {
          try {
            const res = await axios.post(
              `${baseURL.replace(/\/+$/, "")}/user/refresh/`,
              {
                refresh_token: getRefreshToken() || undefined,
                // Handed to the server so the previous access token is blacklisted.
                access_token: oldAccessToken || undefined,
              },
              {
                timeout: 60000,
                withCredentials: getNotice() !== "rejected",
                headers: { "Content-Type": "application/json" },
              },
            );
            if (res.data?.token) {
              saveToken(res.data.token);
              return true;
            }
            break;
          } catch (err) {
            if (err.response) {
              // Explicit rejection (or server error): retrying won't help.
              if (err.response.status === 401) refreshDead = true;
              break;
            }
            // Timeout / offline: retry unless this was the last attempt.
            // Tokens stay untouched so the session survives the outage.
            if (attempt === 2) break;
          }
        }
        return false;
      } finally {
        refreshFlight = null;
      }
    })();
  }
  return refreshFlight.then((ok) => {
    if (!ok && refreshDead) {
      clearToken();
      clearRefreshToken();
    }
    return ok;
  });
};

// Seconds of access-token life left, or Infinity when unknown.
const accessLifetimeLeftMs = () => {
  try {
    const token = getToken();
    if (!token) return Infinity;
    const payload = token.split(".")[1] || "";
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const exp = JSON.parse(atob(normalized))?.exp;
    if (!exp) return Infinity;
    return exp * 1000 - Date.now();
  } catch {
    return Infinity;
  }
};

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

api.interceptors.request.use(async (config) => {
  // Rejected cookies => no credentialed requests and no persisted session:
  // the server still sets its cookie, but the browser won't store/send it.
  if (getNotice() === "rejected") {
    config.withCredentials = false;
  }
  // Proactive slide: refresh up to a minute before expiry so requests never
  // hit a dead token in the first place. Skipped for the auth calls.
  const url = config?.url || "";
  if (
    getToken() &&
    getRefreshToken() &&
    !url.includes("/user/refresh") &&
    !url.includes("/user/authenticate-user") &&
    accessLifetimeLeftMs() < 60000
  ) {
    await refreshAccessToken(getToken());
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
  async (error) => {
    const { config, response } = error;
    const url = config?.url || "";
    const isAuthCall =
      url.includes("/user/refresh") || url.includes("/user/authenticate-user");
    // Expired access token: slide the session with the refresh token once,
    // then replay the original request. Skipped for the auth calls
    // themselves to avoid loops.
    if (response?.status === 401 && config && !config._retry && !isAuthCall) {
      config._retry = true;
      const ok = await refreshAccessToken(getToken());
      if (ok) {
        const token = getToken();
        config.headers = config.headers || {};
        if (token) config.headers.Authorization = `Bearer ${token}`;
        return api(config);
      }
    }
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
