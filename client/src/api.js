import axios from "axios";

export const api = axios.create({
  baseURL: "/", // ✅ relative path for deployment
});
