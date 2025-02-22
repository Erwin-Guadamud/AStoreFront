import React, { useState } from 'react';
import axios from 'axios';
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
      alert('Usuario agregado exitosamente');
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
      alert('Error al agregar usuario');
    }
  };

  return (
    <div className="container mt-5">
      <h2>Agregar Usuario</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Nombre</label>
          <input
            type="text"
            name="nombre"
            className="form-control"
            value={formData.nombre}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={formData.email}
            onChange={handleChange}
            required
          />
          {errors.email && <p className="text-danger">{errors.email}</p>}
        </div>
        <div className="mb-3">
          <label className="form-label">Contraseña</label>
          <input
            type="password"
            name="password"
            className="form-control"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Repetir Contraseña</label>
          <input
            type="password"
            name="repeatPassword"
            className="form-control"
            value={formData.repeatPassword}
            onChange={handleChange}
            required
          />
          {errors.password && <p className="text-danger">{errors.password}</p>}
        </div>
        <div className="mb-3">
          <label className="form-label">Rol</label>
          <select
            name="rol"
            className="form-select"
            value={formData.rol}
            onChange={handleChange}
            required
          >
            <option value="Cliente">Cliente</option>
            <option value="Administrador">Administrador</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary w-100">Agregar Usuario</button>
      </form>
      <button
        className="btn btn-secondary w-100 mt-3"
        onClick={() => window.history.back()}
      >
        Regresar
      </button>
    </div>
  );
}

export default AgregarUsuario;