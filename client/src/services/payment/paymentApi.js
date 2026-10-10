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

export const submitPayment = (planId, file) => {
  const form = new FormData();
  form.append("plan", planId);
  form.append("screenshot", file);
  return wrap(() => api.post(API.PAYMENTS.SUBMIT, form));
};

export const getPaymentStatus = () => wrap(() => api.get(API.PAYMENTS.STATUS));

export const getMyPayments = () => wrap(() => api.get(API.PAYMENTS.MINE));

export const cancelSubscriptionPayment = () =>
  wrap(() => api.post(API.PAYMENTS.CANCEL, {}, { timeout: 60000 }));
