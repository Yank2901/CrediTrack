import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getOperationById,
  createOperation,
  updateOperation,
} from "../api/operations";
import { getTiposCredito } from "../api/tiposCredito";
import MainLayout from "../components/MainLayout";

export default function OperacionFormPage({ token, onLogout }) {
  const { id } = useParams(); // si existe, es edición
  const navigate = useNavigate();

  const [operation, setOperation] = useState({
    nombre: "",
    identificacion: "",
    tipoCredito: "",
    monto: "",
    fechaInicio: "",
    plazoMeses: "",
    aprobado: true,
  });

  const [tiposCredito, setTiposCredito] = useState([]);
  const [loading, setLoading] = useState(false);

  // Cargar tipos de crédito
  useEffect(() => {
    getTiposCredito(token).then((res) => setTiposCredito(res.data));
  }, [token]);

  // Si es edición, cargar datos
  useEffect(() => {
    if (id) {
      setLoading(true);
      getOperationById(token, id)
        .then((res) => {
          // Formatear fecha para input type=date
          const fechaInicio = res.fechaInicio
            ? res.fechaInicio.split("T")[0]
            : "";
          setOperation({ ...res, fechaInicio });
        })
        .catch(() => alert("Error cargando la operación"))
        .finally(() => setLoading(false));
    }
  }, [id, token]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setOperation((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Convertir a tipos correctos
    const payload = {
      ...operation,
      monto: Number(operation.monto),
      plazoMeses: Number(operation.plazoMeses),
      aprobado: Boolean(operation.aprobado),
      ...(id ? { OperacionId: Number(id) } : {}),
    };

    try {
      if (id) {
        await updateOperation(token, id, payload);
        alert("Operación actualizada");
      } else {
        await createOperation(token, payload);
        alert("Operación creada");
      }
      navigate("/operaciones");
    } catch (err) {
      alert(
        "Error al guardar la operación: " +
          (err.response?.data?.message || err.message)
      );
    }
  };

  return (
    <MainLayout onLogout={onLogout}>
      <h2>{id ? "Editar Operación" : "Nueva Operación"}</h2>
      {loading ? (
        <p>Cargando...</p>
      ) : (
        <form
          className="form-wrapper"
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            maxWidth: 400,
          }}
        >
          <input
            name="nombre"
            placeholder="Nombre"
            value={operation.nombre}
            onChange={handleChange}
            required
          />
          <input
            name="identificacion"
            placeholder="Cédula"
            value={operation.identificacion}
            onChange={handleChange}
            required
          />
          <select
            name="tipoCredito"
            value={operation.tipoCredito}
            onChange={handleChange}
            required
          >
            <option value="">Seleccione Tipo de Crédito</option>
            {tiposCredito.map((tc) => (
              <option key={tc.codigo} value={tc.codigo}>
                {tc.nombre}
              </option>
            ))}
          </select>
          <input
            name="monto"
            type="number"
            placeholder="Monto"
            value={operation.monto}
            onChange={handleChange}
            required
          />
          <input
            name="fechaInicio"
            type="date"
            value={operation.fechaInicio}
            onChange={handleChange}
            required
          />
          <input
            name="plazoMeses"
            type="number"
            placeholder="Plazo (meses)"
            value={operation.plazoMeses}
            onChange={handleChange}
            required
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18 }}>
            <input
              id="aprobado"
              name="aprobado"
              type="checkbox"
              checked={operation.aprobado}
              onChange={handleChange}
              //quiero que el margen derecho sea 8 para que este al lado el label quiero que sea obligatorio
                style={{ width: 18, height: 18, margin: 0 }}
            />
            <label htmlFor="aprobado" style={{ margin: 0, fontWeight: 500, color: '#225a8c', fontSize: '1.08rem' }}>
              Aprobado
            </label>
          </div>
          <button type="submit">{id ? "Actualizar" : "Crear"}</button>
        </form>
      )}
    </MainLayout>
  );
}
