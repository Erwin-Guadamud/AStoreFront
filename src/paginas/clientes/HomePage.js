import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { agregarAlCarrito } from '../../redux/carritoSlice';
import { useNavigate } from 'react-router-dom'; // Importar useNavigate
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
        await axios.put(`${config.backendUrl}/productos/${producto.id}/reducir-stock`, {
          cantidad: 1,
        });

        dispatch(
          agregarAlCarrito({
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: 1,
          })
        );

        setProductosDestacados((prevProductos) =>
          prevProductos.map((p) =>
            p.id === producto.id ? { ...p, stock: p.stock - 1 } : p
          )
        );

        alert(`Producto \"${producto.nombre}\" agregado al carrito.`);
      } catch (error) {
        console.error('Error al agregar al carrito:', error);
        alert('Hubo un problema al agregar el producto al carrito.');
      }
    } else {
      alert(`El producto \"${producto.nombre}\" está agotado.`);
    }
  };

  const handleNavigateToCategory = (categoria) => {
    navigate(`/productos?categoria=${categoria}`); // Redirige a ListaProductos con la categoría como parámetro
  };

  return (
    <div>
      {/* Sección de bienvenida */}
      <div style={{ backgroundColor: '#343a40', color: 'white' }} className="text-center py-5">
        <h1 className="display-1">¡Bienvenidos a Ashley Boutique!</h1>
        <p className="lead mt-3">
          Explora nuestra colección única de moda para todas las temporadas.
          Productos exclusivos con los mejores precios.
        </p>
        <a href="#productos" className="btn btn-light btn-lg mt-4">
          Ver Productos
        </a>
      </div>

      {/* Sección de categorías destacadas */}
      <div className="container mt-5">
        <h2 className="text-center mb-4">Descubre nuestras Categorías</h2>
        <div className="row">
          <div className="col-md-3">
            <div
              className="card text-center"
              onClick={() => handleNavigateToCategory('Hombre')}
              style={{ cursor: 'pointer' }}
            >
              <img
                src="https://i.pinimg.com/550x/b6/c1/87/b6c187a41f26ce3a29012f271ab820e2.jpg"
                alt="Hombre"
                className="card-img-top"
              />
              <div className="card-body">
                <h5 className="card-title">Hombre</h5>
                <p className="card-text">Estilo y elegancia para cada ocasión.</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div
              className="card text-center"
              onClick={() => handleNavigateToCategory('Mujer')}
              style={{ cursor: 'pointer' }}
            >
              <img
                src="https://s.alicdn.com/@sc04/kf/Hf8f9a45db22a47c49cb5aa3d61536a0an.jpg_720x720q50.jpg"
                alt="Mujer"
                className="card-img-top"
              />
              <div className="card-body">
                <h5 className="card-title">Mujer</h5>
                <p className="card-text">Moda exclusiva y moderna para mujeres.</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div
              className="card text-center"
              onClick={() => handleNavigateToCategory('Niños')}
              style={{ cursor: 'pointer' }}
            >
              <img
                src="https://www.yosilose.com/wp-content/uploads/2024/05/mamutconcepts5.jpg"
                alt="Niños"
                className="card-img-top"
              />
              <div className="card-body">
                <h5 className="card-title">Niños</h5>
                <p className="card-text">Ropa cómoda y colorida para los más pequeños.</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div
              className="card text-center"
              onClick={() => handleNavigateToCategory('Niñas')}
              style={{ cursor: 'pointer' }}
            >
              <img
                src="https://previews.123rf.com/images/prometeus/prometeus1703/prometeus170300336/73428196-dos-ni%C3%B1as-lindas-en-alineadas-hermosas-que-presentan-en-la-ventana-de-la-tienda-de-ropa-para-ni%C3%B1os.jpg"
                alt="Niñas"
                className="card-img-top"
              />
              <div className="card-body">
                <h5 className="card-title">Niñas</h5>
                <p className="card-text">Vestidos y más para las pequeñas fashionistas.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sección de productos destacados */}
      <div className="container mt-5" id="productos">
        <h2 className="text-center mb-4">Productos Más Vendidos</h2>
        <div className="row">
          {productosDestacados.length > 0 ? (
            productosDestacados.map((producto) => (
              <div key={producto.id} className="col-md-3 mb-4">
                <div className="card h-100">
                  <img
                    src={producto.imagenUrl}
                    className="card-img-top"
                    alt={producto.nombre}
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                  <div className="card-body">
                    <h5 className="card-title">{producto.nombre}</h5>
                    <p className="card-text">{producto.descripcion}</p>
                    <p><strong>Precio:</strong> ${producto.precio}</p>
                    <p>
                      <strong>Stock:</strong>{' '}
                      {producto.stock > 0 ? producto.stock : 'Agotado'}
                    </p>
                    <button
                      className="btn btn-primary w-100"
                      onClick={() => handleAgregarAlCarrito(producto)}
                      disabled={producto.stock === 0}
                    >
                      {producto.stock === 0 ? 'Agotado' : 'Agregar al Carrito'}
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center">No hay productos disponibles.</p>
          )}
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default HomePage;
