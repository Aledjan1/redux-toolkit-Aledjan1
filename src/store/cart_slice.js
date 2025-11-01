// src/store/cart_slice.js
import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],        // [{ id, title, price, quantity, totalPrice }]
    totalQuantity: 0, // badge на кнопці "My Cart"
  },
  reducers: {
    addItemToCart(state, action) {
      const newItem = action.payload; // { id, title, price }
      const existing = state.items.find(i => i.id === newItem.id);
      state.totalQuantity++;
      if (!existing) {
        state.items.push({
          id: newItem.id,
          title: newItem.title,
          price: newItem.price,
          quantity: 1,
          totalPrice: newItem.price,
        });
      } else {
        existing.quantity++;
        existing.totalPrice += newItem.price;
      }
    },
    removeItemFromCart(state, action) {
      const id = action.payload;
      const existing = state.items.find(i => i.id === id);
      if (!existing) return;

      state.totalQuantity--;
      if (existing.quantity === 1) {
        state.items = state.items.filter(i => i.id !== id);
      } else {
        existing.quantity--;
        existing.totalPrice -= existing.price;
      }
    },
  },
});

export const cartActions = cartSlice.actions;
// УВАГА: експортуємо **слайс**, НЕ reducer
export default cartSlice;
