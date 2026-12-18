"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type Theme = "light" | "dark";

interface ReleaseThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ReleaseThemeContext = createContext<ReleaseThemeContextType | null>(null);

export function useReleaseTheme() {
  const context = useContext(ReleaseThemeContext);

  if (!context) {
    throw new Error("useReleaseTheme must be used within ReleaseThemeProvider");
  }

  return context;
}

export default function ReleaseThemeProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const savedTheme = localStorage.getItem("Release-theme");

    if (savedTheme === "light" || savedTheme === "dark") {
      setTheme(savedTheme);
    }
  }, []);

  const toggleTheme = () => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      localStorage.setItem("Release-theme", next);
      return next;
    });
  };

  return (
    <ReleaseThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={theme === "dark" ? "dark" : "light"}>{children}</div>
    </ReleaseThemeContext.Provider>
  );
}
