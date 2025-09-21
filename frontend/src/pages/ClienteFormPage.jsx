import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getClienteById, createCliente, updateCliente } from "../api/clientes";
import MainLayout from "../components/MainLayout";

export default function ClienteFormPage({ token, onLogout }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [cliente, setCliente] = useState({
    nombre: "",
    identificacion: "",
    correo: "",
    telefono: ""
  });
  const [loading, setLoading] = useState(false);

  // Cargar datos si es edición
  useEffect(() => {
    if (id) {
      setLoading(true);
      getClienteById(token, id)
        .then(res => setCliente(res))
        .catch(() => alert("Error cargando el cliente"))
        .finally(() => setLoading(false));
    }
  }, [id, token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCliente(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        await updateCliente(token, id, { ...cliente, id: Number(id) });
        alert("Cliente actualizado");
      } else {
        await createCliente(token, cliente);
        alert("Cliente creado");
      }
      navigate("/clientes");
    } catch (err) {
      alert("Error al guardar el cliente: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <MainLayout onLogout={onLogout}>
      <h2>{id ? "Editar Cliente" : "Nuevo Cliente"}</h2>
      {loading ? <p>Cargando...</p> : (
        <form className="form-wrapper" onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 400 }}>
          <input name="nombre" placeholder="Nombre" value={cliente.nombre} onChange={handleChange} required />
          <input name="identificacion" placeholder="Cédula" value={cliente.identificacion} onChange={handleChange} required />
          <input name="correo" placeholder="Correo" type="email" value={cliente.correo} onChange={handleChange} />
          <input name="telefono" placeholder="Teléfono" value={cliente.telefono} onChange={handleChange} />
          <button type="submit">{id ? "Actualizar" : "Crear"}</button>
        </form>
      )}
    </MainLayout>
  );
}
