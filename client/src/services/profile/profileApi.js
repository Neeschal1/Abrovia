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

export const getMyProfile = () => wrap(() => api.get(API.PROFILE.MINE));

export const createProfile = (payload) => wrap(() => api.post(API.PROFILE.CREATE, payload));

export const updateProfile = (payload) => wrap(() => api.put(API.PROFILE.UPDATE, payload));

export const deleteProfile = () => wrap(() => api.delete(API.PROFILE.DELETE));
