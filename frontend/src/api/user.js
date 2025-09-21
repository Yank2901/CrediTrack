import axios from "axios";
import { baseURL } from "./auth";

export const getUsers = async (token) => {
  const res = await axios.get(`${baseURL}Users`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

export const getUserById = async (token, id) => {
  const res = await axios.get(`${baseURL}Users/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};
