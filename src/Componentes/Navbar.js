import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { AuthContext } from '../context/AuthContext';

function Navbar() {
  const carrito = useSelector((state) => state.carrito);
  const cantidadProductos = carrito.reduce((total, item) => total + item.cantidad, 0);

  const { user, logout } = useContext(AuthContext);
  
  // Estado para el colapso del navbar
  const [isOpen, setIsOpen] = useState(false);

  const toggleNavbar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light px-4 py-2" style={{ backgroundColor: '#e8ddd8', boxShadow: '0 2px 10px rgba(0,0,0,0.15)', borderBottom: '2px solid #d4c4b0' }}>
      {(!user || user.rol !== 'Administrador') && (
        <Link className="navbar-brand" to="/">
          <img src="/logo.png" alt="Ashley Boutique" style={{ height: '70px' }} />
        </Link>
      )}
      <button
        className="navbar-toggler"
        type="button"
        aria-controls="navbarNav"
        aria-expanded={isOpen ? 'true' : 'false'}
        aria-label="Toggle navigation"
        onClick={toggleNavbar}
      >
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="navbarNav">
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
                    <Link className="nav-link" to="/admin">Panel Admin</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/perfil">Mi Perfil</Link>
                  </li>
                  <li className="nav-item">
                    <button className="nav-link btn btn-link" style={{ color: '#4a4a4a' }} onClick={logout}>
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
                    <button className="nav-link btn btn-link" style={{ color: '#4a4a4a' }} onClick={logout}>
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
