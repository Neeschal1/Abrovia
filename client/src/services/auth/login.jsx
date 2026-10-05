import api from "../../constants/api";
import { API } from "../../constants/apiEndpoints";

const Login = async (eMail, fullName) => {
  const data = {
    fullname: fullName,
    email: eMail,
  };
  try {
    const res = await api.post(API.ACCOUNTS.LOGIN, data);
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

export default Login;
