import api from "../../constants/api";
import { API } from "../../constants/apiEndpoints";

const checkAuth = async () => {
  try {
    const response = await api.get(API.ACCOUNTS.ME);

    if (response.status === 200) {
      return {
        authenticated: true,
        user: response.data,
      };
    }

    return {
      authenticated: false,
      user: null,
    };
  } catch (error) {
    if (error.response?.status === 401 || error.response?.status === 404) {
      return {
        authenticated: false,
        user: null,
      };
    }

    console.error("Authentication check failed:", error);

    return {
      authenticated: false,
      user: null,
    };
  }
};

export default checkAuth;
