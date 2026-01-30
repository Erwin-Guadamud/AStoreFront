import React, { useState } from 'react';
import axios from 'axios';
import config from '../../config';

function AgregarProducto() {
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    precio: '',
    categoria: '',
    imagen: null,
    stock: '', // Agregar stock al formulario
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, imagen: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append('nombre', formData.nombre);
    data.append('descripcion', formData.descripcion);
    data.append('precio', formData.precio);
    data.append('categoria', formData.categoria);
    data.append('imagen', formData.imagen);
    data.append('stock', formData.stock); // Agregar el stock

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(`${config.backendUrl}/productos`, data, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      console.log('Producto creado:', response.data);
      alert('Producto agregado exitosamente');
      setFormData({
        nombre: '',
        descripcion: '',
        precio: '',
        categoria: '',
        imagen: null,
        stock: '',
      });
    } catch (error) {
      console.error('Error al agregar producto:', error);
      alert('Error al agregar producto');
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm" style={{ borderRadius: '15px', border: 'none' }}>
            <div className="card-header" style={{ background: 'linear-gradient(135deg, #d4a5a5 0%, #c9a1a1 100%)', borderRadius: '15px 15px 0 0', padding: '25px' }}>
              <h2 className="mb-0 text-white text-center">
                <i className="fas fa-plus-circle me-2"></i>
                Agregar Producto
              </h2>
            </div>
            <div className="card-body" style={{ padding: '30px' }}>
              <form onSubmit={handleSubmit} encType="multipart/form-data">
                <div className="mb-4">
                  <label className="form-label" style={{ fontWeight: '600', color: '#4a4a4a' }}>
                    <i className="fas fa-tag me-2" style={{ color: '#d4a5a5' }}></i>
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
                    <i className="fas fa-align-left me-2" style={{ color: '#667eea' }}></i>
                    Descripción
                  </label>
                  <textarea
                    name="descripcion"
                    className="form-control"
                    style={{ borderRadius: '10px', padding: '12px', border: '2px solid #e8e8e8' }}
                    rows="4"
                    value={formData.descripcion}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                <div className="row">
                  <div className="col-md-6 mb-4">
                    <label className="form-label" style={{ fontWeight: '600', color: '#2c3e50' }}>
                      <i className="fas fa-dollar-sign me-2" style={{ color: '#48bb78' }}></i>
                      Precio
                    </label>
                    <input
                      type="number"
                      name="precio"
                      className="form-control"
                      style={{ borderRadius: '10px', padding: '12px', border: '2px solid #e8e8e8' }}
                      value={formData.precio}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-4">
                    <label className="form-label" style={{ fontWeight: '600', color: '#2c3e50' }}>
                      <i className="fas fa-boxes me-2" style={{ color: '#f6ad55' }}></i>
                      Stock
                    </label>
                    <input
                      type="number"
                      name="stock"
                      className="form-control"
                      style={{ borderRadius: '10px', padding: '12px', border: '2px solid #e8e8e8' }}
                      value={formData.stock}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="form-label" style={{ fontWeight: '600', color: '#2c3e50' }}>
                    <i className="fas fa-list me-2" style={{ color: '#667eea' }}></i>
                    Categoría
                  </label>
                  <select
                    name="categoria"
                    className="form-select"
                    style={{ borderRadius: '10px', padding: '12px', border: '2px solid #e8e8e8' }}
                    value={formData.categoria}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Selecciona una categoría</option>
                    <option value="Hombre">Hombre</option>
                    <option value="Mujer">Mujer</option>
                    <option value="Niños">Niños</option>
                    <option value="Niñas">Niñas</option>
                  </select>
                </div>
                <div className="mb-4">
                  <label className="form-label" style={{ fontWeight: '600', color: '#2c3e50' }}>
                    <i className="fas fa-image me-2" style={{ color: '#667eea' }}></i>
                    Imagen
                  </label>
                  <input
                    type="file"
                    name="imagen"
                    className="form-control"
                    style={{ borderRadius: '10px', padding: '12px', border: '2px solid #e8e8e8' }}
                    accept="image/*"
                    onChange={handleFileChange}
                    required
                  />
                </div>
                <button 
                  type="submit" 
                  className="btn w-100 shadow-sm"
                  style={{ 
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
                    color: 'white',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '15px',
                    fontWeight: '600',
                    fontSize: '16px'
                  }}
                >
                  <i className="fas fa-check me-2"></i>
                  Agregar Producto
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AgregarProducto;
