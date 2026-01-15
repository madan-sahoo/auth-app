import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8081/auth",
  headers: {
    "Content-Type": "application/json",
    "Accept": "application/json"
  }
});

export const register = (data) => api.post("/register", data);
export const login = (data) => api.post("/login", data)