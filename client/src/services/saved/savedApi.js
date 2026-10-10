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

// ---- Notes ----
export const listNotes = () => wrap(() => api.get(API.SAVED.NOTES));

export const createNote = (note) => wrap(() => api.post(API.SAVED.NOTES, note));

export const updateNote = (id, note) => wrap(() => api.put(`${API.SAVED.NOTES}/${id}`, note));

export const deleteNote = (id) => wrap(() => api.delete(`${API.SAVED.NOTES}/${id}`));

// ---- Saved universities ----
export const listSavedUniversities = () => wrap(() => api.get(API.SAVED.UNIVERSITIES));

export const saveUniversity = (payload) =>
  wrap(() => api.post(API.SAVED.UNIVERSITIES, payload));

export const removeSavedUniversity = (rowId) =>
  wrap(() => api.delete(`${API.SAVED.UNIVERSITIES}/${rowId}`));

// university_id (catalogue id as string) -> server row id, for deletes.
let rowIdCache = {};

export const primeRowIdCache = (rows) => {
  rowIdCache = {};
  (rows || []).forEach((r) => {
    if (r?.university_id) rowIdCache[String(r.university_id)] = r.id;
  });
};

export const resolveRowId = async (universityId) => {
  const key = String(universityId);
  if (rowIdCache[key]) return rowIdCache[key];
  const { status, data } = await listSavedUniversities();
  if (status !== 200) return null;
  primeRowIdCache(data?.data);
  return rowIdCache[key] || null;
};
