// Bearer token store. The login response carries the JWT; keeping a copy
// here lets every API call authenticate via the Authorization header even
// when the browser drops the cross-site session cookie (Safari ITP, Brave).
// The HttpOnly cookie remains as a second channel where accepted.
const TOKEN_KEY = "abrovia-token";

export const saveToken = (token) => {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
  } catch {
    /* storage unavailable */
  }
};

export const getToken = () => {
  try {
    return localStorage.getItem(TOKEN_KEY) || "";
  } catch {
    return "";
  }
};

export const clearToken = () => {
  try {
    localStorage.removeItem(TOKEN_KEY);
  } catch {
    /* storage unavailable */
  }
};
