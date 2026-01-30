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
    <div className="container mt-5">
      <div className="mb-5">
        <h2 className="text-center mb-2" style={{ fontWeight: '700', color: '#4a4a4a' }}>
          <i className="fas fa-chart-line me-2" style={{ color: '#d4af88' }}></i>
          Métricas de la Tienda
        </h2>
        <p className="text-center text-muted">Análisis y estadísticas de rendimiento</p>
      </div>

      {/* Resumen de métricas */}
      <div className="row mb-5 g-4">
        <div className="col-md-4">
          <div className="card shadow-sm h-100" style={{ borderRadius: '15px', border: 'none', background: 'linear-gradient(135deg, #d4a5a5 0%, #c9a1a1 100%)' }}>
            <div className="card-body text-center text-white p-4">
              <i className="fas fa-shopping-bag fa-3x mb-3" style={{ opacity: 0.8 }}></i>
              <h5 className="card-title mb-3">Total de Ventas</h5>
              <p className="display-4 mb-0" style={{ fontWeight: '700' }}>{metrics.totalVentas}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm h-100" style={{ borderRadius: '15px', border: 'none', background: 'linear-gradient(135deg, #a8c5a1 0%, #95b89c 100%)' }}>
            <div className="card-body text-center text-white p-4">
              <i className="fas fa-dollar-sign fa-3x mb-3" style={{ opacity: 0.8 }}></i>
              <h5 className="card-title mb-3">Ingresos Totales</h5>
              <p className="display-4 mb-0" style={{ fontWeight: '700' }}>${metrics.ingresosTotales.toFixed(2)}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm h-100" style={{ borderRadius: '15px', border: 'none', background: 'linear-gradient(135deg, #e8c5a4 0%, #d4af88 100%)' }}>
            <div className="card-body text-center text-white p-4">
              <i className="fas fa-boxes fa-3x mb-3" style={{ opacity: 0.8 }}></i>
              <h5 className="card-title mb-3">Productos en Stock</h5>
              <p className="display-4 mb-0" style={{ fontWeight: '700' }}>{metrics.totalProductosEnStock}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabla de productos más vendidos */}
      <div className="card shadow-sm" style={{ borderRadius: '15px', border: 'none' }}>
        <div className="card-header" style={{ background: 'linear-gradient(135deg, #faf9f6 0%, #f5e6e8 100%)', borderRadius: '15px 15px 0 0', padding: '20px' }}>
          <h4 className="mb-0" style={{ color: '#4a4a4a', fontWeight: '700' }}>
            <i className="fas fa-trophy me-2" style={{ color: '#d4af88' }}></i>
            Productos Más Vendidos
          </h4>
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead style={{ background: '#f8f9fa' }}>
                <tr>
                  <th style={{ padding: '15px', fontWeight: '600', color: '#2c3e50' }}>Producto</th>
                  <th style={{ padding: '15px', fontWeight: '600', color: '#2c3e50' }}>Ventas</th>
                  <th style={{ padding: '15px', fontWeight: '600', color: '#2c3e50' }}>Ingresos Generados</th>
                </tr>
              </thead>
              <tbody>
                {metrics.productosMasVendidos.map((producto) => (
                  <tr key={producto.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                    <td style={{ padding: '15px', verticalAlign: 'middle' }}>
                      <i className="fas fa-box me-2" style={{ color: '#667eea' }}></i>
                      {producto.nombre}
                    </td>
                    <td style={{ padding: '15px', verticalAlign: 'middle' }}>
                      <span className="badge" style={{ background: '#e6f3ff', color: '#667eea', padding: '8px 15px', borderRadius: '20px', fontWeight: '600' }}>
                        {producto.ventas} unidades
                      </span>
                    </td>
                    <td style={{ padding: '15px', verticalAlign: 'middle', fontWeight: '700', color: '#48bb78' }}>
                      ${producto.ingresosGenerados.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Metrics;
