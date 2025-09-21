import { Link, useNavigate } from "react-router-dom";

export default function Sidebar({ onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate("/");
  };

  return (
    <div style={{
      width: 200,
      minHeight: "100vh",
      backgroundColor: "#f4f4f4",
      padding: 20,
      boxSizing: "border-box"
    }}>
      <h3>Menu</h3>
      <nav style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <Link to="/operaciones">Operaciones</Link>
        <Link to="/operaciones/new">Nueva Operación</Link>
        <Link to="/tipos-credito">Tipos de Crédito</Link>
        <Link to="/tipos-credito/new">Crear Tipo Crédito</Link>
        <button onClick={handleLogout} style={{ marginTop: 20 }}>Logout</button>
      </nav>
    </div>
  );
}
