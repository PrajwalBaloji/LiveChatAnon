import api from "./axios";

// Login API
export const login = async (username, password) => {
  const response = await api.post("/auth/login", {
    username,
    password,
  });
  return response.data.data;
};

// Signup API
export const signup = async (email, password) => {
  const response = await api.post("/auth/signup", {
    username: email,
    password,
  });
  return response.data.data;
};

// Logout API (if needed)
export const logout = async () => {
  const response = await api.post("/auth/logout");
  return response.data;
};
