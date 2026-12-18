import type { ReactNode } from "react";
import BlogsThemeProvider from "./components/BlogsThemeProvider";

export default function BlogsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <BlogsThemeProvider>{children}</BlogsThemeProvider>;
}