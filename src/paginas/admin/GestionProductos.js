import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import config from '../../config';
function GestionProductos() {
  const [productos, setProductos] = useState([]);
  const [productoSeleccionado, setProductoSeleccionado] = useState(null); // Para editar
  const [mostrarFormulario, setMostrarFormulario] = useState(false); // Controlar visibilidad del formulario

  useEffect(() => {
    fetchProductos();
  }, []);

  const fetchProductos = async () => {
    try {
      const response = await axios.get(`${config.backendUrl}/productos`);
      setProductos(response.data);
    } catch (error) {
      console.error('Error al obtener productos:', error);
    }
  };

  const handleEditarProducto = (producto) => {
    setProductoSeleccionado(producto);
    setMostrarFormulario(true); // Mostrar formulario de edición
  };

  const handleEliminarProducto = async (id) => {
    try {
      await axios.delete(`${config.backendUrl}/productos/${id}`);
      toast.success('Producto eliminado con éxito.');
      fetchProductos(); // Actualiza la lista
    } catch (error) {
      console.error('Error al eliminar producto:', error);
      toast.error('Hubo un problema al eliminar el producto.');
    }
  };

  const handleCerrarFormulario = () => {
    setProductoSeleccionado(null);
    setMostrarFormulario(false);
    fetchProductos(); // Actualiza la lista después de agregar/editar
  };

  return (
    <div className="container mt-5">
      <div className="mb-4">
        <h2 className="text-center mb-2" style={{ fontWeight: '700', color: '#4a4a4a' }}>
          <i className="fas fa-box-open me-2" style={{ color: '#d4a5a5' }}></i>
          Gestión de Productos
        </h2>
        <p className="text-center text-muted">Administra tu catálogo de productos</p>
      </div>

      {/* Botón para ir a la página de agregar productos */}
      <button
        className="btn mb-4 shadow-sm"
        style={{ 
          background: 'linear-gradient(135deg, #d4a5a5 0%, #c9a1a1 100%)', 
          color: 'white',
          border: 'none',
          borderRadius: '10px',
          padding: '12px 30px',
          fontWeight: '600'
        }}
        onClick={() => (window.location.href = '/admin/agregar-producto')}
      >
        <i className="fas fa-plus me-2"></i>Agregar Producto
      </button>

      {mostrarFormulario ? (
        <FormularioEdicion
          producto={productoSeleccionado}
          onCerrar={handleCerrarFormulario}
        />
      ) : (
        <div className="table-responsive">
          <table className="table table-hover" style={{ borderRadius: '10px', overflow: 'hidden', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
            <thead style={{ background: 'linear-gradient(135deg, #faf9f6 0%, #f5e6e8 100%)', color: '#4a4a4a' }}>
              <tr>
                <th style={{ padding: '15px', fontWeight: '600' }}>Nombre</th>
                <th style={{ padding: '15px', fontWeight: '600' }}>Precio</th>
                <th style={{ padding: '15px', fontWeight: '600' }}>Categoría</th>
                <th style={{ padding: '15px', fontWeight: '600' }}>Stock</th>
                <th style={{ padding: '15px', fontWeight: '600' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((producto) => (
                <tr key={producto.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                  <td style={{ padding: '15px', verticalAlign: 'middle' }}>{producto.nombre}</td>
                  <td style={{ padding: '15px', verticalAlign: 'middle', fontWeight: '600', color: '#667eea' }}>${producto.precio}</td>
                  <td style={{ padding: '15px', verticalAlign: 'middle' }}>
                    <span className="badge" style={{ background: '#f0f4ff', color: '#667eea', padding: '6px 12px', borderRadius: '20px' }}>
                      {producto.categoria}
                    </span>
                  </td>
                  <td style={{ padding: '15px', verticalAlign: 'middle' }}>
                    <span className={`badge ${producto.stock > 10 ? 'bg-success' : producto.stock > 0 ? 'bg-warning' : 'bg-danger'}`}>
                      {producto.stock}
                    </span>
                  </td>
                  <td style={{ padding: '15px', verticalAlign: 'middle' }}>
                    <button
                      className="btn btn-sm me-2 shadow-sm"
                      style={{ background: '#667eea', color: 'white', border: 'none', borderRadius: '8px', padding: '8px 15px' }}
                      onClick={() => handleEditarProducto(producto)}
                    >
                      <i className="fas fa-edit me-1"></i>Editar
                    </button>
                    <button
                      className="btn btn-sm shadow-sm"
                      style={{ background: '#f56565', color: 'white', border: 'none', borderRadius: '8px', padding: '8px 15px' }}
                      onClick={() => handleEliminarProducto(producto.id)}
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

function FormularioEdicion({ producto, onCerrar }) {
  const [nombre, setNombre] = useState(producto?.nombre || '');
  const [descripcion, setDescripcion] = useState(producto?.descripcion || '');
  const [precio, setPrecio] = useState(producto?.precio || '');
  const [categoria, setCategoria] = useState(producto?.categoria || '');
  const [stock, setStock] = useState(producto?.stock || '');

  const handleGuardar = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem('token');
      await axios.put(`${config.backendUrl}/productos/${producto.id}`, {
        nombre,
        descripcion,
        precio,
        categoria,
        stock,
      }, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      toast.success('Producto actualizado con éxito.');
      onCerrar(); // Cerrar formulario
    } catch (error) {
      console.error('Error al actualizar producto:', error);
      toast.error('Hubo un problema al actualizar el producto.');
    }
  };

  return (
    <div className="mt-4">
      <h3 className="text-center">Editar Producto</h3>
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
          <label className="form-label">Descripción</label>
          <textarea
            className="form-control"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Precio</label>
          <input
            type="number"
            className="form-control"
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Categoría</label>
          <input
            type="text"
            className="form-control"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Stock</label>
          <input
            type="number"
            className="form-control"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            required
          />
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

export default GestionProductos;
