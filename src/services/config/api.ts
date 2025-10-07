// src/services/api.ts
import axios from "axios";

const api = axios.create({
    baseURL: "https://fakestoreapi.com",
    timeout: 10000,
});

// ✅ Request Interceptor
api.interceptors.request.use(
    (config) => {
        console.log("Request:", config.method?.toUpperCase(), config.url);
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// ✅ Response Interceptor
api.interceptors.response.use(
    (response) => {
        console.log("Response:", response.status, response.config.url);
        return response;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;
