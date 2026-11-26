"use client";

import { useEffect, useRef, useState } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-brand";

type Props = {
  command: string;
};

export default function CopyCommand({ command }: Props) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);

      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard غير متاح */
    }
  };

  return (
    <div className="inline-flex h-11 items-center gap-3 rounded-lg border border-white/25 bg-white/[0.03] pr-1.5 pl-4 font-mono text-[14px] text-white">
      <span className="text-brand select-none">$</span>
      <span>{command}</span>

      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Copied" : "Copy command"}
        title={copied ? "Copied!" : "Copy"}
        className={`grid size-8 cursor-pointer place-items-center rounded-md border-0 bg-transparent text-[#cfd5e6] transition-colors hover:bg-white/10 hover:text-white ${focusRing}`}
      >
        {copied ? (
          <FiCheck size={16} className="text-brand" />
        ) : (
          <FiCopy size={16} />
        )}
      </button>

      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Command copied to clipboard" : ""}
      </span>
    </div>
  );
}