import React, { useState, useEffect } from 'react';
import axios from 'axios';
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
      alert('Producto eliminado con éxito.');
      fetchProductos(); // Actualiza la lista
    } catch (error) {
      console.error('Error al eliminar producto:', error);
      alert('Hubo un problema al eliminar el producto.');
    }
  };

  const handleCerrarFormulario = () => {
    setProductoSeleccionado(null);
    setMostrarFormulario(false);
    fetchProductos(); // Actualiza la lista después de agregar/editar
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Gestión de Productos</h2>

      {/* Botón para ir a la página de agregar productos */}
      <button
        className="btn btn-success mb-3"
        onClick={() => (window.location.href = '/admin/agregar-producto')}
      >
        Agregar Producto
      </button>

      {mostrarFormulario ? (
        <FormularioEdicion
          producto={productoSeleccionado}
          onCerrar={handleCerrarFormulario}
        />
      ) : (
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Categoría</th>
              <th>Stock</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((producto) => (
              <tr key={producto.id}>
                <td>{producto.nombre}</td>
                <td>${producto.precio}</td>
                <td>{producto.categoria}</td>
                <td>{producto.stock}</td>
                <td>
                  <button
                    className="btn btn-primary me-2"
                    onClick={() => handleEditarProducto(producto)}
                  >
                    Editar
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleEliminarProducto(producto.id)}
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

function FormularioEdicion({ producto, onCerrar }) {
  const [nombre, setNombre] = useState(producto?.nombre || '');
  const [descripcion, setDescripcion] = useState(producto?.descripcion || '');
  const [precio, setPrecio] = useState(producto?.precio || '');
  const [categoria, setCategoria] = useState(producto?.categoria || '');
  const [stock, setStock] = useState(producto?.stock || '');

  const handleGuardar = async (e) => {
    e.preventDefault();

    try {
      await axios.put(`http://localhost:5000/api/productos/${producto.id}`, {
        nombre,
        descripcion,
        precio,
        categoria,
        stock,
      });
      alert('Producto actualizado con éxito.');
      onCerrar(); // Cerrar formulario
    } catch (error) {
      console.error('Error al actualizar producto:', error);
      alert('Hubo un problema al actualizar el producto.');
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
