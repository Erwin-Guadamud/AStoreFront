import { createSlice } from '@reduxjs/toolkit';

// Cargar carrito desde localStorage al iniciar
const loadCarritoFromStorage = () => {
  try {
    const carritoGuardado = localStorage.getItem('carrito');
    return carritoGuardado ? JSON.parse(carritoGuardado) : [];
  } catch (error) {
    console.error('Error al cargar carrito:', error);
    return [];
  }
};

const carritoSlice = createSlice({
  name: 'carrito',
  initialState: loadCarritoFromStorage(),
  reducers: {
    agregarAlCarrito: (state, action) => {
      const productoExistente = state.find((item) => item.id === action.payload.id);
      if (productoExistente) {
        productoExistente.cantidad += action.payload.cantidad;
      } else {
        state.push(action.payload);
      }
      // Guardar en localStorage
      localStorage.setItem('carrito', JSON.stringify(state));
    },
    eliminarDelCarrito: (state, action) => {
      const nuevoCarrito = state.filter((item) => item.id !== action.payload);
      localStorage.setItem('carrito', JSON.stringify(nuevoCarrito));
      return nuevoCarrito;
    },
    vaciarCarrito: () => {
      localStorage.removeItem('carrito');
      return [];
    },
    actualizarCantidad: (state, action) => {
      const { id, cantidad } = action.payload;
      const producto = state.find((item) => item.id === id);
      if (producto) {
        producto.cantidad = cantidad;
      }
      localStorage.setItem('carrito', JSON.stringify(state));
    },
    cargarCarrito: (state, action) => {
      // Para cargar el carrito desde el backend
      localStorage.setItem('carrito', JSON.stringify(action.payload));
      return action.payload;
    },
  },
});

export const { agregarAlCarrito, eliminarDelCarrito, vaciarCarrito, actualizarCantidad, cargarCarrito } = carritoSlice.actions;
export default carritoSlice.reducer;
