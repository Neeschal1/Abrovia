import api from "../../constants/api";
import { API } from "../../constants/apiEndpoints";

const wrap = async (fn) => {
  try {
    const res = await fn();
    return { status: res.status, data: res.data };
  } catch (err) {
    return { status: err.response?.status || 0, data: null };
  }
};

export const getMyReview = () => wrap(() => api.get(API.REVIEWS.MINE));

export const submitReview = (stars, description) =>
  wrap(() => api.post(API.REVIEWS.CREATE, { stars, description }));

export const deleteMyReview = () => wrap(() => api.delete(API.REVIEWS.MINE));
