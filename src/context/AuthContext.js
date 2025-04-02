import React, { createContext, useState, useEffect, useCallback } from 'react';
import config from "../config";
export const AuthContext = createContext(); // Crea el contexto
const API_URL = config.backendUrl; // O process.env.REACT_APP_API_URL

export const AuthProvider = ({ children }) => {
  // Inicializa user desde localStorage si existe
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Efecto para verificar el token al cargar la aplicación
  useEffect(() => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    
    if (token && !user && savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, [user]);

  // Memoriza la función login para que no cambie en cada renderizado
  const login = useCallback((userData) => {
    setUser(userData);
  }, []);

  // Memoriza la función logout para que no cambie en cada renderizado
  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    window.location.href = `${API_URL}/api/auth/google/logout`;

  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
