import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './CartSlice.jsx';

// Redux store for Paradise Nursery.
// The shopping cart state lives under state.cart (see CartSlice.jsx).
const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

export default store;
