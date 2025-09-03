// CartSlice.jsx
import { createSlice } from '@reduxjs/toolkit';

export const CartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [], // each item: { name, image, cost, quantity }
  },
  reducers: {
    // Add a plant to the cart (or increase qty if it already exists)
    addItem: (state, action) => {
      const { name, image, cost } = action.payload; // plant details
      const existingItem = state.items.find((item) => item.name === name);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ name, image, cost, quantity: 1 });
      }
    },

    // Remove a plant from the cart by name
    removeItem: (state, action) => {
      // payload: string -> plant name
      state.items = state.items.filter((item) => item.name !== action.payload);
    },

    // Update quantity of a plant by name
    updateQuantity: (state, action) => {
      // payload: { name, quantity }
      const { name, quantity } = action.payload;
      const itemToUpdate = state.items.find((item) => item.name === name);
      if (itemToUpdate) {
        itemToUpdate.quantity = quantity;
      }
    },
  },
});

// Action creators for use in components
export const { addItem, removeItem, updateQuantity } = CartSlice.actions;

// Reducer for store.js
export default CartSlice.reducer;
