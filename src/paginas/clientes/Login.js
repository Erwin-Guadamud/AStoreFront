import React, { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import '../../estilos/Login.css';
import Footer from '../../Componentes/Footer'; // Importa el footer
import config from '../../config';
function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${config.backendUrl}/auth/login`, { email, password });
      const userData = { email: response.data.email, rol: response.data.rol };
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(userData));
      login(userData); // Actualiza el contexto
      alert(`Inicio de sesión exitoso como ${response.data.rol}`);
      if (response.data.rol === 'Administrador') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (error) {
      console.error('Error al iniciar sesión:', error.response?.data || error.message);
      alert('Credenciales inválidas');
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <div className="login-container flex-grow-1">
        <h2>Iniciar Sesión</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Usuario o E-mail <span>*</span></label>
            <input
              type="email"
              className="form-control"
              placeholder="Ingresa tu email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Contraseña <span>*</span></label>
            <input
              type="password"
              className="form-control"
              placeholder="Ingresa tu contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="form-group options">
            <label>
              <input type="checkbox" /> Recordar
            </label>
            <a href="#recuperar">¿Perdiste tu contraseña?</a>
          </div>
          <button type="submit" className="btn btn-primary w-100">Iniciar Sesión</button>
        </form>
        <p className="text-center mt-3">
          <a href="/register">O CREAR UNA CUENTA</a>
        </p>
      </div>
      <Footer /> {/* Agregamos el Footer */}
    </div>
  );
}

export default Login;
