import api from "../../constants/api";
import { API } from "../../constants/apiEndpoints";
import { invalidateAuthCache } from "./checkAuth";

const AuthUser = async (eMail, fullName) => {
  const data = {
    fullname: fullName,
    email: eMail,
  };
  try {
    const res = await api.post(API.ACCOUNTS.AUTHENTICATE_USER, data);
    invalidateAuthCache();
    return res.status;
  } catch (err) {
    invalidateAuthCache();
    return err.response?.status || 0;
  }
};

export default AuthUser;
