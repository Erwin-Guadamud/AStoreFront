import React from 'react';
import { useDispatch } from 'react-redux';
import { vaciarCarrito } from '../redux/carritoSlice';
import axios from 'axios';
import { toast } from 'react-toastify';
import config from '../config';

function BotonWhatsApp({ productos }) {
  const dispatch = useDispatch();

  const total = productos.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  // Crear mensaje estructurado con mejor formato
  let mensaje = `*PEDIDO - ASHLEY BOUTIQUE*\n\n`;
  mensaje += `Hola! Quiero realizar el siguiente pedido:\n\n`;
  
  productos.forEach((p, index) => {
    mensaje += `${index + 1}. *${p.nombre}*\n`;
    mensaje += `   • Cantidad: ${p.cantidad}\n`;
    mensaje += `   • Precio c/u: $${p.precio.toFixed(2)}\n`;
    mensaje += `   • Subtotal: $${(p.precio * p.cantidad).toFixed(2)}\n\n`;
  });
  
  mensaje += `═══════════════════\n`;
  mensaje += `*TOTAL A PAGAR: $${total.toFixed(2)}*\n`;
  mensaje += `═══════════════════\n\n`;
  mensaje += `Por favor confirma disponibilidad y forma de entrega.\n`;
  mensaje += `Gracias! 😊`;

  const urlWhatsApp = `https://wa.me/593997202800?text=${encodeURIComponent(mensaje)}`;

  const handleCompraWhatsApp = async () => {
    try {
      // Primero registrar el pedido en la base de datos
      const token = localStorage.getItem('token');
      
      if (!token) {
        toast.error('Debes iniciar sesión para realizar un pedido.');
        return;
      }

      // Crear el pedido en la base de datos
      await axios.post(
        `${config.backendUrl}/pedidos`,
        { productos },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Vaciar el carrito después de registrar el pedido
      dispatch(vaciarCarrito());

      // Abrir WhatsApp en una nueva ventana
      window.open(urlWhatsApp, '_blank');

      toast.success('¡Pedido registrado con éxito! Ahora confirma tu compra por WhatsApp.');
    } catch (error) {
      console.error('Error al registrar el pedido:', error);
      
      if (error.response?.status === 401) {
        toast.error('Tu sesión ha expirado. Por favor, inicia sesión nuevamente.');
      } else if (error.response?.data?.errores) {
        toast.error(`Error: ${error.response.data.errores.join(', ')}`);
      } else {
        toast.error('Hubo un error al registrar el pedido. Intenta nuevamente.');
      }
    }
  };

  return (
    <button
      className="btn btn-lg shadow-sm"
      style={{ 
        width: '100%',
        background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
        color: 'white',
        border: 'none',
        borderRadius: '12px',
        padding: '14px',
        fontWeight: '700',
        fontSize: '1rem',
        transition: 'transform 0.2s, box-shadow 0.2s'
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 8px 20px rgba(37, 211, 102, 0.4)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 4px 10px rgba(0,0,0,0.1)';
      }}
      onClick={handleCompraWhatsApp}
    >
      <i className="fab fa-whatsapp me-2" style={{ fontSize: '1.3rem' }}></i>
      Comprar por WhatsApp
    </button>
  );
}

export default BotonWhatsApp;
