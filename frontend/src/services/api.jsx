import axios from "axios";

const baseURL = "https://localhost:7167/api/";

export const login = async (username, password) => {
  const res = await axios.post(baseURL + "Auth/login", { username, password });
  return res.data.token;
};

export const register = async (username, password) => {
  await axios.post(baseURL + "Auth/register", { username, password });
};

export const getOperations = async (token, page = 1, pageSize = 10, sortField = "fechaRegistro", sortDirection = "desc", search = "") => {
  const res = await axios.get(`${baseURL}Operaciones`, {
    headers: { Authorization: `Bearer ${token}` },
    params: { pageNumber: page, pageSize, sortField, sortDirection, search }
  });
  return res.data;
};
