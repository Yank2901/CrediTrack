import { useState, useEffect } from "react";
import DataTable from "react-data-table-component";
import { useNavigate } from "react-router-dom";
import { getTiposCredito } from "../api/tiposCredito";

export default function TiposCreditoTable({ token }) {
  const [tipos, setTipos] = useState([]);
  const [totalRows, setTotalRows] = useState(0);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [sortField, setSortField] = useState("Codigo");
  const [sortDirection, setSortDirection] = useState("asc");
  const [filterText, setFilterText] = useState("");
  const navigate = useNavigate();

  const fetchTipos = async () => {
    setLoading(true);
    try {
      const res = await getTiposCredito(token, page, perPage, sortField, sortDirection, filterText);
      setTipos(res.data);
      setTotalRows(res.totalRecords);
    } catch (err) {
      alert("Error fetching tipos de crédito");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTipos();
  }, [page, perPage, sortField, sortDirection, filterText, token]);

  const handlePageChange = newPage => setPage(newPage);
  const handlePerRowsChange = newPerPage => { setPerPage(newPerPage); setPage(1); };
  const handleSort = (column, sortDir) => { setSortField(column.selectorKey || column.name); setSortDirection(sortDir); };

  const columns = [
    { name: "Código", selector: row => row.codigo, sortable: true, selectorKey: "Codigo" },
    { name: "Nombre", selector: row => row.nombre, sortable: true, selectorKey: "Nombre" },
    {
      name: "Acciones",
      cell: row => (
        <a href={`/tipos-credito/edit/${row.codigo}`} style={{ color: 'blue', textDecoration: 'underline' }}>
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
            data={tipos}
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
