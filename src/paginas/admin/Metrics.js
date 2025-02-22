import React, { useEffect, useState } from 'react';
import axios from 'axios';
import config from '../../config';
function Metrics() {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const response = await axios.get(`${config.backendUrl}/metrics/`);
        setMetrics(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error al obtener métricas:', error);
        setLoading(false);
      }
    };

    fetchMetrics();
  }, []);

  if (loading) {
    return <p>Cargando métricas...</p>;
  }

  if (!metrics) {
    return <p>No se pudieron cargar las métricas.</p>;
  }

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Métricas de la Tienda</h2>

      {/* Resumen de métricas */}
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card text-center">
            <div className="card-body">
              <h5 className="card-title">Total de Ventas</h5>
              <p className="card-text display-4">{metrics.totalVentas}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-center">
            <div className="card-body">
              <h5 className="card-title">Ingresos Totales</h5>
              <p className="card-text display-4">${metrics.ingresosTotales.toFixed(2)}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-center">
            <div className="card-body">
              <h5 className="card-title">Productos en Stock</h5>
              <p className="card-text display-4">{metrics.totalProductosEnStock}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabla de productos más vendidos */}
      <h4 className="text-center mb-3">Productos Más Vendidos</h4>
      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>Producto</th>
            <th>Ventas</th>
            <th>Ingresos Generados</th>
          </tr>
        </thead>
        <tbody>
          {metrics.productosMasVendidos.map((producto) => (
            <tr key={producto.id}>
              <td>{producto.nombre}</td>
              <td>{producto.ventas}</td>
              <td>${producto.ingresosGenerados.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Metrics;
