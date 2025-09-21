import { useState, useEffect } from "react";
import DataTable from "react-data-table-component";
import { useNavigate } from "react-router-dom";
import { getClientes } from "../api/clientes";

export default function ClientesTable({ token }) {
  const [clientes, setClientes] = useState([]);
  const [totalRows, setTotalRows] = useState(0);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [sortField, setSortField] = useState("Nombre");
  const [sortDirection, setSortDirection] = useState("asc");
  const [filterText, setFilterText] = useState("");
  const navigate = useNavigate();

  const fetchClientes = async () => {
    setLoading(true);
    try {
      const res = await getClientes(
        token,
        page,
        perPage,
        sortField,
        sortDirection,
        filterText
      );
      setClientes(res.data);
      setTotalRows(res.totalRecords);
    } catch (err) {
      alert("Error al obtener clientes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClientes();
  }, [page, perPage, sortField, sortDirection, filterText, token]);

  const handlePageChange = (newPage) => setPage(newPage);
  const handlePerRowsChange = (newPerPage) => {
    setPerPage(newPerPage);
    setPage(1);
  };
  const handleSort = (column, sortDir) => {
    setSortField(column.selectorKey || column.name);
    setSortDirection(sortDir);
  };

  const columns = [
    {
      name: "Nombre",
      selector: (row) => row.nombre,
      sortable: true,
      selectorKey: "Nombre",
    },
    {
      name: "Identificación",
      selector: (row) => row.identificacion,
      sortable: true,
      selectorKey: "Identificacion",
    },
    {
      name: "Correo",
      selector: (row) => row.correo,
      sortable: true,
      selectorKey: "Correo",
    },
    {
      name: "Teléfono",
      selector: (row) => row.telefono,
      sortable: true,
      selectorKey: "Telefono",
    },
    {
      name: "Acciones",
      cell: (row) => (
        <a
          href={`/clientes/edit/${row.id}`}
          style={{ color: "blue", textDecoration: "underline" }}
        >
          Editar
        </a>
      ),
    },
  ];

  return (
    <div>
      <input
        type="text"
        placeholder="Buscar..."
        value={filterText}
        onChange={(e) => {
          setFilterText(e.target.value);
          setPage(1);
        }}
        style={{ marginBottom: "10px" }}
      />
      <div className="data-table-wrapper">
        <DataTable
          columns={columns}
          data={clientes}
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
