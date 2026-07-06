// src/services/api/pageContent.js
import axios from "./axiosInstance";

export const fetchPageContents = async (page = 1, limit = 20) => {
  const response = await axios.get(`/page-content/get-all.php?page=${page}&limit=${limit}`);
  return response.data;
};
