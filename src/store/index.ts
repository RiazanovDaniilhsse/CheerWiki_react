import { configureStore } from "@reduxjs/toolkit";
import elementsReducer from "./elementsSlice.ts";

export const store = configureStore({
  reducer: {
    elements: elementsReducer,
  },
});

// Типы для использования в компонентах
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
