import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './counterslice';
import cartReducer from './cartslice';

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    cart: cartReducer,
  },
});