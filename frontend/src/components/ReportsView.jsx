import React, { useState, useEffect } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import moment from 'moment';
import { getOperations } from '../api/operations'; // Adjust the path as needed
import { getTiposCredito } from '../api/tiposCredito'; // Adjust the path as needed

const ReportsView = ({ token }) => {
  const [operations, setOperations] = useState([]);
  const [creditTypes, setCreditTypes] = useState([]);
  const [filteredOperations, setFilteredOperations] = useState([]);
  const [filters, setFilters] = useState({
    startDate: moment().subtract(1, 'year').format('YYYY-MM-DD'),
    endDate: moment().format('YYYY-MM-DD'),
    selectedType: 'all',
  });
  const [loading, setLoading] = useState(true);

  // Fetch all operations and credit types from the API
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const operationsRes = await getOperations(token, 1, 1000, 'FechaRegistro', 'asc'); // Use a large page size to get all data
        const tiposCreditoRes = await getTiposCredito(token, 1, 100);

        if (operationsRes.success && tiposCreditoRes.success) {
          setOperations(operationsRes.data);
          setCreditTypes(tiposCreditoRes.data);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [token]);
  // Apply filters to operations data whenever operations or filters change
  useEffect(() => {
    const filtered = operations.filter(op => {
      const opDate = moment(op.fechaRegistro);
      const isWithinDateRange = opDate.isBetween(filters.startDate, filters.endDate, undefined, '[]');
      const isCorrectType = filters.selectedType === 'all' || op.tipoCredito === filters.selectedType;
      const isApproved = op.aprobado; // Ensure only approved operations are included
      return isWithinDateRange && isCorrectType && isApproved;
    });
    setFilteredOperations(filtered);
  }, [operations, filters]);

  // Handle filter changes from the date inputs and select box
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  if (loading) {
    return <div>Cargando datos...</div>;
  }

  // --- Chart 1: Donut chart de dos capas ---
  // Capa interna: total por tipo (sin filtrar aprobado)
  const totalPorTipo = operations.reduce((acc, op) => {
    acc[op.tipoCredito] = (acc[op.tipoCredito] || 0) + 1;
    return acc;
  }, {});

  // Capa externa: aprobados/desaprobados por tipo
  const estadoPorTipo = operations.reduce((acc, op) => {
    if (!acc[op.tipoCredito]) acc[op.tipoCredito] = { aprobados: 0, desaprobados: 0 };
    if (op.aprobado) acc[op.tipoCredito].aprobados += 1;
    else acc[op.tipoCredito].desaprobados += 1;
    return acc;
  }, {});

  // Paleta de colores por tipo de crédito
  const tipoColors = [
    '#1bc47d', // verde
    '#357ABD', // azul
    '#8e44ad', // morado
    '#f39c12', // naranja
    '#e67e22', // naranja oscuro
    '#16a085', // verde azulado
    '#d35400', // naranja fuerte
    '#2980b9', // azul fuerte
    '#c0392b', // rojo
    '#7f8c8d'  // gris
  ];

  // Asignar color por tipo
  const tipoColorMap = {};
  creditTypes.forEach((t, idx) => {
    tipoColorMap[t.codigo] = tipoColors[idx % tipoColors.length];
  });

  // Función para oscurecer/palidecer color
  function shadeColor(color, percent) {
    let R = parseInt(color.substring(1,3),16);
    let G = parseInt(color.substring(3,5),16);
    let B = parseInt(color.substring(5,7),16);
    R = Math.round(R * (1 + percent));
    G = Math.round(G * (1 + percent));
    B = Math.round(B * (1 + percent));
    R = Math.min(255, Math.max(0, R));
    G = Math.min(255, Math.max(0, G));
    B = Math.min(255, Math.max(0, B));
    return '#' + R.toString(16).padStart(2,'0') + G.toString(16).padStart(2,'0') + B.toString(16).padStart(2,'0');
  }

  // Datos para la capa interna
  const innerData = Object.keys(totalPorTipo).map(key => ({
    name: creditTypes.find(t => t.codigo === key)?.nombre || key,
    y: totalPorTipo[key],
    codigo: key,
    color: tipoColorMap[key] || '#7f8c8d'
  }));

  // Datos para la capa externa
  const outerData = [];
  Object.keys(estadoPorTipo).forEach(key => {
    const tipo = creditTypes.find(t => t.codigo === key)?.nombre || key;
    const baseColor = tipoColorMap[key] || '#7f8c8d';
    outerData.push({
      name: tipo + ' (Aprobados)',
      y: estadoPorTipo[key].aprobados,
      color: baseColor,
      parentCodigo: key
    });
    outerData.push({
      name: tipo + ' (Desaprobados)',
      y: estadoPorTipo[key].desaprobados,
      color: shadeColor(baseColor, -0.35), // más oscuro/pálido
      parentCodigo: key
    });
  });

  const chart1Options = {
    chart: { type: 'pie' },
    title: { text: 'Distribución de Créditos por Tipo y Estado' },
    series: [
      {
        name: 'Total por Tipo',
        data: innerData,
        size: '60%',
        innerSize: '0%', // Pie sólido
        dataLabels: {
          enabled: true,
          format: '{point.name}',
          style: { fontWeight: 'normal', fontSize: '0.82rem' },
          distance: -0.5,
          inside: true
        },
        showInLegend: true
      },
      {
        name: 'Aprobados/Desaprobados',
        data: outerData,
        size: '80%',
        innerSize: '60%',
        dataLabels: {
          enabled: true,
          format: '{point.name}: {point.y}',
          style: { fontWeight: 'normal', fontSize: '0.88rem' }
        },
        showInLegend: true
      }
    ],
    tooltip: {
      pointFormat: '<b>{point.name}</b>: {point.y} ({point.percentage:.1f}%)'
    },
    plotOptions: {
      pie: {
        allowPointSelect: true,
        cursor: 'pointer',
        borderWidth: 2,
        borderColor: '#fff',
        dataLabels: { enabled: true }
      }
    }
  };

  // --- Chart 2: Approved and Disapproved Operations Over Time (Line Chart) ---
  const opsByDateStatus = operations.reduce((acc, op) => {
    const opDate = moment(op.fechaRegistro);
    const isWithinDateRange = opDate.isBetween(filters.startDate, filters.endDate, undefined, '[]');
    const isCorrectType = filters.selectedType === 'all' || op.tipoCredito === filters.selectedType;
    if (!isWithinDateRange || !isCorrectType) return acc;
    const dateKey = opDate.format('YYYY-MM');
    if (!acc[dateKey]) acc[dateKey] = { aprobadas: 0, desaprobadas: 0 };
    if (op.aprobado) acc[dateKey].aprobadas += 1;
    else acc[dateKey].desaprobadas += 1;
    return acc;
  }, {});

  const allMonths = Object.keys(opsByDateStatus).sort();
  const chart2Options = {
    chart: { type: 'line' },
    title: { text: 'Operaciones Aprobadas y Desaprobadas por Mes' },
    xAxis: { categories: allMonths },
    yAxis: { title: { text: 'Número de Operaciones' } },
    series: [
      {
        name: 'Aprobadas',
        data: allMonths.map(key => opsByDateStatus[key].aprobadas),
        color: '#1bc47d',
      },
      {
        name: 'Desaprobadas',
        data: allMonths.map(key => opsByDateStatus[key].desaprobadas),
        color: '#e74c3c',
      }
    ],
    tooltip: { shared: true, crosshairs: true },
    legend: { itemStyle: { fontWeight: 'bold', fontSize: '1rem' } }
  };

  return (
    <div style={{ padding: '20px' }}>
      {/* Filters Section mejorada */}
      <div style={{
        marginBottom: '28px',
        display: 'flex',
        gap: '32px',
        alignItems: 'center',
        background: '#fff',
        boxShadow: '0 4px 18px rgba(0,0,0,0.10)',
        borderRadius: 14,
        padding: '18px 32px',
        fontFamily: 'Segoe UI, Arial, sans-serif',
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <label htmlFor="startDate" style={{ color: '#225a8c', fontWeight: 500, marginBottom: 2 }}>Fecha Inicio:</label>
          <input type="date" id="startDate" name="startDate" value={filters.startDate} onChange={handleFilterChange} style={{ padding: '7px 12px', borderRadius: 6, border: '1px solid #bbb', fontSize: '1rem', background: '#f4f6fa', color: '#225a8c' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <label htmlFor="endDate" style={{ color: '#225a8c', fontWeight: 500, marginBottom: 2 }}>Fecha Fin:</label>
          <input type="date" id="endDate" name="endDate" value={filters.endDate} onChange={handleFilterChange} style={{ padding: '7px 12px', borderRadius: 6, border: '1px solid #bbb', fontSize: '1rem', background: '#f4f6fa', color: '#225a8c' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <label htmlFor="selectedType" style={{ color: '#225a8c', fontWeight: 500, marginBottom: 2 }}>Tipo de Crédito:</label>
          <select id="selectedType" name="selectedType" value={filters.selectedType} onChange={handleFilterChange} style={{ padding: '7px 12px', borderRadius: 6, border: '1px solid #bbb', fontSize: '1rem', background: '#f4f6fa', color: '#225a8c' }}>
            <option value="all">Todos</option>
            {creditTypes.map(type => (
              <option key={type.codigo} value={type.codigo}>{type.nombre}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Charts Section reorganizada: donut arriba, líneas abajo */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <div style={{ width: '100%', background: '#fff', borderRadius: 14, boxShadow: '0 4px 18px rgba(0,0,0,0.10)', padding: '24px 16px', minHeight: 420 }}>
          <HighchartsReact highcharts={Highcharts} options={{ ...chart1Options, chart: { ...chart1Options.chart, width: null, height: 420 } }} />
        </div>
        <div style={{ width: '100%', background: '#fff', borderRadius: 14, boxShadow: '0 4px 18px rgba(0,0,0,0.10)', padding: '24px 16px', minHeight: 420 }}>
          <HighchartsReact highcharts={Highcharts} options={{ ...chart2Options, chart: { ...chart2Options.chart, width: null, height: 420 } }} />
        </div>
      </div>
    </div>
  );
};

export default ReportsView;