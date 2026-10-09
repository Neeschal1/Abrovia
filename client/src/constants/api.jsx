import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000/",
  // baseURL: import.meta.env.VITE_DEVELOPMENT_SERVER_API_URL,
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

