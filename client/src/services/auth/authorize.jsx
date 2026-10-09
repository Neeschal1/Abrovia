import api from "../../constants/api";
import { API } from "../../constants/apiEndpoints";

const AuthUser = async (eMail, fullName) => {
  const data = {
    fullname: fullName,
    email: eMail,
  };
  try {
    const res = await api.post(API.ACCOUNTS.SIGNUP, data);
    console.log(
      "Response from server: ",
      res.data,
      "\nStatus code: ",
      res.status,
    );
    return res.status;
  } catch (err) {
    console.log("Error: ", err);
  }
};

export default AuthUser;
