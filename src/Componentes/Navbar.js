import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { AuthContext } from '../context/AuthContext';

function Navbar() {
  const carrito = useSelector((state) => state.carrito);
  const cantidadProductos = carrito.reduce((total, item) => total + item.cantidad, 0);

  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      {/* Mostrar Ashley Boutique para clientes */}
      {(!user || user.rol !== 'Administrador') && (
        <Link className="navbar-brand" to="/">
          <img src="/logo.png" alt="Ashley Boutique" style={{ height: '60px' }} />
        </Link>      )}
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav ms-auto">
          {!user ? (
            <>
              <li className="nav-item">
                <Link className="nav-link" to="/">Inicio</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/productos">Tienda</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/login">Iniciar sesión/Registrarse</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link position-relative" to="/carrito">
                  <i className="fas fa-shopping-cart"></i>
                  <span
                    className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                    style={{ fontSize: '0.8rem' }}
                  >
                    {cantidadProductos}
                  </span>
                </Link>
              </li>
            </>
          ) : (
            <>
              {user.rol === 'Administrador' ? (
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/perfil">Mi Perfil</Link>
                  </li>
                  <li className="nav-item">
                    <button className="nav-link btn btn-link text-white" onClick={logout}>
                      Cerrar sesión
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/">Inicio</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/productos">Tienda</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/mis-pedidos">Mis Pedidos</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link position-relative" to="/carrito">
                      <i className="fas fa-shopping-cart"></i>
                      <span
                        className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                        style={{ fontSize: '0.8rem' }}
                      >
                        {cantidadProductos}
                      </span>
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/perfil">Mi Perfil</Link>
                  </li>
                  <li className="nav-item">
                    <button className="nav-link btn btn-link text-white" onClick={logout}>
                      Cerrar sesión
                    </button>
                  </li>
                </>
              )}
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
