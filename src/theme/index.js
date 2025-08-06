export const applyTheme = (darkMode) => {
  if (darkMode) {
    document.body.classList.add("dark-mode");   // Add dark mode class
    document.body.classList.remove("light-mode"); // Remove light mode class
  } else {
    document.body.classList.add("light-mode");  // Add light mode class
    document.body.classList.remove("dark-mode"); // Remove dark mode class
  }
};
