import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] }, // [{ id, nom, prix, quantite }]
  reducers: {
    addToCart: (state, { payload }) => {
      const item = state.items.find((i) => i.id === payload.id);
      if (item) item.quantite += 1;
      else
        state.items.push({
          id: payload.id,
          nom: payload.nom,
          prix: payload.prix,
          quantite: 1,
        });
    },
    updateQuantity: (state, { payload: { id, quantite } }) => {
      const item = state.items.find((i) => i.id === id);
      if (item) item.quantite = Math.max(1, quantite);
    },
    removeFromCart: (state, { payload: id }) => {
      state.items = state.items.filter((i) => i.id !== id);
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, updateQuantity, removeFromCart, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;