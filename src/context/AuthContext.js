import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext(); // Crea el contexto

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Usuario autenticado

  useEffect(() => {
    const token = localStorage.getItem('token'); // Recupera el token almacenado
    if (token) {
      // Simula un usuario autenticado (ajusta según tu backend)
      setUser({ email: 'erwin20@gmail.com', rol: 'Administrador' });
    }
  }, []);

  const login = (userData) => {
    setUser(userData); // Establece el usuario autenticado
  };

  const logout = () => {
    localStorage.removeItem('token'); // Elimina el token
    setUser(null); // Limpia el estado del usuario
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
