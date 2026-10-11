import api from "../../constants/api";
import { API } from "../../constants/apiEndpoints";
import { invalidateAuthCache } from "./checkAuth";

const AuthUser = async (eMail, fullName) => {
  const data = {
    fullname: fullName,
    email: eMail,
  };
  try {
    const res = await api.post(API.ACCOUNTS.AUTHENTICATE_USER, data, { timeout: 60000 });
    invalidateAuthCache();
    return {
      status: res.status,
      token: res.data?.token || "",
      refreshToken: res.data?.refresh_token || "",
    };
  } catch (err) {
    invalidateAuthCache();
    return { status: err.response?.status || 0, token: "", refreshToken: "" };
  }
};

export default AuthUser;
