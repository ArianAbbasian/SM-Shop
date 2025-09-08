import { createSlice } from "@reduxjs/toolkit";

const getInitialDarkMode = () => {
  const saved = localStorage.getItem("darkMode");
  if (saved !== null) {
    return JSON.parse(saved);
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
};

const darkModeSlice = createSlice({
  name: "darkMode",
  initialState: {
    isDark: getInitialDarkMode(),
  },
  reducers: {
    toggleDarkMode: (state) => {
      state.isDark = !state.isDark;
      localStorage.setItem("darkMode", JSON.stringify(state.isDark));
    },
    setDarkMode: (state, action) => {
      state.isDark = action.payload;
      localStorage.setItem("darkMode", JSON.stringify(state.isDark));
    },
  },
});

export const { toggleDarkMode, setDarkMode } = darkModeSlice.actions;
export default darkModeSlice.reducer;
