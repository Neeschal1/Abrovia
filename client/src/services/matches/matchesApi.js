import api from "../../constants/api";

const wrap = async (fn) => {
  try {
    const res = await fn();
    return { status: res.status, data: res.data };
  } catch (err) {
    return { status: err.response?.status || 0, data: null };
  }
};

export const getMatches = () =>
  wrap(() => api.get("/uni-details/matches", { timeout: 60000 }));
