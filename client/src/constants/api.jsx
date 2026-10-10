import axios from "axios";

const baseURL = import.meta.env.DEV
  ? import.meta.env.VITE_DEVELOPMENT_SERVER_API_URL || "http://localhost:8000/"
  : import.meta.env.VITE_PRODUCTION_SERVER_API_URL || "http://localhost:8000/";

const api = axios.create({
  baseURL,
  timeout: 30000,
  withCredentials: true,
});

api.interceptors.response.use((response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      console.error("API Error:", error.response.status, error.response.data,);

      if (error.response.status === 401) {
        console.log("Authentication required.");
      }
    } else {
      console.error("Network Error:", error.message);
    }

    return Promise.reject(error);
  },
);

export default api;

