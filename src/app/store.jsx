
import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "../features/products/productsSlice";
import cartReducer, {
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
} from "../features/cart/cartSlice";
import categoriesReducer from "../features/orders/categories/categoriesSlice";
import ordersReducer from "../features/orders/ordersSlice";

// Récupérer le panier sauvegardé
const loadCart = () => {
  try {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  } catch {
    return [];
  }
};

// Middleware de sauvegarde
const saveCartMiddleware = (storeAPI) => (next) => (action) => {
  const result = next(action);

  if (
    addToCart.match(action) ||
    updateQuantity.match(action) ||
    removeFromCart.match(action) ||
    clearCart.match(action)
  ) {
    try {
      const items = storeAPI.getState().cart.items;
      localStorage.setItem("cart", JSON.stringify(items));
    } catch {
      // localStorage indisponible
    }
  }

  return result;
};

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    categories: categoriesReducer,
    orders: ordersReducer,
  },
  preloadedState: {
    cart: {
      items: loadCart(),
    },
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(saveCartMiddleware),
});
