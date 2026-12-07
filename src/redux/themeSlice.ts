// 1 SLICE: Verinin kendisi + o veriyi değiştiren fonksiyonlar (Context'teki useState + toggleTheme'in karşılığı)
import { createSlice } from "@reduxjs/toolkit";

export type Theme = "light" | "dark";

type ThemeState = {
  theme: Theme;
};

const initialState: ThemeState = {
  theme: "light",
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    // Veriyi değiştiren fonksiyonlar.
    toggleTheme: (state) => {
      state.theme = state.theme === "light" ? "dark" : "light";
    },
  },
});

// Bileşenlerde dispatch(toggleTheme()) diye çağıracağımız action
export const { toggleTheme } = themeSlice.actions;

// Store'a ekleyeceğimiz reducer
export default themeSlice.reducer;
