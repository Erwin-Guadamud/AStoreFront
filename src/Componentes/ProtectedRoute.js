import React from 'react';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token'); // Recupera el token del almacenamiento local

  if (!token) {
    // Si no hay token, redirige al usuario a la página de inicio de sesión
    return <Navigate to="/login" />;
  }

  return children; // Si hay token, renderiza el componente hijo
}

export default ProtectedRoute;
