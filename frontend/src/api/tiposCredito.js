import axios from "axios";
import { baseURL } from "./auth";

// Obtener lista paginada
export const getTiposCredito = async (
  token,
  page = 1,
  pageSize = 10,
  sortField = "Codigo",
  sortDirection = "asc",
  search = ""
) => {
  const res = await axios.get(`${baseURL}TiposCredito`, {
    headers: { Authorization: `Bearer ${token}` },
    params: { pageNumber: page, pageSize, sortField, sortDirection, search }
  });
  return res.data;
};

// Obtener por código
export const getTipoCreditoByCodigo = async (token, codigo) => {
  const res = await axios.get(`${baseURL}TiposCredito/${codigo}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

// Crear tipo de crédito
export const createTipoCredito = async (token, data) => {
  const res = await axios.post(`${baseURL}TiposCredito`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

// Actualizar tipo de crédito
export const updateTipoCredito = async (token, codigo, data) => {
  const res = await axios.put(`${baseURL}TiposCredito/${codigo}`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};
