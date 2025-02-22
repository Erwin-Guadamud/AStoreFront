import { configureStore } from '@reduxjs/toolkit';
import carritoReducer from './carritoSlice';
import productosReducer from './productosSlice';

const store = configureStore({
  reducer: {
    productos: productosReducer,
    carrito: carritoReducer,
    
  },
});

export default store;
