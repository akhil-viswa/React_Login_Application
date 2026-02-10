import api from "./api";

// Get all users
export const getUsers = () => {
  return api.get("/users");
};

// Get user by ID
export const getUserById = (id) => {
  return api.get(`/users/${id}`);
};

// Login
export const login = (email, password) => {
  return api.post("/auth/login", { email, password });
};

// Register
export const register = (name, email, password) => {
  return api.post("/auth/register", { name, email, password });
};
