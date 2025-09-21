import axios from "axios";
import { baseURL } from "./auth";

export const getOperations = async (
  token,
  page = 1,
  pageSize = 10,
  sortField = "fechaRegistro",
  sortDirection = "desc",
  search = ""
) => {
  const res = await axios.get(`${baseURL}Operaciones`, {
    headers: { Authorization: `Bearer ${token}` },
    params: { pageNumber: page, pageSize, sortField, sortDirection, search }
  });
  return res.data;
};

export const getOperationById = async (token, id) => {
  const res = await axios.get(`${baseURL}Operaciones/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });

  // La API devuelve un objeto ApiResponse, así que devolvemos res.data.Data
  return res.data.data;
};

export const createOperation = async (token, data) => {
  const res = await axios.post(`${baseURL}Operaciones`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

export const updateOperation = async (token, id, data) => {
  const res = await axios.put(`${baseURL}Operaciones/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

export const deleteOperation = async (token, id) => {
  const res = await axios.delete(`${baseURL}Operaciones/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};
