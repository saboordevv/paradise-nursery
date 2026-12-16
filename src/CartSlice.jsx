import { createSlice } from '@reduxjs/toolkit';

// Redux slice for the Paradise Nursery shopping cart.
// Each cart item keeps the plant details plus its quantity:
// { id, name, price, image, quantity }
const initialState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Add a plant to the cart. If it is already in the cart,
    // increase its quantity by one instead of adding a duplicate.
    addItem: (state, action) => {
      const plant = action.payload;
      const existingItem = state.items.find((item) => item.id === plant.id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...plant, quantity: 1 });
      }
    },

    // Remove a plant type completely from the cart.
    removeItem: (state, action) => {
      const plantId = action.payload;
      state.items = state.items.filter((item) => item.id !== plantId);
    },

    // Set the quantity of a plant type. A quantity of zero
    // (or less) removes the plant from the cart.
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find((cartItem) => cartItem.id === id);
      if (!item) {
        return;
      }
      if (quantity <= 0) {
        state.items = state.items.filter((cartItem) => cartItem.id !== id);
      } else {
        item.quantity = quantity;
      }
    },

    // Empty the whole cart.
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addItem, removeItem, updateQuantity, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;
