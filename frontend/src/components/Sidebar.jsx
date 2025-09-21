import { Link, useNavigate } from "react-router-dom";

export default function Sidebar({ onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate("/");
  };

  return (
    <div className="sidebar">
      <h2 className="menu-title">Menú</h2>
      <nav style={{ display: "flex", flexDirection: "column", gap: 10, width: "100%", alignItems: "center" }}>
        <Link to="/operaciones">Operaciones</Link>
        <Link to="/operaciones/new">Nueva Operación</Link>
        <Link to="/tipos-credito">Tipos de Crédito</Link>
        <Link to="/tipos-credito/new">Crear Tipo Crédito</Link>
        <Link to="/clientes">Clientes</Link>
        <Link to="/clientes/new">Crear Cliente</Link>
        <Link to="/reportes">Reportes</Link>
        <button onClick={handleLogout}>Logout</button>
      </nav>
    </div>
  );
}
