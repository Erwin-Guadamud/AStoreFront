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
        const response = await axios.get(`${config.backendUrl}/productos/pedidos/mis-pedidos` , {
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
          <p>No has realizado ningún pedido.</p>
        </div>
        <Footer /> {/* Footer agregado */}
      </div>
    );
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <div className="container mt-4 flex-grow-1">
        <h2 className="mb-4">Mis Pedidos</h2>
        {pedidos.map((pedido) => (
          <div key={pedido.id} className="card mb-3">
            <div className="card-body">
              <h5 className="card-title">Pedido #{pedido.id}</h5>
              <p><strong>Fecha:</strong> {new Date(pedido.createdAt).toLocaleDateString()}</p>
              <p><strong>Estado:</strong> {pedido.estado}</p>
              <p><strong>Productos:</strong></p>
              <ul>
                {pedido.productos.map((producto, index) => (
                  <li key={index}>
                    {producto.nombre} - Cantidad: {producto.cantidad} - Precio: ${producto.precio.toFixed(2)}
                  </li>
                ))}
              </ul>
              <p>
                <strong>Total:</strong> $
                {pedido.productos
                  .reduce((total, producto) => total + producto.precio * producto.cantidad, 0)
                  .toFixed(2)}
              </p>
            </div>
          </div>
        ))}
      </div>
      <Footer /> {/* Footer agregado */}
    </div>
  );
}

export default MisPedidos;
