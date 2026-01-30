import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import Footer from '../../Componentes/Footer';
import config from '../../config';
import '../../estilos/Login.css';

function RecuperarPassword() {
  const [step, setStep] = useState(1); // 1: solicitar, 2: ingresar token y nueva contraseña
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [mostrarConfirmPassword, setMostrarConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSolicitarRecuperacion = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(`${config.backendUrl}/password/request-reset`, { email });
      toast.success(response.data.message);
      
      // Si obtenemos un token (modo desarrollo), lo guardamos y avanzamos al paso 2
      if (response.data.token) {
        setToken(response.data.token);
        toast.info('Token copiado automáticamente (modo desarrollo)');
      }
      
      setStep(2);
    } catch (error) {
      console.error('Error:', error);
      toast.error(error.response?.data?.message || 'Error al solicitar recuperación');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      toast.error('Las contraseñas no coinciden');
      return;
    }

    if (newPassword.length < 6) {
      toast.error('La contraseña debe tener al menos 6 caracteres');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(`${config.backendUrl}/password/reset-password`, {
        token,
        newPassword
      });
      
      toast.success(response.data.message);
      
      // Redirigir al login después de 2 segundos
      setTimeout(() => {
        navigate('/login');
      }, 2000);
      
    } catch (error) {
      console.error('Error:', error);
      toast.error(error.response?.data?.message || 'Error al cambiar la contraseña');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <div className="login-container flex-grow-1">
        {step === 1 ? (
          <>
            <h2>Recuperar Contraseña</h2>
            <p className="text-center text-muted mb-4">
              Ingresa tu correo electrónico y te enviaremos un token de recuperación
            </p>
            <form onSubmit={handleSolicitarRecuperacion}>
              <div className="form-group">
                <label>Correo Electrónico <span>*</span></label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Ingresa tu email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <button 
                type="submit" 
                className="btn btn-primary w-100"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin me-2"></i>
                    Enviando...
                  </>
                ) : (
                  'Solicitar Recuperación'
                )}
              </button>
            </form>
            <p className="text-center mt-3">
              <a href="/login">Volver al inicio de sesión</a>
            </p>
          </>
        ) : (
          <>
            <h2>Nueva Contraseña</h2>
            <p className="text-center text-muted mb-4">
              Ingresa el token recibido y tu nueva contraseña
            </p>
            <form onSubmit={handleResetPassword}>
              <div className="form-group">
                <label>Token de Recuperación <span>*</span></label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Pega aquí el token recibido"
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  required
                />
                <small className="text-muted">
                  Revisa tu correo electrónico o la consola del navegador (F12) en modo desarrollo
                </small>
              </div>
              
              <div className="form-group">
                <label>Nueva Contraseña <span>*</span></label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={mostrarPassword ? "text" : "password"}
                    className="form-control"
                    placeholder="Ingresa tu nueva contraseña"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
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
                  >
                    <i className={mostrarPassword ? "fas fa-eye-slash" : "fas fa-eye"}></i>
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label>Confirmar Contraseña <span>*</span></label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={mostrarConfirmPassword ? "text" : "password"}
                    className="form-control"
                    placeholder="Confirma tu nueva contraseña"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    style={{ paddingRight: '45px' }}
                  />
                  <button
                    type="button"
                    onClick={() => setMostrarConfirmPassword(!mostrarConfirmPassword)}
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
                  >
                    <i className={mostrarConfirmPassword ? "fas fa-eye-slash" : "fas fa-eye"}></i>
                  </button>
                </div>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary w-100"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin me-2"></i>
                    Cambiando contraseña...
                  </>
                ) : (
                  'Cambiar Contraseña'
                )}
              </button>
            </form>
            <p className="text-center mt-3">
              <button 
                type="button"
                onClick={() => setStep(1)} 
                style={{ background: 'none', border: 'none', color: '#007bff', cursor: 'pointer', textDecoration: 'underline' }}
              >
                Solicitar nuevo token
              </button>
            </p>
          </>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default RecuperarPassword;
