import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import config from '../../config'; // Importa la configuración

function AgregarUsuario() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    repeatPassword: '',
    rol: 'Cliente',
  });
  const [errors, setErrors] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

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

    const data = {
      nombre: formData.nombre,
      email: formData.email,
      password: formData.password,
      rol: formData.rol,
    };

    try {
      const token = localStorage.getItem('token'); // Obtén el token desde localStorage
      const response = await axios.post(`${config.backendUrl}/admin/usuarios`, data, {
        headers: {
          Authorization: `Bearer ${token}` // Agrega el token a los encabezados
        }
      });
      console.log('Usuario creado:', response.data);
      toast.success('Usuario agregado exitosamente');
      setFormData({
        nombre: '',
        email: '',
        password: '',
        repeatPassword: '',
        rol: 'Cliente',
      });
      setErrors({ email: '', password: '' });
    } catch (error) {
      console.error('Error al agregar usuario:', error);
      toast.error('Error al agregar usuario');
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="card shadow-sm" style={{ borderRadius: '15px', border: 'none' }}>
            <div className="card-header" style={{ background: 'linear-gradient(135deg, #f8d4d8 0%, #f8b4c0 100%)', borderRadius: '15px 15px 0 0', padding: '25px' }}>
              <h2 className="mb-0 text-white text-center">
                <i className="fas fa-user-plus me-2"></i>
                Agregar Usuario
              </h2>
            </div>
            <div className="card-body" style={{ padding: '30px' }}>
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="form-label" style={{ fontWeight: '600', color: '#2c3e50' }}>
                    <i className="fas fa-user me-2" style={{ color: '#ffc107' }}></i>
                    Nombre
                  </label>
                  <input
                    type="text"
                    name="nombre"
                    className="form-control"
                    style={{ borderRadius: '10px', padding: '12px', border: '2px solid #e8e8e8' }}
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="form-label" style={{ fontWeight: '600', color: '#2c3e50' }}>
                    <i className="fas fa-envelope me-2" style={{ color: '#ffc107' }}></i>
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    style={{ borderRadius: '10px', padding: '12px', border: '2px solid #e8e8e8' }}
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                  {errors.email && <p className="text-danger mt-2 mb-0"><i className="fas fa-exclamation-circle me-1"></i>{errors.email}</p>}
                </div>
                <div className="mb-4">
                  <label className="form-label" style={{ fontWeight: '600', color: '#2c3e50' }}>
                    <i className="fas fa-lock me-2" style={{ color: '#ffc107' }}></i>
                    Contraseña
                  </label>
                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    style={{ borderRadius: '10px', padding: '12px', border: '2px solid #e8e8e8' }}
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="form-label" style={{ fontWeight: '600', color: '#2c3e50' }}>
                    <i className="fas fa-lock me-2" style={{ color: '#ffc107' }}></i>
                    Repetir Contraseña
                  </label>
                  <input
                    type="password"
                    name="repeatPassword"
                    className="form-control"
                    style={{ borderRadius: '10px', padding: '12px', border: '2px solid #e8e8e8' }}
                    value={formData.repeatPassword}
                    onChange={handleChange}
                    required
                  />
                  {errors.password && <p className="text-danger mt-2 mb-0"><i className="fas fa-exclamation-circle me-1"></i>{errors.password}</p>}
                </div>
                <div className="mb-4">
                  <label className="form-label" style={{ fontWeight: '600', color: '#2c3e50' }}>
                    <i className="fas fa-user-tag me-2" style={{ color: '#ffc107' }}></i>
                    Rol
                  </label>
                  <select
                    name="rol"
                    className="form-select"
                    style={{ borderRadius: '10px', padding: '12px', border: '2px solid #e8e8e8' }}
                    value={formData.rol}
                    onChange={handleChange}
                    required
                  >
                    <option value="Cliente">Cliente</option>
                    <option value="Administrador">Administrador</option>
                  </select>
                </div>
                <button 
                  type="submit" 
                  className="btn w-100 shadow-sm mb-3"
                  style={{ 
                    background: 'linear-gradient(135deg, #ffc107 0%, #ff9800 100%)', 
                    color: 'white',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '15px',
                    fontWeight: '600',
                    fontSize: '16px'
                  }}
                >
                  <i className="fas fa-check me-2"></i>
                  Agregar Usuario
                </button>
                <button
                  type="button"
                  className="btn btn-outline-secondary w-100"
                  style={{ borderRadius: '10px', padding: '12px', fontWeight: '600' }}
                  onClick={() => window.history.back()}
                >
                  <i className="fas fa-arrow-left me-2"></i>
                  Regresar
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AgregarUsuario;