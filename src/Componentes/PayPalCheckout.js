import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { vaciarCarrito } from '../redux/carritoSlice';
import axios from 'axios';
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';

function PayPalCheckout({ total, productos }) {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  // Función para manejar el éxito del pago
  const handlePagoExitoso = async () => {
    if (!productos || productos.length === 0 || total <= 0) {
      alert('No hay productos en el carrito o el total es inválido.');
      return;
    }
  
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
  
      if (!token) {
        alert('No se encontró un token de autorización. Por favor, inicie sesión.');
        setLoading(false);
        return;
      }
  
      const response = await axios.post(
        'http://localhost:5000/api/pedidos/comprar',
        { productos },
        { headers: { Authorization: `Bearer ${token}` } }
      );
  
      if (response.status === 201) {
        alert(response.data.message || 'Compra realizada con éxito.');
        dispatch(vaciarCarrito());
      } else {
        alert('Error inesperado en el registro de la compra.');
      }
    } catch (error) {
      if (error.response?.status === 400) {
        alert(error.response.data.message || 'Stock insuficiente para completar la compra.');
      } else {
        alert('Hubo un problema al registrar la compra.');
      }
    } finally {
      setLoading(false);
    }
  };
  

  return (
    <PayPalScriptProvider options={{ 'client-id': 'ASRvfqpa4rXpW2rwoks-8I9Gg0gTZFdbZ7hpFDmPEQ-d6pAAVJOMWcypJRlJAcGzXfF9GJauRihaTNct' }}>
      <div>
        {loading && <p style={{ color: 'green' }}>Procesando su pago, por favor espere...</p>}
        <PayPalButtons
          key={total}
          style={{ layout: 'vertical', color: 'blue', shape: 'pill' }}
          createOrder={(data, actions) => {
            return actions.order.create({
              purchase_units: [
                {
                  amount: {
                    value: total.toFixed(2),
                  },
                },
              ],
            });
          }}
          onApprove={(data, actions) => {
            return actions.order.capture().then(() => {
              handlePagoExitoso();
            });
          }}
          onError={(err) => {
            console.error('Error en el pago:', err);
            alert('Hubo un problema al procesar el pago.');
          }}
        />
      </div>
    </PayPalScriptProvider>
  );
}

export default PayPalCheckout;
