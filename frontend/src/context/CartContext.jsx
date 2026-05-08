import { createContext, useContext, useMemo, useReducer } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "cartItems";

const getStoredCart = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

const saveCart = (items) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};

const cartReducer = (state, action) => {
  let nextItems = state.items;

  switch (action.type) {
    case "ADD_ITEM": {
      const item = action.payload;
      const existing = state.items.find((cartItem) => cartItem.product === item.product);

      if (existing) {
        nextItems = state.items.map((cartItem) =>
          cartItem.product === item.product
            ? { ...cartItem, quantity: Math.min(cartItem.quantity + item.quantity, item.countInStock) }
            : cartItem
        );
      } else {
        nextItems = [...state.items, item];
      }
      break;
    }
    case "UPDATE_QUANTITY":
      nextItems = state.items.map((item) =>
        item.product === action.payload.product
          ? { ...item, quantity: Math.min(Math.max(action.payload.quantity, 1), item.countInStock) }
          : item
      );
      break;
    case "REMOVE_ITEM":
      nextItems = state.items.filter((item) => item.product !== action.payload);
      break;
    case "CLEAR":
      nextItems = [];
      break;
    default:
      return state;
  }

  saveCart(nextItems);
  return { items: nextItems };
};

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: getStoredCart() });

  const addItem = (product, quantity = 1) => {
    const safeQuantity = Math.min(Math.max(Number(quantity) || 1, 1), product.countInStock);

    dispatch({
      type: "ADD_ITEM",
      payload: {
        product: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        countInStock: product.countInStock,
        quantity: safeQuantity
      }
    });
  };

  const updateQuantity = (product, quantity) => {
    dispatch({ type: "UPDATE_QUANTITY", payload: { product, quantity } });
  };

  const removeItem = (product) => {
    dispatch({ type: "REMOVE_ITEM", payload: product });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR" });
  };

  const subtotal = state.items.reduce((total, item) => total + item.price * item.quantity, 0);
  const itemCount = state.items.reduce((total, item) => total + item.quantity, 0);

  const value = useMemo(
    () => ({
      items: state.items,
      itemCount,
      subtotal,
      addItem,
      updateQuantity,
      removeItem,
      clearCart
    }),
    [state.items, itemCount, subtotal]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
