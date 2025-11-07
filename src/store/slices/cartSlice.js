import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [], // {product, qty}
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      const exist = state.items.find(i => i.product.id === product.id);
      if (exist) {
        exist.qty += 1;
      } else {
        state.items.push({ product, qty: 1 });
      }
    },
    removeFromCart(state, action) {
      state.items = state.items.filter(i => i.product.id !== action.payload);
    },
    changeQty(state, action) {
      const { id, qty } = action.payload;
      const item = state.items.find(i => i.product.id === id);
      if (item) item.qty = qty;
    },
    clearCart(state) {
      state.items = [];
    }
  }
});

export const { addToCart, removeFromCart, changeQty, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
