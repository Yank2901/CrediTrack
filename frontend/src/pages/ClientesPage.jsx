import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ClientesTable from "../components/ClientesTable";
import MainLayout from "../components/MainLayout";

export default function ClientesPage({ token, onLogout }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) navigate("/");
  }, [token, navigate]);

  if (!token) return null;

  return (
    <MainLayout onLogout={onLogout}>
      <h2>Clientes</h2>
      <ClientesTable token={token} />
    </MainLayout>
  );
}
