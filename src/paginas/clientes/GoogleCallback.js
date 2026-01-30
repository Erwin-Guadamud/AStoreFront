import React, { useEffect, useContext, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { cargarCarrito } from '../../redux/carritoSlice';
import config from '../../config';

function GoogleCallback() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useContext(AuthContext);
  const dispatch = useDispatch();
  const carritoLocal = useSelector((state) => state.carrito);

  // Usar useCallback para procesar el token solo una vez
  const processToken = useCallback(async () => {
    const params = new URLSearchParams(location.search);
    const token = params.get('token');
    
    if (token) {
      try {
        // Decodificar la parte payload del JWT (sin verificación)
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
          atob(base64).split('').map(function(c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
          }).join('')
        );

        const payload = JSON.parse(jsonPayload);
        
        // Guardar datos del usuario en localStorage
        const userData = { 
          rol: payload.rol 
        };
        
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(userData));
        
        // Sincronizar carrito
        try {
          // Si hay productos en el carrito local, sincronizarlos con el backend
          if (carritoLocal && carritoLocal.length > 0) {
            await axios.post(
              `${config.backendUrl}/carrito/sincronizar`,
              { productos: carritoLocal },
              { headers: { Authorization: `Bearer ${token}` } }
            );
          }
          
          // Obtener el carrito del usuario desde el backend
          const carritoResponse = await axios.get(`${config.backendUrl}/carrito`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          
          if (carritoResponse.data && carritoResponse.data.length > 0) {
            dispatch(cargarCarrito(carritoResponse.data));
          }
        } catch (error) {
          console.error('Error al sincronizar carrito:', error);
        }
        
        // Actualizar el contexto
        login(userData);
        
        // Redirigir según el rol
        if (payload.rol === 'Administrador') {
          navigate('/admin');
        } else {
          navigate('/');
        }
      } catch (error) {
        console.error('Error al procesar el token:', error);
        navigate('/login');
      }
    } else {
      // Si no hay token, redirigir al login
      navigate('/login');
    }
  }, [location.search, navigate, login, dispatch, carritoLocal]);

  useEffect(() => {
    // Ejecutar la función solo una vez al montar el componente
    processToken();
  }, [processToken]); // La función memoizada como dependencia

  return (
    <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Procesando inicio de sesión...</span>
      </div>
      <p className="ms-3">Procesando inicio de sesión con Google...</p>
    </div>
  );
}

export default GoogleCallback;