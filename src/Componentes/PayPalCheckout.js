import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { vaciarCarrito } from '../redux/carritoSlice';
import axios from 'axios';
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';
import { toast } from 'react-toastify';
import config from '../config';

function PayPalCheckout({ total, productos }) {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  // Función para manejar el éxito del pago
  const handlePagoExitoso = async () => {
    if (!productos || productos.length === 0 || total <= 0) {
      toast.error('No hay productos en el carrito o el total es inválido.');
      return;
    }
  
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
  
      if (!token) {
        toast.error('No se encontró un token de autorización. Por favor, inicie sesión.');
        setLoading(false);
        return;
      }
  
      const response = await axios.post(
        `${config.backendUrl}/pedidos`,
        { productos },
        { headers: { Authorization: `Bearer ${token}` } }
      );
  
      if (response.status === 201) {
        toast.success(response.data.message || 'Compra realizada con éxito.');
        dispatch(vaciarCarrito());
      } else {
        toast.error('Error inesperado en el registro de la compra.');
      }
    } catch (error) {
      if (error.response?.status === 400) {
        toast.error(error.response.data.message || 'Stock insuficiente para completar la compra.');
      } else {
        toast.error('Hubo un problema al registrar la compra.');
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
            toast.error('Hubo un problema al procesar el pago.');
          }}
        />
      </div>
    </PayPalScriptProvider>
  );
}

export default PayPalCheckout;
