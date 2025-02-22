import React from 'react';
import { Link } from 'react-router-dom';

function AdminPanel() {
  return (
    <div className="container mt-5">
      {/* Mensaje de bienvenida */}
      <div className="alert alert-info text-center" role="alert">
        <h2>¡Bienvenido, Estimado Adminstrador!</h2>
        <p>Accede a las herramientas de administración para gestionar tu tienda eficientemente.</p>
      </div>

      <h1 className="text-center">Panel de Administración</h1>

      {/* Opciones del panel */}
      <div className="d-flex flex-column gap-3 mt-4">
        <Link to="/admin/productos" className="btn btn-primary">
          Gestión de Productos
        </Link>
        <Link to="/admin/pedidos" className="btn btn-secondary">
          Gestión de Pedidos
        </Link>
        <Link to="/admin/metricas" className="btn btn-info">
          Métricas
        </Link>
        <Link to="/admin/usuarios-all" className="btn btn-warning">
          Gestión de Usuarios
        </Link>
      </div>
    </div>
  );
}

export default AdminPanel;
