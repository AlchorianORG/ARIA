// lib/axios.ts
import axios from "axios";

const api = axios.create({
  withCredentials: true, // CRITICAL
});

export default api;
