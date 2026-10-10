import api from "../../constants/api";
import { API } from "../../constants/apiEndpoints";

// Short-lived auth cache: route guards + components often call checkAuth
// within the same navigation burst. Cache hits avoid duplicate /me round
// trips; TTL keeps logout/loginirt transitions fresh. No design change.
let cached = null;
let cachedAt = 0;
let pending = null;
const TTL_MS = 15000;

export const invalidateAuthCache = () => {
  cached = null;
  cachedAt = 0;
};

const checkAuth = async (options = {}) => {
  const { force = false } = options;
  const now = Date.now();
  if (!force && cached && now - cachedAt < TTL_MS) return cached;
  if (!force && pending) return pending;

  pending = (async () => {
    try {
      // Generous timeout: Render's free tier cold-starts can take 30s+,
      // and aborting the session check logs the user out spuriously.
      const response = await api.get(API.ACCOUNTS.ME, { timeout: 60000 });

      if (response.status === 200) {
        cached = {
          authenticated: true,
          user: response.data,
        };
        cachedAt = Date.now();
        return cached;
      }

      cached = {
        authenticated: false,
        user: null,
      };
      cachedAt = Date.now();
      return cached;
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 404) {
        cached = {
          authenticated: false,
          user: null,
        };
        cachedAt = Date.now();
        return cached;
      }

      console.error("Authentication check failed:", error);

      return {
        authenticated: false,
        user: null,
      };
    } finally {
      pending = null;
    }
  })();

  return pending;
};

export default checkAuth;
