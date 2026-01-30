import React, { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { AuthContext } from '../../context/AuthContext';
import { cargarCarrito } from '../../redux/carritoSlice';
import '../../estilos/Login.css';
import Footer from '../../Componentes/Footer';
import config from '../../config';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const carritoLocal = useSelector((state) => state.carrito);

  const sincronizarCarrito = async (token) => {
    try {
      // Si hay productos en el carrito local, sincronizarlos con el backend
      if (carritoLocal && carritoLocal.length > 0) {
        await axios.post(
          `${config.backendUrl}/carrito/sincronizar`,
          { productos: carritoLocal },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }
      
      // Obtener el carrito del usuario desde el backend
      const carritoResponse = await axios.get(`${config.backendUrl}/carrito`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (carritoResponse.data && carritoResponse.data.length > 0) {
        dispatch(cargarCarrito(carritoResponse.data));
      }
    } catch (error) {
      console.error('Error al sincronizar carrito:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${config.backendUrl}/auth/login`, { email, password });
      const userData = { email: response.data.email, rol: response.data.rol };
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(userData));
      
      // Sincronizar carrito antes de navegar
      await sincronizarCarrito(response.data.token);
      
      login(userData); // Actualiza el contexto
      toast.success(`Inicio de sesión exitoso como ${response.data.rol}`);
      
      if (response.data.rol === 'Administrador') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (error) {
      console.error('Error al iniciar sesión:', error.response?.data || error.message);
      toast.error('Credenciales inválidas');
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = `${config.backendUrl}/auth/google/`;
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <div className="login-container flex-grow-1">
        <h2>Iniciar Sesión</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Usuario o E-mail <span>*</span></label>
            <input
              type="email"
              className="form-control"
              placeholder="Ingresa tu email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Contraseña <span>*</span></label>
            <div style={{ position: 'relative' }}>
              <input
                type={mostrarPassword ? "text" : "password"}
                className="form-control"
                placeholder="Ingresa tu contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ paddingRight: '45px' }}
              />
              <button
                type="button"
                onClick={() => setMostrarPassword(!mostrarPassword)}
                style={{
                  position: 'absolute',
                  right: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#666',
                  fontSize: '18px',
                  padding: '5px'
                }}
                aria-label={mostrarPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              >
                <i className={mostrarPassword ? "fas fa-eye-slash" : "fas fa-eye"}></i>
              </button>
            </div>
          </div>
          <div className="form-group options">
            <label>
              <input type="checkbox" /> Recordar
            </label>
            <a 
              href="https://wa.me/593997202800?text=Hola%2C%20necesito%20recuperar%20mi%20contraseña.%20Mi%20correo%20es%3A%20" 
              target="_blank" 
              rel="noopener noreferrer"
              onClick={(e) => {
                toast.info('Contacta al administrador por WhatsApp para recuperar tu contraseña');
              }}
            >
              ¿Perdiste tu contraseña?
            </a>
          </div>
          <button type="submit" className="btn btn-primary w-100">Iniciar Sesión</button>
        </form>
        
        {/* Botón de inicio de sesión con Google */}
        <div className="mt-3">
          <button 
            onClick={handleGoogleLogin}
            className="btn w-100 d-flex align-items-center justify-content-center"
            style={{
              backgroundColor: '#fff',
              color: '#757575',
              border: '1px solid #ddd',
              padding: '10px 15px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
          >
            <svg width="18" height="18" className="me-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
              <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path>
              <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path>
              <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path>
              <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path>
            </svg>
            Iniciar sesión con Google
          </button>
        </div>
        
        <p className="text-center">
          <a href="/register">CREAR UNA CUENTA</a>
        </p>
      </div>
      <Footer />
    </div>
  );
}

export default Login;