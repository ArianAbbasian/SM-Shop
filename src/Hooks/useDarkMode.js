import { useDispatch, useSelector } from "react-redux";
import { toggleDarkMode, setDarkMode } from "../Store/slices/darkModeSlice";
import { useEffect } from "react";

export const useDarkMode = () => {
  const dispatch = useDispatch();
  const isDark = useSelector((state) => state.darkMode.isDark);

  useEffect(() => {
    // اعمال تغییرات به DOM
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    // ذخیره در localStorage
    localStorage.setItem("darkMode", JSON.stringify(isDark));
  }, [isDark]);

  const toggle = () => {
    dispatch(toggleDarkMode());
  };

  const setMode = (mode) => {
    dispatch(setDarkMode(mode));
  };

  return {
    isDark,
    toggleDarkMode: toggle,
    setDarkMode: setMode,
  };
};
