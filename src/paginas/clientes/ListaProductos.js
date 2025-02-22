import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { agregarAlCarrito } from '../../redux/carritoSlice';
import { useSearchParams, useNavigate } from 'react-router-dom';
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

        setProductos((prevProductos) =>
          prevProductos.map((p) =>
            p.id === producto.id ? { ...p, stock: p.stock - 1 } : p
          )
        );

        alert(`Producto "${producto.nombre}" agregado al carrito.`);
      } catch (error) {
        console.error('Error al reducir stock:', error);
        alert('Hubo un problema al agregar el producto al carrito.');
      }
    } else {
      alert(`El producto "${producto.nombre}" está agotado.`);
    }
  };

  const handleCategoriaClick = (categoria) => {
    navigate(`/productos?categoria=${categoria}`);
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <div className="container mt-4 flex-grow-1">
        <h1 className="text-center mb-4">{categoriaActual}</h1>

        {/* Botones de Categorías */}
        <div className="d-flex justify-content-center mb-4">
          <button
            className="btn btn-secondary mx-2 px-4 py-2 rounded-pill shadow-sm"
            onClick={() => handleCategoriaClick('')}
          >
            Todas
          </button>
          <button
            className="btn btn-primary mx-2 px-4 py-2 rounded-pill shadow-sm"
            onClick={() => handleCategoriaClick('Hombre')}
          >
            Hombre
          </button>
          <button
            className="btn btn-danger mx-2 px-4 py-2 rounded-pill shadow-sm"
            onClick={() => handleCategoriaClick('Mujer')}
          >
            Mujer
          </button>
          <button
            className="btn btn-success mx-2 px-4 py-2 rounded-pill shadow-sm"
            onClick={() => handleCategoriaClick('Niños')}
          >
            Niños
          </button>
          <button
            className="btn btn-warning mx-2 px-4 py-2 rounded-pill shadow-sm"
            onClick={() => handleCategoriaClick('Niñas')}
          >
            Niñas
          </button>
        </div>

        {/* Lista de productos */}
        <div className="row">
          {productos.length > 0 ? (
            productos.map((producto) => (
              <div key={producto.id} className="col-md-4 mb-4">
                <div className="card h-100">
                  <img
                    src={producto.imagenUrl}
                    alt={producto.nombre}
                    className="card-img-top"
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                  <div className="card-body">
                    <h5 className="card-title">{producto.nombre}</h5>
                    <p className="card-text">{producto.descripcion}</p>
                    <p>
                      <strong>Precio:</strong> ${producto.precio}
                    </p>
                    <p>
                      <strong>Stock:</strong> {producto.stock}
                    </p>
                    <button
                      className="btn btn-primary w-100"
                      onClick={() => handleAgregarAlCarrito(producto)}
                      disabled={producto.stock === 0}
                    >
                      {producto.stock > 0 ? 'Agregar al Carrito' : 'Agotado'}
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center mt-5">
              <h4>No hay productos disponibles en esta categoría</h4>
              <p className="text-muted">
                Estamos trabajando para agregar más productos en esta sección pronto. ¡Mantente atento!
              </p>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default ListaProductos;
