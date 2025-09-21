import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

// Páginas de autenticación
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

// Páginas de operaciones
import OperacionesPage from "./pages/OperacionesPage";
import OperacionFormPage from "./pages/OperacionFormPage";
/*
// Páginas de tipos de crédito
import TiposCreditoPage from "./pages/TiposCreditoPage";
import TipoCreditoFormPage from "./pages/TipoCreditoFormPage";
*/
function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || null);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  return (
    <Router>
      <Routes>
        {/* Autenticación */}
        <Route path="/" element={token ? <Navigate to="/operaciones" /> : <LoginPage setToken={setToken} />} />
        <Route path="/register" element={token ? <Navigate to="/operaciones" /> : <RegisterPage />} />

        {/* Operaciones */}
        <Route
          path="/operaciones"
          element={token ? <OperacionesPage token={token} onLogout={handleLogout} /> : <Navigate to="/" />}
        />
        
        <Route
          path="/operaciones/new"
          element={token ? <OperacionFormPage token={token} /> : <Navigate to="/" />}
        />
        <Route
          path="/operaciones/edit/:id"
          element={token ? <OperacionFormPage token={token} /> : <Navigate to="/" />}
        />
       
        {/*  Tipos de crédito
        <Route
          path="/tipos-credito"
          element={token ? <TiposCreditoPage token={token} /> : <Navigate to="/" />}
        />
        <Route
          path="/tipos-credito/new"
          element={token ? <TipoCreditoFormPage token={token} /> : <Navigate to="/" />}
        />
        <Route
          path="/tipos-credito/edit/:codigo"
          element={token ? <TipoCreditoFormPage token={token} /> : <Navigate to="/" />}
        />

        {/* Ruta catch-all 
        <Route path="*" element={<Navigate to={token ? "/operaciones" : "/"} />} />*/}
      </Routes>
    </Router>
  );
}

export default App;
