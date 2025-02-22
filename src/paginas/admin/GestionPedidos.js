import React, { useEffect, useState } from 'react';
import axios from 'axios';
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
        alert('Hubo un problema al cargar los pedidos.');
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
      alert('Estado actualizado con éxito');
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
      alert('Pedido eliminado con éxito');
      setPedidos(pedidos.filter((pedido) => pedido.id !== id));
    } catch (error) {
      console.error('Error al eliminar pedido:', error);
      alert('No se pudo eliminar el pedido.');
    }
  };

  return (
    <div className="container mt-5">
      <h2>Gestión de Pedidos</h2>
      {pedidos.length === 0 ? (
        <p>No hay pedidos registrados.</p>
      ) : (
        pedidos.map((pedido) => (
          <div key={pedido.id} className="card mb-3">
            <div className="card-body">
              <h5 className="card-title">Pedido #{pedido.id}</h5>
              <p><strong>Usuario:</strong> {pedido.User?.nombre || 'Desconocido'} ({pedido.User?.email})</p>
              <p><strong>Estado:</strong> {pedido.estado}</p>
              <p><strong>Productos:</strong></p>
              <ul>
                {pedido.productos.map((producto, index) => (
                  <li key={index}>
                    {producto.nombre} - Cantidad: {producto.cantidad}
                  </li>
                ))}
              </ul>
              <button
                className="btn btn-danger"
                onClick={() => eliminarPedido(pedido.id)}
              >
                Eliminar Pedido
              </button>
              <button
                className="btn btn-info ms-2"
                onClick={() => actualizarEstado(pedido.id, 'Entregado')}
              >
                Marcar como Entregado
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default GestionPedidos;
