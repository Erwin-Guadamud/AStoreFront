import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import config from '../../config';
function GestionPedidos() {
  const [pedidos, setPedidos] = useState([]);

  useEffect(() => {
    const fetchPedidos = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${config.backendUrl}/pedidos`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPedidos(response.data);
      } catch (error) {
        console.error('Error al obtener pedidos:', error);
        toast.error('Hubo un problema al cargar los pedidos.');
      }
    };

    fetchPedidos();
  }, []);

  const actualizarEstado = async (id, estado) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(
        `${config.backendUrl}/pedidos/${id}`,
        { estado },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success('Estado actualizado con éxito');
      setPedidos(pedidos.map((pedido) => (pedido.id === id ? { ...pedido, estado } : pedido)));
    } catch (error) {
      console.error('Error al actualizar estado:', error);
    }
  };

  const eliminarPedido = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${config.backendUrl}/pedidos/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success('Pedido eliminado con éxito');
      setPedidos(pedidos.filter((pedido) => pedido.id !== id));
    } catch (error) {
      console.error('Error al eliminar pedido:', error);
      toast.error('No se pudo eliminar el pedido.');
    }
  };

  return (
    <div className="container mt-5">
      <div className="mb-5">
        <h2 className="text-center mb-2" style={{ fontWeight: '700', color: '#4a4a4a' }}>
          <i className="fas fa-shopping-cart me-2" style={{ color: '#a8a8a8' }}></i>
          Gestión de Pedidos
        </h2>
        <p className="text-center text-muted">Administra y procesa los pedidos de clientes</p>
      </div>

      {pedidos.length === 0 ? (
        <div className="alert" style={{ background: '#f8f9fa', border: 'none', borderRadius: '15px', padding: '30px', textAlign: 'center' }}>
          <i className="fas fa-inbox fa-3x mb-3" style={{ color: '#cbd5e0' }}></i>
          <p className="text-muted mb-0">No hay pedidos registrados</p>
        </div>
      ) : (
        <div className="row g-4">
          {pedidos.map((pedido) => (
            <div key={pedido.id} className="col-12">
              <div className="card shadow-sm" style={{ borderRadius: '15px', border: 'none', overflow: 'hidden' }}>
                <div className="card-header" style={{ background: 'linear-gradient(135deg, #e8c5a4 0%, #d4af88 100%)', color: 'white', padding: '20px' }}>
                  <h5 className="mb-0">
                    <i className="fas fa-receipt me-2"></i>
                    Pedido #{pedido.id}
                  </h5>
                </div>
                <div className="card-body" style={{ padding: '25px' }}>
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <p className="mb-2">
                        <i className="fas fa-user me-2" style={{ color: '#667eea' }}></i>
                        <strong>Usuario:</strong> {pedido.User?.nombre || 'Desconocido'}
                      </p>
                      <p className="mb-2">
                        <i className="fas fa-envelope me-2" style={{ color: '#667eea' }}></i>
                        {pedido.User?.email}
                      </p>
                    </div>
                    <div className="col-md-6 text-md-end">
                      <span className={`badge ${pedido.estado === 'Entregado' ? 'bg-success' : pedido.estado === 'Pendiente' ? 'bg-warning' : 'bg-info'}`} style={{ padding: '10px 20px', fontSize: '14px', borderRadius: '20px' }}>
                        {pedido.estado}
                      </span>
                    </div>
                  </div>

                  <div className="mb-3">
                    <strong style={{ color: '#2c3e50' }}>
                      <i className="fas fa-shopping-bag me-2"></i>
                      Productos:
                    </strong>
                    <ul className="list-unstyled mt-2 ms-4">
                      {pedido.productos.map((producto, index) => (
                        <li key={index} className="mb-1">
                          <i className="fas fa-check-circle me-2" style={{ color: '#48bb78' }}></i>
                          {producto.nombre} <span className="badge bg-light text-dark">x{producto.cantidad}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="d-flex gap-2 flex-wrap">
                    <button
                      className="btn shadow-sm"
                      style={{ background: '#48bb78', color: 'white', border: 'none', borderRadius: '10px', padding: '10px 20px', fontWeight: '600' }}
                      onClick={() => actualizarEstado(pedido.id, 'Entregado')}
                    >
                      <i className="fas fa-check me-2"></i>Marcar como Entregado
                    </button>
                    <button
                      className="btn shadow-sm"
                      style={{ background: '#f56565', color: 'white', border: 'none', borderRadius: '10px', padding: '10px 20px', fontWeight: '600' }}
                      onClick={() => eliminarPedido(pedido.id)}
                    >
                      <i className="fas fa-trash me-2"></i>Eliminar Pedido
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default GestionPedidos;
