import api from "./axios";

// Get all DMs API
export const getDMs = async () => {
  const response = await api.get("/dms");
  return response.data.data;
};

// Get messages for a DM
export const getMessages = async (dmId) => {
  const response = await api.get(`dms/${dmId}/messages`);
  return response.data.data;
};

// Get user details by user ID
export const getUserById = async (userId) => {
  const response = await api.get(`/profile/${userId}`);
  return response.data.data;
};

// Delete messages in a DM
export const deleteMessages = async (dmId) => {
  const response = await api.delete(`/dms/${dmId}/messages`);
  return response.data;
};

// Delete a DM
export const deleteDM = async (dmId) => {
  const response = await api.delete(`/dms/${dmId}`);
  return response.data;
};
