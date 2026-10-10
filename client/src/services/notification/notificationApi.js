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

export const getMyNotifications = () => wrap(() => api.get(API.NOTIFICATIONS.MINE));

export const getUnreadCount = () => wrap(() => api.get(API.NOTIFICATIONS.UNREAD_COUNT));

export const markNotificationRead = (id) =>
  wrap(() => api.put(API.NOTIFICATIONS.MARK_READ(id)));
