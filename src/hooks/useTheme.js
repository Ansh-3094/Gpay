import { useEffect, useState } from "react";

const THEME_KEY = "pay--theme";

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    const storedTheme = window.localStorage.getItem(THEME_KEY);
    return storedTheme === "light" || storedTheme === "dark"
      ? storedTheme
      : "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((current) => (current === "light" ? "dark" : "light"));

  return { theme, toggleTheme };
}
