import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  productos: [], // Aquí estarán todos los productos disponibles
};

const productosSlice = createSlice({
  name: 'productos',
  initialState,
  reducers: {
    setProductos(state, action) {
      state.productos = action.payload;
    },
    reducirStock(state, action) {
      const { id } = action.payload;
      const producto = state.productos.find((p) => p.id === id);
      if (producto && producto.stock > 0) {
        producto.stock -= 1;
      }
    },
  },
});

export const { setProductos, reducirStock } = productosSlice.actions;
export default productosSlice.reducer;
