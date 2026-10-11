import { getNotice } from "./notice";

// Bearer token store. The login response carries the JWT; keeping a copy
// here lets every API call authenticate via the Authorization header even
// when the browser drops the cross-site session cookie (Safari ITP, Brave).
// The HttpOnly cookie remains as a second channel where accepted.
//
// When the user rejects cookies, nothing is persisted: the token lives only
// in memory, so the session ends with the tab.
const TOKEN_KEY = "abrovia-token";
const REFRESH_KEY = "abrovia-refresh-token";
let memoryToken = "";
let memoryRefresh = "";

const remember = (key, value, memory) => {
  if (getNotice() === "rejected") {
    if (memory === "token") memoryToken = value;
    else memoryRefresh = value;
    return;
  }
  try {
    localStorage.setItem(key, value);
  } catch {
    if (memory === "token") memoryToken = value;
    else memoryRefresh = value;
  }
};

export const saveToken = (token) => {
  if (!token) return;
  remember(TOKEN_KEY, token, "token");
};

export const saveRefreshToken = (token) => {
  if (!token) return;
  remember(REFRESH_KEY, token, "refresh");
};

export const getToken = () => {
  if (memoryToken) return memoryToken;
  try {
    return localStorage.getItem(TOKEN_KEY) || "";
  } catch {
    return "";
  }
};

export const clearToken = () => {
  memoryToken = "";
  try {
    localStorage.removeItem(TOKEN_KEY);
  } catch {
    /* storage unavailable */
  }
};

export const getRefreshToken = () => {
  if (memoryRefresh) return memoryRefresh;
  try {
    return localStorage.getItem(REFRESH_KEY) || "";
  } catch {
    return "";
  }
};

export const clearRefreshToken = () => {
  memoryRefresh = "";
  try {
    localStorage.removeItem(REFRESH_KEY);
  } catch {
    /* storage unavailable */
  }
};
