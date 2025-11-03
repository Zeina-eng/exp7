import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cartSlice";

// Load state from localStorage
const loadState = () => {
  try {
    const serialized = localStorage.getItem("cartState");
    return serialized ? JSON.parse(serialized) : undefined;
  } catch (e) {
    console.error("Failed to load state:", e);
    return undefined;
  }
};

// Save state to localStorage
const saveState = (state) => {
  try {
    const serialized = JSON.stringify(state);
    localStorage.setItem("cartState", serialized);
  } catch (e) {
    console.error("Failed to save state:", e);
  }
};

const preloadedState = loadState();

const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
  preloadedState,
});

store.subscribe(() => {
  saveState({
    cart: store.getState().cart,
  });
});

export default store;
