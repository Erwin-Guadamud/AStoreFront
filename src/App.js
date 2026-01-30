import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './Componentes/Navbar';
import WhatsappButton from './Componentes/WhatsappButton'; // Importa el componente del botón
import ProtectedRoute from './Componentes/ProtectedRoute';
import { AuthContext } from './context/AuthContext';
import GoogleCallback from './paginas/clientes/GoogleCallback';
// Páginas Clientes
import HomePage from './paginas/clientes/HomePage';
import ListaProductos from './paginas/clientes/ListaProductos';
import Register from './paginas/clientes/Register';
import Login from './paginas/clientes/Login';
import MisPedidos from './paginas/clientes/MisPedidos';
import Carrito from './paginas/clientes/Carrito';
import Perfil from './paginas/clientes/Perfil'; // Nueva página de perfil
// import RecuperarPassword from './paginas/clientes/RecuperarPassword'; // Página de recuperación de contraseña

// Páginas Administrador
import AdminPanel from './paginas/admin/AdminPanel';
import GestionProductos from './paginas/admin/GestionProductos';
import GestionPedidos from './paginas/admin/GestionPedidos';
import AgregarProducto from './paginas/admin/AgregarProducto';
import Metrics from './paginas/admin/Metrics';
import GestionUsuariosAll from './paginas/admin/Admin-Usuarios';
import AgregarUsuario from './paginas/admin/Agregar-Usuarios';
function App() {
  const { user } = useContext(AuthContext);

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/productos" element={<ListaProductos />} />
        <Route path="/categoria/:categoria" element={<HomePage />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        {/* <Route path="/recuperar" element={<RecuperarPassword />} /> */}

        {/* Rutas Protegidas */}
        <Route
          path="/carrito"
          element={
            <ProtectedRoute isAllowed={!!user}>
              <Carrito />
            </ProtectedRoute>
          }
        />
        <Route
          path="/mis-pedidos"
          element={
            <ProtectedRoute isAllowed={!!user}>
              <MisPedidos />
            </ProtectedRoute>
          }
        />
        <Route
          path="/perfil"
          element={
            <ProtectedRoute isAllowed={!!user}>
              <Perfil />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute isAllowed={user?.rol === 'Administrador'}>
              <AdminPanel />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/productos"
          element={
            <ProtectedRoute isAllowed={user?.rol === 'Administrador'}>
              <GestionProductos />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/agregar-producto"
          element={
            <ProtectedRoute isAllowed={user?.rol === 'Administrador'}>
              <AgregarProducto />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/pedidos"
          element={
            <ProtectedRoute isAllowed={user?.rol === 'Administrador'}>
              <GestionPedidos />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/metricas"
          element={
            <ProtectedRoute isAllowed={user?.rol === 'Administrador'}>
              <Metrics />
            </ProtectedRoute>
          }
        />
        <Route path='/admin/usuarios-all'
          element={
            <ProtectedRoute isAllowed={user?.rol === 'Administrador'}>
              <GestionUsuariosAll/>
            </ProtectedRoute>
          }
        />
        <Route path='/admin/agregar-usuario'
          element={
            <ProtectedRoute isAllowed={user?.rol === 'Administrador'}>
              <AgregarUsuario/>
            </ProtectedRoute>
          }
        />
        <Route path="auth/google-callback" element={<GoogleCallback />} />
      </Routes>
      {/* Contenedor de notificaciones toast */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
      {/* Mostrar el botón de WhatsApp en todas las páginas de cliente */}
      {user?.rol !== 'Administrador' && <WhatsappButton />}
    </Router>
  );
}

export default App;
