import axios from "axios";

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api";

const httpClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Accept: "application/json",
  },
});

httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const payload = error.response?.data;
    const message = payload?.message || error.message || "Something went wrong.";

    return Promise.reject({
      message,
      status: error.response?.status,
      details: payload?.details,
      originalError: error,
    });
  }
);

export default httpClient;
