import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../components/MainLayout";
import ReportsView from "../components/ReportsView";

export default function ReportsPage({ token, onLogout }) {
  const navigate = useNavigate();

  // Redirects to login page if there's no token
  useEffect(() => {
    if (!token) navigate("/");
  }, [token, navigate]);

  if (!token) return null;

  return (
    <MainLayout onLogout={onLogout}>
      <h2>Reportes Financieros 📊</h2>
      <ReportsView token={token} />
    </MainLayout>
  );
}