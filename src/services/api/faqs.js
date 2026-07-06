// src/services/api/faqs.js
import axios from "./axiosInstance";

export const fetchFaqs = async (pageNumber = 1, limit = 100) => {
  const response = await axios.get("/faqs/list.php", {
    params: { pageNumber, limit },
  });
  return response.data;
};
