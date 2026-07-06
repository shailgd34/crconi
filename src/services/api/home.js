// src/services/api/home.js
import axios from "./axiosInstance";

export const fetchHeroData = async () => {
  const response = await axios.get("/hero");
  return response.data;
};
