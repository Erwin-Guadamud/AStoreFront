import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { agregarAlCarrito } from '../../redux/carritoSlice';
import { useNavigate } from 'react-router-dom'; // Importar useNavigate
import { toast } from 'react-toastify';
import Footer from '../../Componentes/Footer';
import config from '../../config';
function HomePage() {
  const [productosDestacados, setProductosDestacados] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate(); // Hook para la navegación

  useEffect(() => {
    const fetchProductosDestacados = async () => {
      try {
        const response = await axios.get(`${config.backendUrl}/productos`);
        setProductosDestacados(response.data);
      } catch (error) {
        console.error('Error al obtener productos destacados:', error);
      }
    };

    fetchProductosDestacados();
  }, []);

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

  const handleNavigateToCategory = (categoria) => {
    navigate(`/productos?categoria=${categoria}`); // Redirige a ListaProductos con la categoría como parámetro
  };

  return (
    <div>
      {/* Sección de bienvenida */}
      <div style={{ background: 'linear-gradient(135deg, #f5e6e8 0%, #d4a5a5 100%)', color: '#4a4a4a' }} className="text-center py-4 py-md-5">
        <div className="container px-3">
          <h1 className="display-4 display-md-1 mb-3 mb-md-4" style={{ fontWeight: '700', textShadow: '1px 1px 2px rgba(0,0,0,0.1)', fontSize: 'clamp(2rem, 8vw, 4rem)' }}>
            <i className="fas fa-star me-2" style={{ color: '#d4af88' }}></i>
            ¡Bienvenidos a Ashley Boutique!
            <i className="fas fa-star ms-2" style={{ color: '#d4af88' }}></i>
          </h1>
          <p className="lead mt-3 mt-md-4 px-2" style={{ fontSize: 'clamp(1rem, 3vw, 1.3rem)', lineHeight: '1.6' }}>
            Explora nuestra colección única de moda para todas las temporadas.
            Productos exclusivos con los mejores precios.
          </p>
          <a href="#productos" className="btn btn-lg mt-3 mt-md-4 shadow" style={{ background: '#d4a5a5', color: 'white', border: 'none', borderRadius: '25px', padding: 'clamp(12px, 2vw, 15px) clamp(25px, 5vw, 40px)', fontWeight: '600', fontSize: 'clamp(0.9rem, 2vw, 1.1rem)' }}>
            <i className="fas fa-arrow-down me-2"></i>
            Ver Productos
          </a>
        </div>
      </div>

      {/* Sección de categorías destacadas */}
      <div className="container mt-4 mt-md-5 px-3">
        <div className="text-center mb-4 mb-md-5">
          <h2 className="mb-3" style={{ fontWeight: '700', color: '#4a4a4a', fontSize: 'clamp(1.5rem, 4vw, 2rem)' }}>
            <i className="fas fa-th-large me-2" style={{ color: '#d4a5a5' }}></i>
            Descubre nuestras Categorías
          </h2>
          <p className="text-muted" style={{ fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}>Encuentra el estilo perfecto para cada momento</p>
        </div>
        <div className="row g-3 g-md-4">
          <div className="col-6 col-md-3">
            <div
              className="card text-center shadow-sm hover-card"
              onClick={() => handleNavigateToCategory('Hombre')}
              style={{ cursor: 'pointer', borderRadius: '15px', border: 'none', overflow: 'hidden', transition: 'transform 0.3s, box-shadow 0.3s', height: '100%' }}
            >
              <img
                src="https://i.pinimg.com/550x/b6/c1/87/b6c187a41f26ce3a29012f271ab820e2.jpg"
                alt="Hombre"
                className="card-img-top"
                style={{ height: 'clamp(150px, 30vw, 250px)', objectFit: 'cover' }}
              />
              <div className="card-body d-flex flex-column justify-content-between" style={{ padding: 'clamp(10px, 3vw, 20px)' }}>
                <h5 className="card-title mb-2" style={{ fontWeight: '700', color: '#4a4a4a', fontSize: 'clamp(0.9rem, 2.5vw, 1.25rem)' }}>
                  <i className="fas fa-male me-2" style={{ color: '#d4a5a5' }}></i>
                  Hombre
                </h5>
                <p className="card-text text-muted d-none d-md-block" style={{ fontSize: 'clamp(0.8rem, 1.5vw, 1rem)' }}>Estilo y elegancia para cada ocasión</p>
              </div>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div
              className="card text-center shadow-sm hover-card"
              onClick={() => handleNavigateToCategory('Mujer')}
              style={{ cursor: 'pointer', borderRadius: '15px', border: 'none', overflow: 'hidden', transition: 'transform 0.3s, box-shadow 0.3s', height: '100%' }}
            >
              <img
                src="https://s.alicdn.com/@sc04/kf/Hf8f9a45db22a47c49cb5aa3d61536a0an.jpg_720x720q50.jpg"
                alt="Mujer"
                className="card-img-top"
                style={{ height: 'clamp(150px, 30vw, 250px)', objectFit: 'cover' }}
              />
              <div className="card-body d-flex flex-column justify-content-between" style={{ padding: 'clamp(10px, 3vw, 20px)' }}>
                <h5 className="card-title mb-2" style={{ fontWeight: '700', color: '#4a4a4a', fontSize: 'clamp(0.9rem, 2.5vw, 1.25rem)' }}>
                  <i className="fas fa-female me-2" style={{ color: '#e8c5a4' }}></i>
                  Mujer
                </h5>
                <p className="card-text text-muted d-none d-md-block" style={{ fontSize: 'clamp(0.8rem, 1.5vw, 1rem)' }}>Moda exclusiva y moderna para mujeres.</p>
              </div>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div
              className="card text-center shadow-sm hover-card"
              onClick={() => handleNavigateToCategory('Niños')}
              style={{ cursor: 'pointer', borderRadius: '15px', border: 'none', overflow: 'hidden', transition: 'transform 0.3s, box-shadow 0.3s', height: '100%' }}
            >
              <img
                src="https://www.yosilose.com/wp-content/uploads/2024/05/mamutconcepts5.jpg"
                alt="Niños"
                className="card-img-top"
                style={{ height: 'clamp(150px, 30vw, 250px)', objectFit: 'cover' }}
              />
              <div className="card-body d-flex flex-column justify-content-between" style={{ padding: 'clamp(10px, 3vw, 20px)' }}>
                <h5 className="card-title mb-2" style={{ fontWeight: '700', color: '#4a4a4a', fontSize: 'clamp(0.9rem, 2.5vw, 1.25rem)' }}>
                  <i className="fas fa-child me-2" style={{ color: '#b8d4e8' }}></i>
                  Niños
                </h5>
                <p className="card-text text-muted d-none d-md-block" style={{ fontSize: 'clamp(0.8rem, 1.5vw, 1rem)' }}>Ropa cómoda y colorida para los más pequeños.</p>
              </div>
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div
              className="card text-center shadow-sm hover-card"
              onClick={() => handleNavigateToCategory('Niñas')}
              style={{ cursor: 'pointer', borderRadius: '15px', border: 'none', overflow: 'hidden', transition: 'transform 0.3s, box-shadow 0.3s', height: '100%' }}
            >
              <img
                src="https://previews.123rf.com/images/prometeus/prometeus1703/prometeus170300336/73428196-dos-ni%C3%B1as-lindas-en-alineadas-hermosas-que-presentan-en-la-ventana-de-la-tienda-de-ropa-para-ni%C3%B1os.jpg"
                alt="Niñas"
                className="card-img-top"
                style={{ height: 'clamp(150px, 30vw, 250px)', objectFit: 'cover' }}
              />
              <div className="card-body d-flex flex-column justify-content-between" style={{ padding: 'clamp(10px, 3vw, 20px)' }}>
                <h5 className="card-title mb-2" style={{ fontWeight: '700', color: '#4a4a4a', fontSize: 'clamp(0.9rem, 2.5vw, 1.25rem)' }}>
                  <i className="fas fa-child me-2" style={{ color: '#f8b4c0' }}></i>
                  Niñas
                </h5>
                <p className="card-text text-muted d-none d-md-block" style={{ fontSize: 'clamp(0.8rem, 1.5vw, 1rem)' }}>Vestidos y más para las pequeñas fashionistas.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sección de productos destacados */}
      <div className="container mt-4 mt-md-5 mb-4 mb-md-5 px-3" id="productos">
        <div className="text-center mb-4 mb-md-5">
          <h2 className="mb-3" style={{ fontWeight: '700', color: '#4a4a4a', fontSize: 'clamp(1.5rem, 4vw, 2rem)' }}>
            <i className="fas fa-fire me-2" style={{ color: '#d4af88' }}></i>
            Productos Más Vendidos
          </h2>
          <p className="text-muted" style={{ fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}>Los favoritos de nuestros clientes</p>
        </div>
        <div className="row g-3 g-md-4">
          {productosDestacados.length > 0 ? (
            productosDestacados.map((producto) => (
              <div key={producto.id} className="col-6 col-md-3 mb-3 mb-md-4">
                <div className="card h-100 shadow-sm hover-card" style={{ borderRadius: '15px', border: 'none', overflow: 'hidden', transition: 'transform 0.3s' }}>
                  <div style={{ position: 'relative', overflow: 'hidden' }}>
                    <img
                      src={producto.imagenUrl}
                      className="card-img-top"
                      alt={producto.nombre}
                      style={{ height: 'clamp(150px, 30vw, 250px)', objectFit: 'cover', transition: 'transform 0.3s' }}
                      onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                      onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    />
                    {producto.stock === 0 && (
                      <div style={{ position: 'absolute', top: '5px', right: '5px', background: '#e89da0', color: 'white', padding: 'clamp(3px, 1vw, 5px) clamp(10px, 2vw, 15px)', borderRadius: '20px', fontWeight: '600', fontSize: 'clamp(0.7rem, 1.5vw, 0.9rem)' }}>
                        Agotado
                      </div>
                    )}
                  </div>
                  <div className="card-body" style={{ padding: 'clamp(10px, 3vw, 20px)' }}>
                    <h5 className="card-title mb-2" style={{ fontWeight: '600', color: '#4a4a4a', fontSize: 'clamp(0.9rem, 2.5vw, 1.25rem)' }}>{producto.nombre}</h5>
                    <p className="card-text text-muted d-none d-md-block" style={{ fontSize: 'clamp(0.8rem, 1.5vw, 0.9rem)', marginBottom: '15px' }}>{producto.descripcion}</p>
                    <div className="d-flex justify-content-between align-items-center mb-2 mb-md-3">
                      <span style={{ fontSize: 'clamp(1.1rem, 3vw, 1.4rem)', fontWeight: '700', color: '#c9a581' }}>
                        <i className="fas fa-dollar-sign" style={{ fontSize: 'clamp(0.8rem, 2vw, 1rem)' }}></i>{producto.precio}
                      </span>
                      <span className={`badge ${producto.stock > 10 ? 'bg-success' : producto.stock > 0 ? 'bg-warning' : 'bg-danger'}`} style={{ padding: 'clamp(4px, 1vw, 6px) clamp(8px, 2vw, 12px)', borderRadius: '15px', fontSize: 'clamp(0.7rem, 1.5vw, 0.9rem)' }}>
                        Stock: {producto.stock > 0 ? producto.stock : 'Agotado'}
                      </span>
                    </div>
                    <button
                      className="btn w-100 shadow-sm"
                      style={{ 
                        background: producto.stock === 0 ? '#cbd5e0' : 'linear-gradient(135deg, #d4a5a5 0%, #c9a1a1 100%)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '10px',
                        padding: 'clamp(8px, 2vw, 12px)',
                        fontWeight: '600',
                        fontSize: 'clamp(0.8rem, 2vw, 1rem)',
                        cursor: producto.stock === 0 ? 'not-allowed' : 'pointer'
                      }}
                      onClick={() => handleAgregarAlCarrito(producto)}
                      disabled={producto.stock === 0}
                    >
                      <i className={`fas ${producto.stock === 0 ? 'fa-times' : 'fa-shopping-cart'} me-2`}></i>
                      {producto.stock === 0 ? 'Agotado' : 'Agregar'}
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12">
              <div className="text-center p-5" style={{ background: '#f8f9fa', borderRadius: '15px' }}>
                <i className="fas fa-inbox fa-4x mb-3" style={{ color: '#cbd5e0' }}></i>
                <h4 style={{ color: '#6c757d' }}>No hay productos disponibles</h4>
                <p className="text-muted">Pronto agregar cheque nuevos productos</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .hover-card:hover {
          transform: translateY(-10px) !important;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15) !important;
        }
      `}</style>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default HomePage;
