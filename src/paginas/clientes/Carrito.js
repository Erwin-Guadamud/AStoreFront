import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { eliminarDelCarrito, actualizarCantidad, vaciarCarrito } from '../../redux/carritoSlice';
import axios from 'axios';
import BotonWhatsApp from '../../Componentes/BotonWhatsApp';
import PayPalCheckout from '../../Componentes/PayPalCheckout';
import Footer from '../../Componentes/Footer'; // Importar el componente Footer
import config from '../../config';

function Carrito() {
  const carrito = useSelector((state) => state.carrito);
  const dispatch = useDispatch();

  const total = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  const handleActualizarCantidad = async (id, nuevaCantidad) => {
    if (nuevaCantidad > 0) {
      const producto = carrito.find((p) => p.id === id);
      const diferencia = nuevaCantidad - producto.cantidad;

      try {
        if (diferencia > 0) {
          // Reducir stock adicional en el backend
          await axios.put(`${config.backendUrl}/productos/${id}/reducir-stock`, {
            cantidad: diferencia,
          });
        } else if (diferencia < 0) {
          // Aumentar stock en el backend si se reduce cantidad en el carrito
          await axios.put(`${config.backendUrl}/productos/${id}/revertir-stock`, {
            cantidad: Math.abs(diferencia),
          });
        }

        dispatch(actualizarCantidad({ id, cantidad: nuevaCantidad }));
      } catch (error) {
        console.error('Error al actualizar cantidad:', error.response?.data || error.message);
        alert('Hubo un problema al actualizar la cantidad.');
      }
    }
  };

  const handleEliminarProducto = async (id) => {
    const producto = carrito.find((p) => p.id === id);
    try {
      if (producto) {
        // Revertir el stock en el backend antes de eliminar el producto del carrito
        await axios.put(`${config.backendUrl}/productos/${id}/revertir-stock`, {
          cantidad: producto.cantidad,
        });
      }

      dispatch(eliminarDelCarrito(id));
    } catch (error) {
      console.error('Error al eliminar producto:', error.response?.data || error.message);
      alert('Hubo un problema al eliminar el producto del carrito.');
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <div className="container mt-5 flex-grow-1">
        <h2 className="mb-4">Tu Carrito de Compras</h2>

        {carrito.length === 0 ? (
          <p>El carrito está vacío.</p>
        ) : (
          <div>
            {/* Lista de Productos */}
            {carrito.map((producto) => (
              <div key={producto.id} className="card mb-3">
                <div className="card-body d-flex justify-content-between align-items-center">
                  <div>
                    <h5 className="card-title">{producto.nombre}</h5>
                    <p className="card-text">Precio: ${producto.precio}</p>
                    <label>Cantidad: </label>
                    <input
                      type="number"
                      min="1"
                      value={producto.cantidad}
                      onChange={(e) =>
                        handleActualizarCantidad(producto.id, parseInt(e.target.value))
                      }
                      style={{ width: '60px', marginLeft: '10px' }}
                    />
                  </div>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleEliminarProducto(producto.id)}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}

            {/* Total y Botones */}
            <h4 className="text-end">Total a Pagar: ${total.toFixed(2)}</h4>

            {/* Botones de Pago */}
            <div className="d-flex flex-column align-items-center mt-4">
              <PayPalCheckout total={total} productos={carrito} />
              <BotonWhatsApp productos={carrito} />
            </div>
          </div>
        )}
      </div>
      <Footer /> {/* Footer agregado */}
    </div>
  );
}

export default Carrito;
