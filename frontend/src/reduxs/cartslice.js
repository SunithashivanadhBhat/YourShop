import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    totalPrice: 0,
  },
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existingItem = state.items.find(item => item.id === product.id);
      
      if (existingItem) {
        existingItem.qty += product.qty;
      } else {
        state.items.push({
          id: product.id,
          name: product.title,
          price: product.price || 0,
          qty: product.qty,
          image: product.images ? product.images[0] : '',
          description: product.description,
        });
      }
      
      state.totalPrice = state.items.reduce((sum, item) => sum + (item.price * item.qty), 0);
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      state.totalPrice = state.items.reduce((sum, item) => sum + (item.price * item.qty), 0);
    },

    updateQty: (state, action) => {
      const { id, qty } = action.payload;
      const item = state.items.find(item => item.id === id);
      if (item) {
        item.qty = Math.max(1, qty);
      }
      state.totalPrice = state.items.reduce((sum, item) => sum + (item.price * item.qty), 0);
    },

    clearCart: (state) => {
      state.items = [];
      state.totalPrice = 0;
    },

    setCart: (state, action) => {
      state.items = action.payload;
      state.totalPrice = state.items.reduce((sum, item) => sum + (item.price * item.qty), 0);
    },
  },
});

export const { addToCart, removeFromCart, updateQty, clearCart, setCart } = cartSlice.actions;
export default cartSlice.reducer;
