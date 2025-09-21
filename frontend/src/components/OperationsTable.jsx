import { useState, useEffect } from "react";
import DataTable from "react-data-table-component";
import { getOperations } from "../api/operations";

export default function OperationsTable({ token }) {
  const [operations, setOperations] = useState([]);
  const [totalRows, setTotalRows] = useState(0);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [sortField, setSortField] = useState("FechaRegistro");
  const [sortDirection, setSortDirection] = useState("desc");
  const [filterText, setFilterText] = useState("");

  const fetchOperations = async () => {
    setLoading(true);
    try {
      const res = await getOperations(token, page, perPage, sortField, sortDirection, filterText);
      setOperations(res.data);
      setTotalRows(res.totalRecords);
    } catch (err) {
      alert("Error fetching operations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOperations();
  }, [page, perPage, sortField, sortDirection, filterText, token]);

  const handlePageChange = newPage => setPage(newPage);
  const handlePerRowsChange = newPerPage => { setPerPage(newPerPage); setPage(1); };
  const handleSort = (column, sortDir) => { setSortField(column.selectorKey || column.name); setSortDirection(sortDir); };

  const columns = [
    { name: "Nombre", selector: row => row.nombre, sortable: true, selectorKey: "Nombre" },
    { name: "Tipo Crédito", selector: row => row.tipoCredito, sortable: true, selectorKey: "TipoCredito" },
    { name: "Monto", selector: row => row.monto, sortable: true, selectorKey: "Monto" },
    { name: "Fecha Inicio", selector: row => new Date(row.fechaInicio).toLocaleDateString(), sortable: true, selectorKey: "FechaInicio" },
    { name: "Plazo (meses)", selector: row => row.plazoMeses, sortable: true, selectorKey: "PlazoMeses" },
    { name: "Aprobado", selector: row => row.aprobado ? "Sí" : "No", sortable: true, selectorKey: "Aprobado" },
    { name: "Fecha Fin", selector: row => row.fechaFin ? new Date(row.fechaFin).toLocaleDateString() : "", sortable: true, selectorKey: "FechaFin" },
    { name: "Fecha Registro", selector: row => new Date(row.fechaRegistro).toLocaleDateString(), sortable: true, selectorKey: "FechaRegistro" },
    {
      name: "Acciones",
      cell: row => (
        <a href={`/operaciones/edit/${row.id}`} style={{ color: 'blue', textDecoration: 'underline' }}>
          Editar
        </a>
      )
    }
  ];

  return (
    <div>
      <input
        type="text"
        placeholder="Buscar..."
        value={filterText}
        onChange={e => { setFilterText(e.target.value); setPage(1); }}
        style={{ marginBottom: "10px" }}
      />
      <div className="data-table-wrapper">
        <DataTable
          columns={columns}
          data={operations}
          progressPending={loading}
          pagination
          paginationServer
          paginationTotalRows={totalRows}
          onChangePage={handlePageChange}
          onChangeRowsPerPage={handlePerRowsChange}
          onSort={handleSort}
          sortServer
          highlightOnHover
          responsive
        />
      </div>
    </div>
  );
}
