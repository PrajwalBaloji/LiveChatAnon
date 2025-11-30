import api from "./axios";

// Get search status API
export const getSearchStatus = async () => {
  const response = await api.get("/search/status");
  return response.data;
};

// Start search API
export const startSearch = async () => {
  const response = await api.post("/search/start");
  return response.data;
};

// Stop search API
export const stopSearch = async () => {
  const response = await api.post("/search/stop");
  return response.data;
};
