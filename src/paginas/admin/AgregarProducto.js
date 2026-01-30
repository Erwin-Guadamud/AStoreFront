import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import config from '../../config';

function AgregarProducto() {
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    precio: '',
    categoria: '',
    imagenUrl: '',
    stock: '',
  });
  const [metodoImagen, setMetodoImagen] = useState('url'); // 'url' o 'archivo'
  const [archivoImagen, setArchivoImagen] = useState(null);
  const [subiendoImagen, setSubiendoImagen] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleArchivoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB máximo
        toast.error('La imagen no debe superar 5MB');
        return;
      }
      setArchivoImagen(file);
    }
  };

  const subirImagenAImgBB = async (file) => {
    const formData = new FormData();
    formData.append('image', file);
    
    try {
      setSubiendoImagen(true);
      // API key de ImgBB
      const apiKey = '0683a3caff27052982fa97f230be7b72';
      const response = await axios.post(
        `https://api.imgbb.com/1/upload?key=${apiKey}`,
        formData
      );
      setSubiendoImagen(false);
      return response.data.data.url;
    } catch (error) {
      setSubiendoImagen(false);
      console.error('Error al subir imagen:', error);
      toast.error('Error al subir la imagen. Intenta con una URL directa.');
      return null;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let imagenUrlFinal = formData.imagenUrl;

    // Si se seleccionó archivo, subirlo primero
    if (metodoImagen === 'archivo' && archivoImagen) {
      imagenUrlFinal = await subirImagenAImgBB(archivoImagen);
      if (!imagenUrlFinal) return; // Si falla la subida, no continuar
    }

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(`${config.backendUrl}/productos`, {
        ...formData,
        imagenUrl: imagenUrlFinal
      }, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      console.log('Producto creado:', response.data);
      toast.success('Producto agregado exitosamente');
      setFormData({
        nombre: '',
        descripcion: '',
        precio: '',
        categoria: '',
        imagenUrl: '',
        stock: '',
      });
      setArchivoImagen(null);
    } catch (error) {
      console.error('Error al agregar producto:', error);
      toast.error('Error al agregar producto');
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
                
                {/* Selector de método de imagen */}
                <div className="mb-4">
                  <label className="form-label" style={{ fontWeight: '600', color: '#2c3e50' }}>
                    <i className="fas fa-image me-2" style={{ color: '#667eea' }}></i>
                    Método de Imagen
                  </label>
                  <div className="btn-group w-100" role="group">
                    <button
                      type="button"
                      className={`btn ${metodoImagen === 'url' ? 'btn-primary' : 'btn-outline-primary'}`}
                      style={{ 
                        borderRadius: '10px 0 0 10px',
                        padding: '12px',
                        fontWeight: '600'
                      }}
                      onClick={() => setMetodoImagen('url')}
                    >
                      <i className="fas fa-link me-2"></i>
                      URL
                    </button>
                    <button
                      type="button"
                      className={`btn ${metodoImagen === 'archivo' ? 'btn-primary' : 'btn-outline-primary'}`}
                      style={{ 
                        borderRadius: '0 10px 10px 0',
                        padding: '12px',
                        fontWeight: '600'
                      }}
                      onClick={() => setMetodoImagen('archivo')}
                    >
                      <i className="fas fa-upload me-2"></i>
                      Subir Archivo
                    </button>
                  </div>
                </div>

                {/* Campo de URL o Archivo según selección */}
                {metodoImagen === 'url' ? (
                  <div className="mb-4">
                    <label className="form-label" style={{ fontWeight: '600', color: '#2c3e50' }}>
                      <i className="fas fa-link me-2" style={{ color: '#667eea' }}></i>
                      URL de Imagen
                    </label>
                    <input
                      type="text"
                      name="imagenUrl"
                      className="form-control"
                      style={{ borderRadius: '10px', padding: '12px', border: '2px solid #e8e8e8' }}
                      placeholder="https://ejemplo.com/imagen.jpg"
                      value={formData.imagenUrl}
                      onChange={handleChange}
                      required={metodoImagen === 'url'}
                    />
                    <small className="text-muted">Ingresa la URL completa de la imagen (debe empezar con https://)</small>
                  </div>
                ) : (
                  <div className="mb-4">
                    <label className="form-label" style={{ fontWeight: '600', color: '#2c3e50' }}>
                      <i className="fas fa-upload me-2" style={{ color: '#667eea' }}></i>
                      Seleccionar Imagen
                    </label>
                    <input
                      type="file"
                      className="form-control"
                      style={{ borderRadius: '10px', padding: '12px', border: '2px solid #e8e8e8' }}
                      accept="image/*"
                      onChange={handleArchivoChange}
                      required={metodoImagen === 'archivo'}
                    />
                    <small className="text-muted">Formatos permitidos: JPG, PNG, GIF (máximo 5MB)</small>
                    {archivoImagen && (
                      <div className="mt-2">
                        <img 
                          src={URL.createObjectURL(archivoImagen)} 
                          alt="Vista previa" 
                          style={{ maxWidth: '200px', borderRadius: '10px', marginTop: '10px' }}
                        />
                      </div>
                    )}
                  </div>
                )}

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
                  disabled={subiendoImagen}
                >
                  {subiendoImagen ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                      Subiendo imagen...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-check me-2"></i>
                      Agregar Producto
                    </>
                  )}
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
