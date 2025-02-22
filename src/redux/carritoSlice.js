import { createSlice } from '@reduxjs/toolkit';

const carritoSlice = createSlice({
  name: 'carrito',
  initialState: [],
  reducers: {
    agregarAlCarrito: (state, action) => {
      const productoExistente = state.find((item) => item.id === action.payload.id);
      if (productoExistente) {
        productoExistente.cantidad += action.payload.cantidad;
      } else {
        state.push(action.payload);
      }
    },
    eliminarDelCarrito: (state, action) => {
      return state.filter((item) => item.id !== action.payload);
    },
    vaciarCarrito: () => [],
    actualizarCantidad: (state, action) => {
      const { id, cantidad } = action.payload;
      const producto = state.find((item) => item.id === id);
      if (producto) {
        producto.cantidad = cantidad;
      }
    },
  },
});

export const { agregarAlCarrito, eliminarDelCarrito, vaciarCarrito, actualizarCantidad } = carritoSlice.actions;
export default carritoSlice.reducer;
