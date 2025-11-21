import { createContext, useContext, useReducer } from "react";
import {
  cartReducer,
  initialState,
  ADD_ITEM,
  REMOVE_ITEM,
  CLEAR_CART,
} from "./CartReducer";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // ---- ACTION FUNCTIONS ----
  const addItemToCart = (item) => dispatch({ type: ADD_ITEM, payload: item });

  const removeFromCart = (id) =>
    dispatch({ type: REMOVE_ITEM, payload: { id } });

  const clearCart = () => dispatch({ type: CLEAR_CART });

  // ---- DERIVED STATE ----
  const totalQuantity = state.items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = state.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const value = {
    cartItems: state.items,
    addItemToCart,
    removeFromCart,
    clearCart,
    totalQuantity,
    totalPrice,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
