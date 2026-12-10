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


import { createSelector } from "@reduxjs/toolkit";

const selectCartItems = (state) => state.cart.items;

// Nbr total de prds
export const selectCartCount = createSelector(
  [selectCartItems],
  (items) => items.reduce((total, item) => total + item.quantite, 0)
);

// Prix total du pan
export const selectCartTotal = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (total, item) => total + Number(item.prix) * item.quantite,
      0
    )
);


export default cartSlice.reducer;