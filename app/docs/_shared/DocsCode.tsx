import React from "react";

/** Shared visual primitive for documentation code examples. */
export function DocsCode({
  children,
  language = "ts",
}: {
  children: React.ReactNode;
  language?: string;
}) {
  return (
    <pre className="docs-code">
      <span className="docs-code-language">{language}</span>
      <code>{children}</code>
    </pre>
  );
}
