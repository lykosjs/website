import type { Metadata } from "next";
import DocsShell from "./components/DocsShell";
import "./docs.css";
export const metadata: Metadata = {
  title: "LykosJS Documentation — v1.0.0",
  description:
    "Official LykosJS v1.0.0 documentation. Build fast, modular backends with Bun and TypeScript.",
};
export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DocsShell>{children}</DocsShell>;
}
