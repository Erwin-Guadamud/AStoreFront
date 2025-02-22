import React from 'react';
import { useDispatch } from 'react-redux';
import { vaciarCarrito } from '../redux/carritoSlice';

function BotonWhatsApp({ productos }) {
  const dispatch = useDispatch();

  const total = productos.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  const mensaje = encodeURIComponent(
    `Hola, me gustaría comprar:\n` +
      productos.map((p) => `- ${p.nombre} x ${p.cantidad}`).join('\n') +
      `\nTotal a pagar: $${total.toFixed(2)}`
  );

  const urlWhatsApp = `https://wa.me/+593997202800?text=${mensaje}`; // Reemplaza con tu número

  const handleCompraWhatsApp = () => {
    alert('Compra realizada con éxito. ¡Gracias por tu compra!');
    dispatch(vaciarCarrito()); // Vacía el carrito tras la compra
  };

  return (
    <a href={urlWhatsApp} target="_blank" rel="noopener noreferrer">
      <button
        className="btn btn-success btn-lg"
        style={{ width: '100%' }}
        onClick={handleCompraWhatsApp}
      >
        Comprar por WhatsApp
      </button>
    </a>
  );
}

export default BotonWhatsApp;
