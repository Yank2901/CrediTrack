import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import OperationsTable from "../components/OperationsTable";
import MainLayout from "../components/MainLayout";

export default function OperacionesPage({ token, onLogout }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) navigate("/");
  }, [token, navigate]);

  if (!token) return null;

  return (
    <MainLayout onLogout={onLogout}>
      <h2>Operaciones</h2>
      <OperationsTable token={token} />
    </MainLayout>
  );
}
