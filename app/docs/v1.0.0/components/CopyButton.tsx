"use client";

import { useState } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";

export default function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label="Copy code"
      className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-main-color"
    >
      {copied ? (
        <>
          <FiCheck size={14} />
          Copied!
        </>
      ) : (
        <>
          <FiCopy size={14} />
          Copy
        </>
      )}
    </button>
  );
}
