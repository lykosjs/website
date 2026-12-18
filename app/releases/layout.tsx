import type { ReactNode } from "react";
import ReleaseThemeProvider from "./components/ReleaseThemeProvider";

export default function ReleaseLayout({ children }: { children: ReactNode }) {
  return <ReleaseThemeProvider>{children}</ReleaseThemeProvider>;
}
