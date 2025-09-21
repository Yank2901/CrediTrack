import axios from "axios";
import { baseURL } from "./auth";

export const getTiposCredito = async (token, search = "", sortField = "Codigo", sortDirection = "asc") => {
  const res = await axios.get(`${baseURL}TiposCredito`, {
    headers: { Authorization: `Bearer ${token}` },
    params: { search, sortField, sortDirection }
  });
  return res.data;
};
