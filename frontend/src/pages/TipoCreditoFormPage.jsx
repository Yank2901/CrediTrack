import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createTipoCredito, updateTipoCredito, getTipoCreditoByCodigo } from "../api/tiposCredito";
import MainLayout from "../components/MainLayout";

export default function TipoCreditoFormPage({ token, onLogout }) {
  const { codigo } = useParams(); // si existe, es edición
  const navigate = useNavigate();

  const [tipo, setTipo] = useState({
    codigo: "",
    nombre: "",
    descripcion: ""
  });
  const [loading, setLoading] = useState(false);

  // Si es edición, cargar datos
  useEffect(() => {
    if (codigo) {
      setLoading(true);
      getTipoCreditoByCodigo(token, codigo)
        .then(res => setTipo(res.data || res))
        .catch(() => alert("Error cargando el tipo de crédito"))
        .finally(() => setLoading(false));
    }
  }, [codigo, token]);

  const handleChange = e => {
    const { name, value } = e.target;
    setTipo(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();

    try {
      if (codigo) {
        await updateTipoCredito(token, codigo, tipo);
        alert("Tipo de crédito actualizado");
      } else {
        await createTipoCredito(token, tipo);
        alert("Tipo de crédito creado");
      }
      navigate("/tipos-credito");
    } catch (err) {
      alert("Error al guardar el tipo de crédito: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <MainLayout onLogout={onLogout}>
      <h2>{codigo ? "Editar Tipo de Crédito" : "Nuevo Tipo de Crédito"}</h2>
      {loading ? (
        <p>Cargando...</p>
      ) : (
        <form className="form-wrapper" onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 400 }}>
          <input
            name="codigo"
            placeholder="Código"
            value={tipo.codigo}
            onChange={handleChange}
            required
            disabled={!!codigo} // no permitir cambiar el código en edición
          />
          <input
            name="nombre"
            placeholder="Nombre"
            value={tipo.nombre}
            onChange={handleChange}
            required
          />
          <button type="submit">{codigo ? "Actualizar" : "Crear"}</button>
        </form>
      )}
    </MainLayout>
  );
}
