import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Footer from '../../Componentes/Footer'; // Importamos el footer
import config from '../../config';
function MisPedidos() {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPedidos = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${config.backendUrl}/pedidos/mis-pedidos`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPedidos(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error al obtener pedidos:', error);
        setLoading(false);
      }
    };

    fetchPedidos();
  }, []);

  if (loading) {
    return (
      <div className="d-flex flex-column min-vh-100">
        <div className="flex-grow-1 d-flex justify-content-center align-items-center">
          <p>Cargando pedidos...</p>
        </div>
        <Footer /> {/* Footer agregado */}
      </div>
    );
  }

  if (pedidos.length === 0) {
    return (
      <div className="d-flex flex-column min-vh-100">
        <div className="flex-grow-1 d-flex justify-content-center align-items-center">
          <div className="text-center p-5" style={{ maxWidth: '500px' }}>
            <i className="fas fa-shopping-bag fa-5x mb-4" style={{ color: '#cbd5e0' }}></i>
            <h4 className="mb-3" style={{ color: '#4a4a4a', fontWeight: '700' }}>No has realizado ningún pedido</h4>
            <p className="text-muted mb-4">Comienza a explorar nuestros productos y realiza tu primera compra</p>
            <a 
              href="/productos" 
              className="btn shadow-sm" 
              style={{ background: 'linear-gradient(135deg, #d4a5a5 0%, #c9a1a1 100%)', color: 'white', border: 'none', borderRadius: '25px', padding: '12px 30px', fontWeight: '600' }}
            >
              <i className="fas fa-shopping-bag me-2"></i>Explorar Productos
            </a>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <div className="container mt-5 flex-grow-1">
        <div className="mb-5">
          <h2 className="text-center mb-2" style={{ fontWeight: '700', color: '#4a4a4a' }}>
            <i className="fas fa-receipt me-2" style={{ color: '#d4a5a5' }}></i>
            Mis Pedidos
          </h2>
          <p className="text-center text-muted">Historial completo de tus compras</p>
        </div>

        {pedidos.map((pedido) => (
          <div key={pedido.id} className="card shadow-sm mb-4" style={{ borderRadius: '15px', border: 'none', overflow: 'hidden' }}>
            <div className="card-header" style={{ background: 'linear-gradient(135deg, #e8c5a4 0%, #d4af88 100%)', padding: '20px' }}>
              <div className="row align-items-center">
                <div className="col-md-8">
                  <h5 className="mb-0 text-white">
                    <i className="fas fa-box me-2"></i>
                    Pedido #{pedido.id}
                  </h5>
                </div>
                <div className="col-md-4 text-md-end mt-2 mt-md-0">
                  <span className={`badge ${pedido.estado === 'Entregado' ? 'bg-success' : pedido.estado === 'Pendiente' ? 'bg-warning' : 'bg-info'}`} style={{ padding: '10px 20px', fontSize: '1rem', borderRadius: '20px' }}>
                    {pedido.estado}
                  </span>
                </div>
              </div>
            </div>
            <div className="card-body" style={{ padding: '25px' }}>
              <div className="mb-4">
                <span className="text-muted" style={{ fontSize: '0.9rem' }}>
                  <i className="fas fa-calendar-alt me-2" style={{ color: '#667eea' }}></i>
                  Fecha: {new Date(pedido.createdAt).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
              </div>
              
              <h6 className="mb-3" style={{ fontWeight: '700', color: '#2c3e50' }}>
                <i className="fas fa-shopping-bag me-2" style={{ color: '#667eea' }}></i>
                Productos:
              </h6>
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead style={{ background: '#f8f9fa' }}>
                    <tr>
                      <th style={{ padding: '12px', fontWeight: '600', color: '#2c3e50' }}>Producto</th>
                      <th style={{ padding: '12px', fontWeight: '600', color: '#2c3e50' }}>Cantidad</th>
                      <th style={{ padding: '12px', fontWeight: '600', color: '#2c3e50' }}>Precio</th>
                      <th style={{ padding: '12px', fontWeight: '600', color: '#2c3e50' }}>Subtotal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pedido.productos.map((producto, index) => (
                      <tr key={index}>
                        <td style={{ padding: '15px', verticalAlign: 'middle' }}>{producto.nombre}</td>
                        <td style={{ padding: '15px', verticalAlign: 'middle' }}>
                          <span className="badge bg-light text-dark" style={{ padding: '8px 15px', fontSize: '0.9rem' }}>
                            x{producto.cantidad}
                          </span>
                        </td>
                        <td style={{ padding: '15px', verticalAlign: 'middle', fontWeight: '600', color: '#667eea' }}>
                          ${producto.precio.toFixed(2)}
                        </td>
                        <td style={{ padding: '15px', verticalAlign: 'middle', fontWeight: '700', color: '#48bb78' }}>
                          ${(producto.precio * producto.cantidad).toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="text-end mt-4 p-3" style={{ background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', borderRadius: '10px' }}>
                <span className="text-muted me-3" style={{ fontSize: '1.1rem' }}>Total del Pedido:</span>
                <span style={{ fontSize: '2rem', fontWeight: '800', color: '#48bb78' }}>
                  $
                  {pedido.productos
                    .reduce((total, producto) => total + producto.precio * producto.cantidad, 0)
                    .toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Footer /> {/* Footer agregado */}
    </div>
  );
}

export default MisPedidos;
