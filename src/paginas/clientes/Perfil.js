import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import config from '../../config';
function MiPerfil() {
  const [perfil, setPerfil] = useState({ nombre: '', email: '', password: '' });
  const [loading, setLoading] = useState(true);
  const [mostrarPassword, setMostrarPassword] = useState(false);

  useEffect(() => {
    const fetchPerfil = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${config.backendUrl}/auth/perfil`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPerfil(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error al obtener perfil:', error);
        setLoading(false);
      }
    };

    fetchPerfil();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPerfil((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.put(
        'http://localhost:5000/api/auth/perfil',
        { nombre: perfil.nombre, password: perfil.password },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success('Perfil actualizado con éxito');
    } catch (error) {
      console.error('Error al actualizar perfil:', error);
      toast.error('Error al actualizar perfil');
    }
  };

  if (loading) {
    return <p>Cargando perfil...</p>;
  }

  return (
    <div className="container mt-5">
      <h2>Mi Perfil</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Nombre:</label>
          <input
            type="text"
            className="form-control"
            name="nombre"
            value={perfil.nombre}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Email:</label>
          <input
            type="email"
            className="form-control"
            value={perfil.email}
            disabled
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Contraseña:</label>
          <div className="input-group">
            <input
              type={mostrarPassword ? "text" : "password"}
              className="form-control"
              name="password"
              value={perfil.password}
              onChange={handleChange}
            />
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => setMostrarPassword(!mostrarPassword)}
            >
              {mostrarPassword ? "Ocultar" : "Mostrar"}
            </button>
          </div>
        </div>
        <button type="submit" className="btn btn-primary">
          Guardar Cambios
        </button>
      </form>
    </div>
  );
}

export default MiPerfil;
