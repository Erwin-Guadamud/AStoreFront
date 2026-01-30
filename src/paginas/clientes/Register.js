import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // Importa el hook useNavigate
import { toast } from 'react-toastify';
import '../../estilos/Register.css';
import Footer from '../../Componentes/Footer'; // Importa el footer
import config from '../../config'; // Importa la configuración

function Register() {
  const [formData, setFormData] = useState({ nombre: '', email: '', password: '', repeatPassword: '', rol: 'Cliente' });
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [mostrarRepeatPassword, setMostrarRepeatPassword] = useState(false);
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
      toast.success('Usuario registrado con éxito');
      navigate('/login');
    } catch (error) {
      console.error('Error al registrar:', error.response?.data || error.message);
      toast.error('Error al registrar usuario');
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
            <div style={{ position: 'relative' }}>
              <input
                type={mostrarPassword ? "text" : "password"}
                className="form-control"
                placeholder="Ingresa tu contraseña"
                name="password"
                onInput={handleInputChange}
                required
                style={{ paddingRight: '45px' }}
              />
              <button
                type="button"
                onClick={() => setMostrarPassword(!mostrarPassword)}
                style={{
                  position: 'absolute',
                  right: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#666',
                  fontSize: '18px',
                  padding: '5px'
                }}
                aria-label={mostrarPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              >
                <i className={mostrarPassword ? "fas fa-eye-slash" : "fas fa-eye"}></i>
              </button>
            </div>
          </div>
          <div className="form-group">
            <label>Repetir Contraseña <span>*</span></label>
            <div style={{ position: 'relative' }}>
              <input
                type={mostrarRepeatPassword ? "text" : "password"}
                className="form-control"
                placeholder="Repite tu contraseña"
                name="repeatPassword"
                onInput={handleInputChange}
                required
                style={{ paddingRight: '45px' }}
              />
              <button
                type="button"
                onClick={() => setMostrarRepeatPassword(!mostrarRepeatPassword)}
                style={{
                  position: 'absolute',
                  right: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#666',
                  fontSize: '18px',
                  padding: '5px'
                }}
                aria-label={mostrarRepeatPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              >
                <i className={mostrarRepeatPassword ? "fas fa-eye-slash" : "fas fa-eye"}></i>
              </button>
            </div>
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