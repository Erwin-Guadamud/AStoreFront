import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // Importa el hook useNavigate
import '../../estilos/Register.css';
import Footer from '../../Componentes/Footer'; // Importa el footer
import config from '../../config'; // Importa la configuración

function Register() {
  const [formData, setFormData] = useState({ nombre: '', email: '', password: '', repeatPassword: '', rol: 'Cliente' });
  const [errors, setErrors] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateEmail(formData.email)) {
      setErrors((prevErrors) => ({ ...prevErrors, email: 'Por favor, ingresa un correo electrónico válido.' }));
      return;
    }
    if (formData.password !== formData.repeatPassword) {
      setErrors((prevErrors) => ({ ...prevErrors, password: 'Las contraseñas no coinciden.' }));
      return;
    }
    try {
      await axios.post(`${config.backendUrl}/auth/register`, formData);
      alert('Usuario registrado con éxito');
      navigate('/login');
    } catch (error) {
      console.error('Error al registrar:', error.response?.data || error.message);
      alert('Error al registrar usuario');
    }
  };

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (name === 'email' && !validateEmail(value)) {
      setErrors((prevErrors) => ({ ...prevErrors, email: 'Por favor, ingresa un correo electrónico válido.' }));
    } else if (name === 'email') {
      setErrors((prevErrors) => ({ ...prevErrors, email: '' }));
    }

    if ((name === 'password' || name === 'repeatPassword') && formData.password !== formData.repeatPassword) {
      setErrors((prevErrors) => ({ ...prevErrors, password: 'Las contraseñas no coinciden.' }));
    } else if (name === 'password' || name === 'repeatPassword') {
      setErrors((prevErrors) => ({ ...prevErrors, password: '' }));
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <div className="register-container flex-grow-1">
        <h2>Registro</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre <span>*</span></label>
            <input
              type="text"
              className="form-control"
              placeholder="Ingresa tu nombre"
              name="nombre"
              onInput={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Email <span>*</span></label>
            <input
              type="email"
              className="form-control"
              placeholder="Ingresa tu email"
              name="email"
              onInput={handleInputChange}
              required
            />
            {errors.email && <p className="text-danger">{errors.email}</p>}
          </div>
          <div className="form-group">
            <label>Contraseña <span>*</span></label>
            <input
              type="password"
              className="form-control"
              placeholder="Ingresa tu contraseña"
              name="password"
              onInput={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Repetir Contraseña <span>*</span></label>
            <input
              type="password"
              className="form-control"
              placeholder="Repite tu contraseña"
              name="repeatPassword"
              onInput={handleInputChange}
              required
            />
            {errors.password && <p className="text-danger">{errors.password}</p>}
          </div>
          <button type="submit" className="btn btn-primary w-100">Registrarse</button>
        </form>
        <p className="text-center">
          <a href="/login">¿Ya tienes una cuenta? Inicia Sesión</a>
        </p>
      </div>
      <Footer /> {/* Agregamos el Footer */}
    </div>
  );
}

export default Register;