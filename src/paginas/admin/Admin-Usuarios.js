import React, { useState, useEffect } from 'react';
import axios from 'axios';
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
      alert('Usuario eliminado con éxito.');
      fetchUsuarios(); // Actualiza la lista
    } catch (error) {
      console.error('Error al eliminar usuario:', error);
      alert('Hubo un problema al eliminar el usuario.');
    }
  };

  const handleCerrarFormulario = () => {
    setUsuarioSeleccionado(null);
    setMostrarFormulario(false);
    fetchUsuarios(); // Actualiza la lista después de agregar/editar
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Gestión de Usuarios</h2>

      {/* Botón para ir a la página de agregar usuarios */}
      <button
        className="btn btn-success mb-3"
        onClick={() => (window.location.href = '/admin/agregar-usuario')}
      >
        Agregar Usuario
      </button>

      {mostrarFormulario ? (
        <FormularioEdicion
          usuario={usuarioSeleccionado}
          onCerrar={handleCerrarFormulario}
        />
      ) : (
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Email</th>
              <th>Rol</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((usuario) => (
              <tr key={usuario.id}>
                <td>{usuario.nombre}</td>
                <td>{usuario.email}</td>
                <td>{usuario.rol}</td>
                <td>
                  <button
                    className="btn btn-primary me-2"
                    onClick={() => handleEditarUsuario(usuario)}
                  >
                    Editar
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleEliminarUsuario(usuario.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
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
      await axios.put(`${config.backendUrl}/api/usuarios/${usuario.id}`, {
        nombre,
        email,
        rol,
      }, {
        headers: {
          Authorization: `Bearer ${token}` // Agrega el token a los encabezados
        }
      });
      alert('Usuario actualizado con éxito.');
      onCerrar(); // Cerrar formulario
    } catch (error) {
      console.error('Error al actualizar usuario:', error);
      alert('Hubo un problema al actualizar el usuario.');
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