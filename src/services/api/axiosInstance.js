import axios from "axios";

const instance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "https://crconidigital.com/backend/api",
  timeout: 10000,
});

export default instance;
