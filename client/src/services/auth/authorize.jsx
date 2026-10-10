import api from "../../constants/api";
import { API } from "../../constants/apiEndpoints";

const AuthUser = async (eMail, fullName) => {
  const data = {
    fullname: fullName,
    email: eMail,
  };
  try {
    const res = await api.post(API.ACCOUNTS.AUTHENTICATE_USER, data);
    return res.status;
  } catch (err) {
    return err.response?.status || 0;
  }
};

export default AuthUser;
