import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { agregarAlCarrito } from '../../redux/carritoSlice';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Footer from '../../Componentes/Footer';
import config from '../../config';
function ListaProductos() {
  const [productos, setProductos] = useState([]);
  const [categoriaActual, setCategoriaActual] = useState('Todas las Categorías'); // Estado para el título
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProductos = async () => {
      try {
        const categoriaParam = searchParams.get('categoria');
        const url = categoriaParam
          ? `${config.backendUrl}/productos/categoria/${encodeURIComponent(categoriaParam)}`
          : `${config.backendUrl}/productos/`;
        const response = await axios.get(url);
        setProductos(response.data);

        // Cambiar el título según la categoría
        if (!categoriaParam || categoriaParam === '') {
          setCategoriaActual('Todas las Categorías');
        } else {
          setCategoriaActual(`Categoría ${categoriaParam}`);
        }
      } catch (error) {
        console.error('Error al obtener productos:', error);
      }
    };

    fetchProductos();
  }, [searchParams]);

  const handleAgregarAlCarrito = async (producto) => {
    if (producto.stock > 0) {
      try {
        dispatch(
          agregarAlCarrito({
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: 1,
          })
        );

        toast.success(`Producto "${producto.nombre}" agregado al carrito.`);
      } catch (error) {
        console.error('Error al agregar al carrito:', error);
        toast.error('Hubo un problema al agregar el producto al carrito.');
      }
    } else {
      toast.warning(`El producto "${producto.nombre}" está agotado.`);
    }
  };

  const handleCategoriaClick = (categoria) => {
    navigate(`/productos?categoria=${categoria}`);
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <div className="container mt-5 flex-grow-1">
        <div className="text-center mb-5">
          <h1 className="mb-3" style={{ fontWeight: '700', color: '#4a4a4a' }}>
            <i className="fas fa-shopping-bag me-2" style={{ color: '#d4a5a5' }}></i>
            {categoriaActual}
          </h1>
          <p className="text-muted">Encuentra exactamente lo que buscas</p>
        </div>

        {/* Botones de Categorías */}
        <div className="d-flex flex-wrap justify-content-center gap-3 mb-5">
          <button
            className="btn shadow-sm"
            style={{ background: 'linear-gradient(135deg, #a8a8a8 0%, #8b8b8b 100%)', color: 'white', border: 'none', borderRadius: '25px', padding: '12px 30px', fontWeight: '600' }}
            onClick={() => handleCategoriaClick('')}
          >
            <i className="fas fa-th me-2"></i>Todas
          </button>
          <button
            className="btn shadow-sm"
            style={{ background: 'linear-gradient(135deg, #d4a5a5 0%, #c9a1a1 100%)', color: 'white', border: 'none', borderRadius: '25px', padding: '12px 30px', fontWeight: '600' }}
            onClick={() => handleCategoriaClick('Hombre')}
          >
            <i className="fas fa-male me-2"></i>Hombre
          </button>
          <button
            className="btn shadow-sm"
            style={{ background: 'linear-gradient(135deg, #e8c5a4 0%, #d4af88 100%)', color: 'white', border: 'none', borderRadius: '25px', padding: '12px 30px', fontWeight: '600' }}
            onClick={() => handleCategoriaClick('Mujer')}
          >
            <i className="fas fa-female me-2"></i>Mujer
          </button>
          <button
            className="btn shadow-sm"
            style={{ background: 'linear-gradient(135deg, #b8d4e8 0%, #a8c5d4 100%)', color: 'white', border: 'none', borderRadius: '25px', padding: '12px 30px', fontWeight: '600' }}
            onClick={() => handleCategoriaClick('Niños')}
          >
            <i className="fas fa-child me-2"></i>Niños
          </button>
          <button
            className="btn shadow-sm"
            style={{ background: 'linear-gradient(135deg, #f8d4d8 0%, #f8b4c0 100%)', color: 'white', border: 'none', borderRadius: '25px', padding: '12px 30px', fontWeight: '600' }}
            onClick={() => handleCategoriaClick('Niñas')}
          >
            <i className="fas fa-child me-2"></i>Niñas
          </button>
        </div>

        {/* Lista de productos */}
        <div className="row g-4">
          {productos.length > 0 ? (
            productos.map((producto) => (
              <div key={producto.id} className="col-md-4 mb-4">
                <div className="card h-100 shadow-sm hover-card" style={{ borderRadius: '15px', border: 'none', overflow: 'hidden', transition: 'transform 0.3s' }}>
                  <div style={{ position: 'relative', overflow: 'hidden' }}>
                    <img
                      src={producto.imagenUrl}
                      alt={producto.nombre}
                      className="card-img-top"
                      style={{ height: '280px', objectFit: 'cover', transition: 'transform 0.3s' }}
                      onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                      onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    />
                    {producto.stock === 0 && (
                      <div style={{ position: 'absolute', top: '15px', right: '15px', background: '#e89da0', color: 'white', padding: '8px 20px', borderRadius: '25px', fontWeight: '700', fontSize: '0.9rem' }}>
                        <i className="fas fa-times-circle me-2"></i>Agotado
                      </div>
                    )}
                  </div>
                  <div className="card-body" style={{ padding: '25px' }}>
                    <h5 className="card-title mb-3" style={{ fontWeight: '700', color: '#4a4a4a', fontSize: '1.2rem' }}>{producto.nombre}</h5>
                    <p className="card-text text-muted mb-3" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>{producto.descripcion}</p>
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <div>
                        <span className="text-muted d-block" style={{ fontSize: '0.85rem' }}>Precio</span>
                        <span style={{ fontSize: '1.8rem', fontWeight: '800', color: '#c9a581' }}>
                          ${producto.precio}
                        </span>
                      </div>
                      <div className="text-end">
                        <span className="text-muted d-block" style={{ fontSize: '0.85rem' }}>Disponible</span>
                        <span className={`badge ${producto.stock > 10 ? 'bg-success' : producto.stock > 0 ? 'bg-warning' : 'bg-danger'}`} style={{ padding: '8px 15px', borderRadius: '20px', fontSize: '0.9rem' }}>
                          {producto.stock > 0 ? `${producto.stock} unidades` : 'Agotado'}
                        </span>
                      </div>
                    </div>
                    <button
                      className="btn w-100 shadow-sm"
                      style={{ 
                        background: producto.stock === 0 ? '#e2e8f0' : 'linear-gradient(135deg, #d4a5a5 0%, #c9a1a1 100%)',
                        color: producto.stock === 0 ? '#a0aec0' : 'white',
                        border: 'none',
                        borderRadius: '12px',
                        padding: '14px',
                        fontWeight: '700',
                        fontSize: '1rem',
                        cursor: producto.stock === 0 ? 'not-allowed' : 'pointer',
                        transition: 'all 0.3s'
                      }}
                      onClick={() => handleAgregarAlCarrito(producto)}
                      disabled={producto.stock === 0}
                    >
                      <i className={`fas ${producto.stock > 0 ? 'fa-cart-plus' : 'fa-ban'} me-2`}></i>
                      {producto.stock > 0 ? 'Agregar al Carrito' : 'No Disponible'}
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12">
              <div className="text-center p-5" style={{ background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', borderRadius: '20px' }}>
                <i className="fas fa-box-open fa-5x mb-4" style={{ color: '#cbd5e0' }}></i>
                <h4 className="mb-3" style={{ color: '#2c3e50', fontWeight: '700' }}>No hay productos disponibles en esta categoría</h4>
                <p className="text-muted mb-4" style={{ fontSize: '1.1rem' }}>
                  Estamos trabajando para agregar más productos en esta sección pronto. ¡Mantén atento!
                </p>
                <button 
                  className="btn shadow-sm" 
                  style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', border: 'none', borderRadius: '25px', padding: '12px 30px', fontWeight: '600' }}
                  onClick={() => handleCategoriaClick('')}
                >
                  <i className="fas fa-arrow-left me-2"></i>Ver Todos los Productos
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      
      <style jsx>{`
        .hover-card:hover {
          transform: translateY(-10px) !important;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15) !important;
        }
      `}</style>
      
      <Footer />
    </div>
  );
}

export default ListaProductos;
