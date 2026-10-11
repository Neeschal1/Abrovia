import { signOut } from "firebase/auth";
import { auth } from "../../utils/firebase";
import api from "../../constants/api";
import { API } from "../../constants/apiEndpoints";
import { invalidateAuthCache } from "./checkAuth";
import { clearToken, clearRefreshToken } from "../../utils/authToken";

// Clears the server HttpOnly cookie session, the Firebase session,
// the stored bearer token, and the local profile cache.
const Logout = async () => {
  try {
    await api.post(API.ACCOUNTS.LOGOUT, {}, { timeout: 60000 });
  } catch {
    /* session may already be expired */
  }
  try {
    await signOut(auth);
  } catch {
    /* no firebase session */
  }
  try {
    localStorage.removeItem("userData");
  } catch {
    /* storage unavailable */
  }
  clearToken();
  clearRefreshToken();
  invalidateAuthCache();
  return true;
};

export default Logout;
