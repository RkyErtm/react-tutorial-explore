// 2 STORE: Tüm uygulamanın verisinin tutulduğu tek merkez (Context'te karşılığı yok, her Provider kendi state'ini tutuyordu)
import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./themeSlice";

export const store = configureStore({
  reducer: {
    theme: themeReducer,
  },
});

// TypeScript tipleri: hooks.ts içinde kullanılıyor
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
