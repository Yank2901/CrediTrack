import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import TiposCreditoTable from "../components/TiposCreditoTable";
import MainLayout from "../components/MainLayout";

export default function TiposCreditoPage({ token, onLogout }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) navigate("/");
  }, [token, navigate]);

  if (!token) return null;

  return (
    <MainLayout onLogout={onLogout}>
      <h2>Tipos de Crédito</h2>
      <TiposCreditoTable token={token} />
    </MainLayout>
  );
}
