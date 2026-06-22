import api from "./api";

export const signup = async (name, email, password) => {
  const response = await api.post("/api/auth/signup", { name, email, password });
  return response.data;
};

export const login = async (email, password) => {
  const response = await api.post("/api/auth/login", { email, password });
  localStorage.setItem("token", response.data.token);
  return response.data;
};

export const getUsers = async () => {
  const response = await api.get("/api/users");
  return response.data;
};
