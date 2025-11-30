import api from "./axios";

// Delete account API
export const deleteAccount = async () => {
  const response = await api.delete("/user");
  return response.data;
};

// Update nickname API
export const updateNickname = async (nickname) => {
  const response = await api.put("/user", { nickname });
  return response.data.data;
};
