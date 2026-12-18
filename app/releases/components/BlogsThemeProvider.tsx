"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type Theme = "light" | "dark";

interface BlogsThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const BlogsThemeContext = createContext<BlogsThemeContextType | null>(null);

export function useBlogsTheme() {
  const context = useContext(BlogsThemeContext);

  if (!context) {
    throw new Error("useBlogsTheme must be used within BlogsThemeProvider");
  }

  return context;
}

export default function BlogsThemeProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const savedTheme = localStorage.getItem("blogs-theme");

    if (savedTheme === "light" || savedTheme === "dark") {
      setTheme(savedTheme);
    }
  }, []);

  const toggleTheme = () => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      localStorage.setItem("blogs-theme", next);
      return next;
    });
  };

  return (
    <BlogsThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={theme === "dark" ? "dark" : "light"}>
        {children}
      </div>
    </BlogsThemeContext.Provider>
  );
}