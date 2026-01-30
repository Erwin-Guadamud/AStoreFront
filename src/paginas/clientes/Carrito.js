import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { eliminarDelCarrito, actualizarCantidad } from '../../redux/carritoSlice';
import BotonWhatsApp from '../../Componentes/BotonWhatsApp';
import PayPalCheckout from '../../Componentes/PayPalCheckout';
import Footer from '../../Componentes/Footer';

function Carrito() {
  const carrito = useSelector((state) => state.carrito);
  const dispatch = useDispatch();

  const total = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  const handleActualizarCantidad = (id, nuevaCantidad) => {
    if (nuevaCantidad > 0) {
      dispatch(actualizarCantidad({ id, cantidad: nuevaCantidad }));
    }
  };

  const handleEliminarProducto = (id) => {
    dispatch(eliminarDelCarrito(id));
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <div className="container mt-5 flex-grow-1">
        <div className="mb-5">
          <h2 className="text-center mb-2" style={{ fontWeight: '700', color: '#4a4a4a' }}>
            <i className="fas fa-shopping-cart me-2" style={{ color: '#d4a5a5' }}></i>
            Tu Carrito de Compras
          </h2>
          <p className="text-center text-muted">Revisa tus productos antes de finalizar la compra</p>
        </div>

        {carrito.length === 0 ? (
          <div className="text-center p-5" style={{ background: 'linear-gradient(135deg, #faf9f6 0%, #f5e6e8 100%)', borderRadius: '20px' }}>
            <i className="fas fa-shopping-basket fa-5x mb-4" style={{ color: '#cbd5e0' }}></i>
            <h4 className="mb-3" style={{ color: '#4a4a4a', fontWeight: '700' }}>Tu carrito está vacío</h4>
            <p className="text-muted mb-4">Agrega productos para comenzar tu compra</p>
            <a 
              href="/productos" 
              className="btn shadow-sm" 
              style={{ background: 'linear-gradient(135deg, #d4a5a5 0%, #c9a1a1 100%)', color: 'white', border: 'none', borderRadius: '25px', padding: '12px 30px', fontWeight: '600' }}
            >
              <i className="fas fa-shopping-bag me-2"></i>Ir a la Tienda
            </a>
          </div>
        ) : (
          <div>
            {/* Lista de Productos */}
            <div className="row g-4 mb-4">
              {carrito.map((producto) => (
                <div key={producto.id} className="col-12 mb-3">
                  <div className="card shadow-sm" style={{ borderRadius: '15px', border: 'none', overflow: 'hidden' }}>
                    <div className="card-body" style={{ padding: '25px' }}>
                      <div className="row align-items-center">
                        <div className="col-md-6">
                          <h5 className="mb-3" style={{ fontWeight: '700', color: '#4a4a4a' }}>
                            <i className="fas fa-box me-2" style={{ color: '#d4a5a5' }}></i>
                            {producto.nombre}
                          </h5>
                          <div className="d-flex align-items-center gap-4">
                            <div>
                              <span className="text-muted d-block" style={{ fontSize: '0.85rem' }}>Precio Unitario</span>
                              <span style={{ fontSize: '1.4rem', fontWeight: '700', color: '#c9a581' }}>
                                ${producto.precio}
                              </span>
                            </div>
                            <div>
                              <label className="text-muted d-block mb-2" style={{ fontSize: '0.85rem' }}>Cantidad</label>
                              <input
                                type="number"
                                min="1"
                                value={producto.cantidad}
                                onChange={(e) => handleActualizarCantidad(producto.id, parseInt(e.target.value))}
                                className="form-control"
                                style={{ width: '80px', borderRadius: '8px', border: '2px solid #e8e8e8', textAlign: 'center', fontWeight: '600' }}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="col-md-6 text-md-end mt-3 mt-md-0">
                          <div className="mb-3">
                            <span className="text-muted d-block" style={{ fontSize: '0.85rem' }}>Subtotal</span>
                            <span style={{ fontSize: '1.8rem', fontWeight: '800', color: '#a8c5a1' }}>
                              ${(producto.precio * producto.cantidad).toFixed(2)}
                            </span>
                          </div>
                          <button
                            className="btn shadow-sm"
                            style={{ background: '#e89da0', color: 'white', border: 'none', borderRadius: '10px', padding: '10px 25px', fontWeight: '600' }}
                            onClick={() => handleEliminarProducto(producto.id)}
                          >
                            <i className="fas fa-trash me-2"></i>Eliminar
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Total y Botones */}
            <div className="card shadow-sm mb-4" style={{ borderRadius: '15px', border: 'none', background: 'linear-gradient(135deg, #faf9f6 0%, #f5e6e8 100%)' }}>
              <div className="card-body" style={{ padding: '30px' }}>
                <div className="d-flex justify-content-between align-items-center">
                  <h3 style={{ color: '#4a4a4a', fontWeight: '700', margin: 0 }}>
                    <i className="fas fa-calculator me-2" style={{ color: '#d4a5a5' }}></i>
                    Total a Pagar:
                  </h3>
                  <h2 style={{ color: '#a8c5a1', fontWeight: '800', margin: 0, fontSize: '2.5rem' }}>
                    ${total.toFixed(2)}
                  </h2>
                </div>
              </div>
            </div>

            {/* Botones de Pago */}
            <div className="row g-3">
              <div className="col-md-6">
                <PayPalCheckout total={total} productos={carrito} />
              </div>
              <div className="col-md-6">
                <BotonWhatsApp productos={carrito} />
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default Carrito;
