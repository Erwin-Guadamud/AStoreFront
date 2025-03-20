import React, { useEffect, useContext, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

function GoogleCallback() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useContext(AuthContext);

  // Usar useCallback para procesar el token solo una vez
  const processToken = useCallback(() => {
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
  }, [location.search, navigate, login]);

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