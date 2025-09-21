import axios from "axios";

export const baseURL = "https://localhost:7167/api/";

export const login = async (username, password) => {
  const res = await axios.post(baseURL + "Auth/login", { username, password });
  return res.data.token;
};

export const register = async (username, password) => {
  await axios.post(baseURL + "Auth/register", { username, password });
};
