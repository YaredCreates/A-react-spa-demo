import { createContext, useContext, useMemo, useState } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
  // Shared state available on all pages
  const [theme, setTheme] = useState("dark"); // 'dark' | 'light'
  const [visits, setVisits] = useState(0);

  const toggleTheme = () => setTheme(t => (t === "dark" ? "light" : "dark"));
  const recordVisit = () => setVisits(v => v + 1);

  // Theme side effect (very simple)
  if (theme === "light") {
    document.documentElement.style.setProperty("--bg", "#f8fafc");
    document.documentElement.style.setProperty("--card", "#ffffff");
    document.documentElement.style.setProperty("--text", "#0b1220");
  } else {
    document.documentElement.style.setProperty("--bg", "#0b1220");
    document.documentElement.style.setProperty("--card", "#111a2e");
    document.documentElement.style.setProperty("--text", "#e6edf7");
  }

  const value = useMemo(
    () => ({ theme, toggleTheme, visits, recordVisit }),
    [theme, visits]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
