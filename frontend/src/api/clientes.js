import axios from "axios";
import { baseURL } from "./auth";

export const getClientes = async (
  token,
  page = 1,
  pageSize = 10,
  sortField = "Nombre",
  sortDirection = "asc",
  search = ""
) => {
  const res = await axios.get(`${baseURL}Clientes`, {
    headers: { Authorization: `Bearer ${token}` },
    params: { pageNumber: page, pageSize, sortField, sortDirection, search }
  });
  return res.data;
};

export const getClienteById = async (token, id) => {
  const res = await axios.get(`${baseURL}Clientes/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data.data;
};

export const createCliente = async (token, data) => {
  const res = await axios.post(`${baseURL}Clientes`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

export const updateCliente = async (token, id, data) => {
  const res = await axios.put(`${baseURL}Clientes/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};
