import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import config from '../../config';

function GestionUsuariosAll() {
  const [usuarios, setUsuarios] = useState([]);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null); // Para editar
  const [mostrarFormulario, setMostrarFormulario] = useState(false); // Controlar visibilidad del formulario

  useEffect(() => {
    fetchUsuarios();
  }, []);

  const fetchUsuarios = async () => {
    try {
      const token = localStorage.getItem('token'); // Obtén el token desde localStorage
      const response = await axios.get(`${config.backendUrl}/admin/usuarios`, {
        headers: {
          Authorization: `Bearer ${token}` // Agrega el token a los encabezados
        }
      });
      setUsuarios(response.data);
    } catch (error) {
      console.error('Error al obtener usuarios:', error);
    }
  };

  const handleEditarUsuario = (usuario) => {
    setUsuarioSeleccionado(usuario);
    setMostrarFormulario(true); // Mostrar formulario de edición
  };

  const handleEliminarUsuario = async (id) => {
    try {
      const token = localStorage.getItem('token'); // Obtén el token desde localStorage
      await axios.delete(`${config.backendUrl}/admin/usuarios/${id}`, {
        headers: {
          Authorization: `Bearer ${token}` // Agrega el token a los encabezados
        }
      });
      toast.success('Usuario eliminado con éxito.');
      fetchUsuarios(); // Actualiza la lista
    } catch (error) {
      console.error('Error al eliminar usuario:', error);
      toast.error('Hubo un problema al eliminar el usuario.');
    }
  };

  const handleCerrarFormulario = () => {
    setUsuarioSeleccionado(null);
    setMostrarFormulario(false);
    fetchUsuarios(); // Actualiza la lista después de agregar/editar
  };

  return (
    <div className="container mt-5">
      <div className="mb-4">
        <h2 className="text-center mb-2" style={{ fontWeight: '700', color: '#4a4a4a' }}>
          <i className="fas fa-users me-2" style={{ color: '#f8b4c0' }}></i>
          Gestión de Usuarios
        </h2>
        <p className="text-center text-muted">Administra usuarios y permisos del sistema</p>
      </div>

      {/* Botón para ir a la página de agregar usuarios */}
      <button
        className="btn mb-4 shadow-sm"
        style={{ 
          background: 'linear-gradient(135deg, #f8d4d8 0%, #f8b4c0 100%)', 
          color: 'white',
          border: 'none',
          borderRadius: '10px',
          padding: '12px 30px',
          fontWeight: '600'
        }}
        onClick={() => (window.location.href = '/admin/agregar-usuario')}
      >
        <i className="fas fa-user-plus me-2"></i>Agregar Usuario
      </button>

      {mostrarFormulario ? (
        <FormularioEdicion
          usuario={usuarioSeleccionado}
          onCerrar={handleCerrarFormulario}
        />
      ) : (
        <div className="table-responsive">
          <table className="table table-hover" style={{ borderRadius: '10px', overflow: 'hidden', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
            <thead style={{ background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', color: '#2c3e50' }}>
              <tr>
                <th style={{ padding: '15px', fontWeight: '600' }}>Nombre</th>
                <th style={{ padding: '15px', fontWeight: '600' }}>Email</th>
                <th style={{ padding: '15px', fontWeight: '600' }}>Rol</th>
                <th style={{ padding: '15px', fontWeight: '600' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((usuario) => (
                <tr key={usuario.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                  <td style={{ padding: '15px', verticalAlign: 'middle' }}>
                    <i className="fas fa-user-circle me-2" style={{ color: '#667eea' }}></i>
                    {usuario.nombre}
                  </td>
                  <td style={{ padding: '15px', verticalAlign: 'middle', color: '#6c757d' }}>{usuario.email}</td>
                  <td style={{ padding: '15px', verticalAlign: 'middle' }}>
                    <span className={`badge ${usuario.rol === 'Administrador' ? 'bg-warning' : 'bg-info'}`} style={{ padding: '6px 15px', borderRadius: '20px' }}>
                      {usuario.rol}
                    </span>
                  </td>
                  <td style={{ padding: '15px', verticalAlign: 'middle' }}>
                    <button
                      className="btn btn-sm me-2 shadow-sm"
                      style={{ background: '#667eea', color: 'white', border: 'none', borderRadius: '8px', padding: '8px 15px' }}
                      onClick={() => handleEditarUsuario(usuario)}
                    >
                      <i className="fas fa-edit me-1"></i>Editar
                    </button>
                    <button
                      className="btn btn-sm shadow-sm"
                      style={{ background: '#f56565', color: 'white', border: 'none', borderRadius: '8px', padding: '8px 15px' }}
                      onClick={() => handleEliminarUsuario(usuario.id)}
                    >
                      <i className="fas fa-trash me-1"></i>Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function FormularioEdicion({ usuario, onCerrar }) {
  const [nombre, setNombre] = useState(usuario?.nombre || '');
  const [email, setEmail] = useState(usuario?.email || '');
  const [rol, setRol] = useState(usuario?.rol || '');

  const handleGuardar = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem('token'); // Obtén el token desde localStorage
      await axios.put(`${config.backendUrl}/admin/usuarios/${usuario.id}`, {
        nombre,
        email,
        rol,
      }, {
        headers: {
          Authorization: `Bearer ${token}` // Agrega el token a los encabezados
        }
      });
      toast.success('Usuario actualizado con éxito.');
      onCerrar(); // Cerrar formulario
    } catch (error) {
      console.error('Error al actualizar usuario:', error);
      toast.error('Hubo un problema al actualizar el usuario.');
    }
  };

  return (
    <div className="mt-4">
      <h3 className="text-center">Editar Usuario</h3>
      <form onSubmit={handleGuardar}>
        <div className="mb-3">
          <label className="form-label">Nombre</label>
          <input
            type="text"
            className="form-control"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Rol</label>
          <select
            className="form-select"
            value={rol}
            onChange={(e) => setRol(e.target.value)}
            required
          >
            <option value="Cliente">Cliente</option>
            <option value="Administrador">Administrador</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary me-2">
          Guardar
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onCerrar}
        >
          Cancelar
        </button>
      </form>
    </div>
  );
}

export default GestionUsuariosAll;