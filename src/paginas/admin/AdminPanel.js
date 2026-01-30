import React from 'react';
import { Link } from 'react-router-dom';

function AdminPanel() {
  return (
    <div className="container mt-5">
      {/* Mensaje de bienvenida */}
      <div className="alert alert-info text-center shadow-sm" role="alert" style={{ borderRadius: '15px', background: 'linear-gradient(135deg, #f5e6e8 0%, #d4a5a5 100%)', color: '#4a4a4a', border: 'none' }}>
        <h2 className="mb-3">
          <i className="fas fa-user-shield me-2"></i>
          ¡Bienvenido, Estimado Administrador!
        </h2>
        <p className="mb-0">Accede a las herramientas de administración para gestionar tu tienda eficientemente.</p>
      </div>

      <h1 className="text-center mb-5" style={{ fontWeight: '700', color: '#4a4a4a' }}>
        Panel de Administración
      </h1>

      {/* Opciones del panel */}
      <div className="row g-4">
        <div className="col-md-6">
          <Link to="/admin/productos" className="text-decoration-none">
            <div className="card h-100 shadow-sm hover-card" style={{ borderRadius: '15px', border: 'none', transition: 'transform 0.3s' }}>
              <div className="card-body text-center p-4" style={{ background: 'linear-gradient(135deg, #d4a5a5 0%, #c9a1a1 100%)', color: 'white', borderRadius: '15px' }}>
                <i className="fas fa-box-open fa-3x mb-3"></i>
                <h4 className="card-title mb-2">Gestión de Productos</h4>
                <p className="card-text">Administra el inventario y catálogo de productos</p>
              </div>
            </div>
          </Link>
        </div>

        <div className="col-md-6">
          <Link to="/admin/pedidos" className="text-decoration-none">
            <div className="card h-100 shadow-sm hover-card" style={{ borderRadius: '15px', border: 'none', transition: 'transform 0.3s' }}>
              <div className="card-body text-center p-4" style={{ background: 'linear-gradient(135deg, #a8a8a8 0%, #8b8b8b 100%)', color: 'white', borderRadius: '15px' }}>
                <i className="fas fa-shopping-cart fa-3x mb-3"></i>
                <h4 className="card-title mb-2">Gestión de Pedidos</h4>
                <p className="card-text">Administra y procesa los pedidos de clientes</p>
              </div>
            </div>
          </Link>
        </div>

        <div className="col-md-6">
          <Link to="/admin/metricas" className="text-decoration-none">
            <div className="card h-100 shadow-sm hover-card" style={{ borderRadius: '15px', border: 'none', transition: 'transform 0.3s' }}>
              <div className="card-body text-center p-4" style={{ background: 'linear-gradient(135deg, #e8c5a4 0%, #d4af88 100%)', color: 'white', borderRadius: '15px' }}>
                <i className="fas fa-chart-line fa-3x mb-3"></i>
                <h4 className="card-title mb-2">Métricas</h4>
                <p className="card-text">Visualiza estadísticas y reportes de ventas</p>
              </div>
            </div>
          </Link>
        </div>

        <div className="col-md-6">
          <Link to="/admin/usuarios-all" className="text-decoration-none">
            <div className="card h-100 shadow-sm hover-card" style={{ borderRadius: '15px', border: 'none', transition: 'transform 0.3s' }}>
              <div className="card-body text-center p-4" style={{ background: 'linear-gradient(135deg, #f8d4d8 0%, #f8b4c0 100%)', color: 'white', borderRadius: '15px' }}>
                <i className="fas fa-users fa-3x mb-3"></i>
                <h4 className="card-title mb-2">Gestión de Usuarios</h4>
                <p className="card-text">Administra usuarios y permisos del sistema</p>
              </div>
            </div>
          </Link>
        </div>
      </div>

      <style jsx>{`
        .hover-card:hover {
          transform: translateY(-10px) !important;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2) !important;
        }
      `}</style>
    </div>
  );
}

export default AdminPanel;
