import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import OperationsTable from "../components/OperationsTable";

export default function OperationsPage({ token, onLogout }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
  }, [token, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    onLogout();
    navigate("/login");
  };

  if (!token) return null; // evita renderizar si no hay token

  return (
    <div style={{ padding: 20 }}>
      <h2>Operaciones</h2>
      <button onClick={handleLogout} style={{ marginBottom: "20px" }}>Logout</button>
      <OperationsTable token={token} />
    </div>
  );
}
