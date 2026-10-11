import { getConsent } from "./consent";

// Bearer token store. The login response carries the JWT; keeping a copy
// here lets every API call authenticate via the Authorization header even
// when the browser drops the cross-site session cookie (Safari ITP, Brave).
// The HttpOnly cookie remains as a second channel where accepted.
//
// When the user rejects cookies, nothing is persisted: the token lives only
// in memory, so the session ends with the tab.
const TOKEN_KEY = "abrovia-token";
let memoryToken = "";

export const saveToken = (token) => {
  if (!token) return;
  if (getConsent() === "rejected") {
    memoryToken = token;
    return;
  }
  try {
    localStorage.setItem(TOKEN_KEY, token);
  } catch {
    memoryToken = token;
  }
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
