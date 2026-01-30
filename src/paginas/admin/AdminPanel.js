import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import config from '../../config';
import GestionProductos from './GestionProductos';
import GestionPedidos from './GestionPedidos';
import Metrics from './Metrics';
import GestionUsuariosAll from './Admin-Usuarios';

function AdminPanel() {
  const [vistaActual, setVistaActual] = useState('inicio');
  const [limpiandoDB, setLimpiandoDB] = useState(false);
  const location = useLocation();

  // Resetear a inicio cuando se navega a /admin desde el navbar
  useEffect(() => {
    setVistaActual('inicio');
  }, [location.key]); // Cambiado de pathname a key para detectar cada navegación

  const limpiarBaseDeDatos = async () => {
    const confirmacion = window.confirm(
      '⚠️ ADVERTENCIA: Esta acción eliminará TODOS los productos, pedidos, carritos y usuarios (excepto el admin).\n\n¿Estás COMPLETAMENTE seguro de continuar?'
    );
    
    if (!confirmacion) return;

    const segundaConfirmacion = window.confirm(
      '¿REALMENTE seguro? Esta acción NO se puede deshacer.'
    );
    
    if (!segundaConfirmacion) return;

    try {
      setLimpiandoDB(true);
      const token = localStorage.getItem('token');
      const response = await axios.delete(
        `${config.backendUrl}/clean/clean-all`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      toast.success('Base de datos limpiada exitosamente');
      console.log('Resultado:', response.data);
      
      // Recargar la página después de 2 segundos
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } catch (error) {
      console.error('Error al limpiar base de datos:', error);
      toast.error('Error al limpiar la base de datos');
      setLimpiandoDB(false);
    }
  };

  const renderVista = () => {
    switch(vistaActual) {
      case 'productos':
        return <GestionProductos />;
      case 'pedidos':
        return <GestionPedidos />;
      case 'metricas':
        return <Metrics />;
      case 'usuarios':
        return <GestionUsuariosAll />;
      default:
        return (
          <>
            {/* Mensaje de bienvenida */}
            <div className="alert alert-info text-center shadow-sm" role="alert" style={{ borderRadius: '15px', background: 'linear-gradient(135deg, #f5e6e8 0%, #d4a5a5 100%)', color: '#4a4a4a', border: 'none' }}>
              <h2 className="mb-3">
                <i className="fas fa-user-shield me-2"></i>
                ¡Bienvenido, Estimado Administrador!
              </h2>
              <p className="mb-0">Accede a las herramientas de administración para gestionar tu tienda eficientemente.</p>
            </div>

            {/* Botón de limpieza de base de datos */}
            <div className="text-center mb-4">
              <button 
                className="btn btn-lg shadow"
                onClick={limpiarBaseDeDatos}
                disabled={limpiandoDB}
                style={{
                  background: 'linear-gradient(135deg, #dc3545 0%, #c82333 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '15px 30px',
                  fontWeight: '700',
                  fontSize: '16px',
                  transition: 'all 0.3s'
                }}
              >
                {limpiandoDB ? (
                  <>
                    <i className="fas fa-spinner fa-spin me-2"></i>
                    Limpiando Base de Datos...
                  </>
                ) : (
                  <>
                    <i className="fas fa-trash-alt me-2"></i>
                    Limpiar Base de Datos
                  </>
                )}
              </button>
              <div className="mt-2">
                <small className="text-muted">
                  <i className="fas fa-exclamation-triangle me-1"></i>
                  Esta acción eliminará todos los datos excepto el usuario administrador
                </small>
              </div>
            </div>

            <h1 className="text-center mb-5" style={{ fontWeight: '700', color: '#4a4a4a' }}>
              Panel de Administración
            </h1>

            {/* Opciones del panel */}
            <div className="row g-4">
              <div className="col-md-6">
                <div onClick={() => setVistaActual('productos')} style={{ cursor: 'pointer' }}>
                  <div className="card h-100 shadow-sm hover-card" style={{ borderRadius: '15px', border: 'none', transition: 'transform 0.3s' }}>
                    <div className="card-body text-center p-4" style={{ background: 'linear-gradient(135deg, #d4a5a5 0%, #c9a1a1 100%)', color: 'white', borderRadius: '15px' }}>
                      <i className="fas fa-box-open fa-3x mb-3"></i>
                      <h4 className="card-title mb-2">Gestión de Productos</h4>
                      <p className="card-text">Administra el inventario y catálogo de productos</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div onClick={() => setVistaActual('pedidos')} style={{ cursor: 'pointer' }}>
                  <div className="card h-100 shadow-sm hover-card" style={{ borderRadius: '15px', border: 'none', transition: 'transform 0.3s' }}>
                    <div className="card-body text-center p-4" style={{ background: 'linear-gradient(135deg, #a8a8a8 0%, #8b8b8b 100%)', color: 'white', borderRadius: '15px' }}>
                      <i className="fas fa-shopping-cart fa-3x mb-3"></i>
                      <h4 className="card-title mb-2">Gestión de Pedidos</h4>
                      <p className="card-text">Administra y procesa los pedidos de clientes</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div onClick={() => setVistaActual('metricas')} style={{ cursor: 'pointer' }}>
                  <div className="card h-100 shadow-sm hover-card" style={{ borderRadius: '15px', border: 'none', transition: 'transform 0.3s' }}>
                    <div className="card-body text-center p-4" style={{ background: 'linear-gradient(135deg, #e8c5a4 0%, #d4af88 100%)', color: 'white', borderRadius: '15px' }}>
                      <i className="fas fa-chart-line fa-3x mb-3"></i>
                      <h4 className="card-title mb-2">Métricas</h4>
                      <p className="card-text">Visualiza estadísticas y reportes de ventas</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div onClick={() => setVistaActual('usuarios')} style={{ cursor: 'pointer' }}>
                  <div className="card h-100 shadow-sm hover-card" style={{ borderRadius: '15px', border: 'none', transition: 'transform 0.3s' }}>
                    <div className="card-body text-center p-4" style={{ background: 'linear-gradient(135deg, #f8d4d8 0%, #f8b4c0 100%)', color: 'white', borderRadius: '15px' }}>
                      <i className="fas fa-users fa-3x mb-3"></i>
                      <h4 className="card-title mb-2">Gestión de Usuarios</h4>
                      <p className="card-text">Administra usuarios y permisos del sistema</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="container mt-5">
      {/* Botón para volver al inicio si no estamos en la vista de inicio */}
      {vistaActual !== 'inicio' && (
        <button 
          className="btn mb-4 shadow-sm"
          style={{ 
            background: 'linear-gradient(135deg, #d4a5a5 0%, #c9a1a1 100%)', 
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            padding: '10px 20px',
            fontWeight: '600'
          }}
          onClick={() => setVistaActual('inicio')}
        >
          <i className="fas fa-arrow-left me-2"></i>
          Volver al Panel
        </button>
      )}

      {renderVista()}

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
