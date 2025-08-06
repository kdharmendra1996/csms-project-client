// DarkModeContext.js
import React, { createContext, useState, useEffect } from "react";
import { applyTheme } from "./index";


export const DarkModeContext = createContext();

export const DarkModeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(false);

  // On mount, try to load from localStorage or default to false
  useEffect(() => {
    const savedTheme = localStorage.getItem("darkMode");
    setDarkMode(savedTheme === "true");
  }, []);

  // Apply theme & save to localStorage when darkMode changes
  useEffect(() => {
    applyTheme(darkMode);
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  return (
    <DarkModeContext.Provider value={{ darkMode, setDarkMode }}>
      {children}
    </DarkModeContext.Provider>
  );
};
