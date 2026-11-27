import type { Metadata } from "next";
import { Suspense } from "react";
import { cookies } from "next/headers";
import DocsShell from "./components/DocsShell";
import { LOCALE_COOKIE, readLocale } from "./lib/docs-content-ar";
import "./docs.css";

export const metadata: Metadata = {
  title: "LykosJS Documentation — v1.0.0",
  description:
    "Official LykosJS v1.0.0 documentation. Build fast, modular backends with Bun and TypeScript.",
};

async function LocalizedShell({ children }: { children: React.ReactNode }) {
  const locale = readLocale((await cookies()).get(LOCALE_COOKIE)?.value);
  return <DocsShell initialLocale={locale}>{children}</DocsShell>;
}

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={null}>
      <LocalizedShell>{children}</LocalizedShell>
    </Suspense>
  );
}