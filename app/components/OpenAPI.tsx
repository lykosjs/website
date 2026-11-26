
"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import type { IconType } from "react-icons";
import {
  FiAlertTriangle,
  FiArrowRight,
  FiCheck,
  FiCopy,
  FiX,
} from "react-icons/fi";
import {
  LuBookOpenCheck,
  LuFileJson,
  LuLock,
  LuScanSearch,
} from "react-icons/lu";
import { SiOpenapiinitiative } from "react-icons/si";

/* ===========================================================
   OpenAPISection.tsx
   Same visual language as SimpleApiSection: guarantees on the
   left, one workbench window on the right. Toggle In sync /
   Drifted to see the code, the comparison and the result change.
   No scroll tracking or complex animations.
   =========================================================== */

type Proof = { icon: IconType; title: string; text: string };

const proofs: Proof[] = [
  {
    icon: LuScanSearch,
    title: "Checked against real routes",
    text: "Every documented endpoint must match a registered one.",
  },
  {
    icon: LuFileJson,
    title: "OpenAPI 3.1",
    text: "One config call. A clean, deterministic document.",
  },
  {
    icon: LuBookOpenCheck,
    title: "Swagger UI, bundled",
    text: "Served from your own server. No CDN, no inline scripts.",
  },
  {
    icon: LuLock,
    title: "Strict by default",
    text: "Typos and unknown rules fail loudly, never silently.",
  },
];

/* ---------- Code ---------- */

type CodeLine = {
  text: string;
  squiggle?: string;
  note?: string;
};

const buildCode = (drifted: boolean): CodeLine[] => [
  { text: "const openapi = new OpenAPI({" },
  { text: "  info: { title: 'Orders API', version: '1.0.0' }," },
  { text: "  securitySchemes: {" },
  { text: "    BearerAuth: { type: 'http', scheme: 'bearer' }," },
  { text: "  }," },
  { text: "  routes: {" },
  { text: "    listOrders: {" },
  { text: "      method: 'GET'," },
  { text: "      path: '/orders'," },
  { text: "      response: { 200: { description: 'Orders list' } }," },
  { text: "    }," },
  { text: "    getOrder: {" },
  { text: "      method: 'GET'," },
  drifted
    ? {
        text: "      path: '/orders/:orderId',",
        squiggle: "'/orders/:orderId'",
        note: "not registered",
      }
    : { text: "      path: '/orders/:id'," },
  { text: "      security: ['BearerAuth']," },
  { text: "      response: { 200: { description: 'Order found' } }," },
  { text: "    }," },
  { text: "  }," },
  { text: "})" },
  { text: "" },
  { text: "openapi.setup(app)" },
];

/* ---------- Syntax highlighting ---------- */

const TOKEN =
  /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`)|\b(const|new|true|false|null|undefined)\b|\b(\d+)\b|\b([A-Za-z_$][\w$]*)(?=\s*\()|\b([A-Z][A-Za-z0-9_$]*)\b/g;

const TOKEN_CLASS = [
  "",
  "text-slate-500 italic",
  "text-main-color",
  "text-main-color",
  "text-main-color",
  "text-main-color/80",
  "text-main-color",
];

function highlight(line: string): ReactNode[] {
  const output: ReactNode[] = [];
  let last = 0;

  for (const match of line.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    if (index > last) output.push(line.slice(last, index));

    const group = match.findIndex((value, i) => i > 0 && value !== undefined);

    output.push(
      <span key={index} className={TOKEN_CLASS[group]}>
        {match[0]}
      </span>,
    );

    last = index + match[0].length;
  }

  if (last < line.length) output.push(line.slice(last));
  return output;
}

function renderLine(line: CodeLine): ReactNode {
  if (!line.text) return " ";

  if (line.squiggle) {
    const at = line.text.indexOf(line.squiggle);

    if (at >= 0) {
      return (
        <>
          {highlight(line.text.slice(0, at))}
          <span className="text-main-color underline decoration-rose-400 decoration-wavy decoration-[1.5px] underline-offset-4">
            {line.squiggle}
          </span>
          {highlight(line.text.slice(at + line.squiggle.length))}
        </>
      );
    }
  }

  return highlight(line.text);
}

/* ---------- Helpers ---------- */

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-main-color";

function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
        visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard unavailable.
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Copied" : `Copy command: ${command}`}
      className={`group inline-flex h-11 cursor-pointer items-center gap-3 rounded-lg border border-main-color/25 pr-3 pl-4 text-sm transition-colors duration-300 hover:border-main-color ${focusRing}`}
    >
      <span className="text-main-color" aria-hidden="true">
        $
      </span>
      <code className="font-mono text-xs whitespace-nowrap text-white/80">
        {command}
      </code>
      <span
        className={`transition-colors duration-300 ${
          copied ? "text-main-color" : "text-white/45 group-hover:text-main-color"
        }`}
      >
        {copied ? <FiCheck size={14} /> : <FiCopy size={14} />}
      </span>
    </button>
  );
}

/* ---------- Component ---------- */

export default function OpenAPISection() {
  const [drifted, setDrifted] = useState(false);
  const uid = useId();
  const lines = buildCode(drifted);

  const rows = [
    { method: "GET", documented: "/orders", registered: "/orders", ok: true },
    {
      method: "GET",
      documented: drifted ? "/orders/:orderId" : "/orders/:id",
      registered: "/orders/:id",
      ok: !drifted,
    },
  ];

  const result: [string, string, boolean][] = drifted
    ? [
        [
          "Why",
          "GET /orders/:orderId is documented, but only GET /orders/:id is registered.",
          false,
        ],
        [
          "Result",
          "Parameter names must match exactly. Nothing is served until you fix it.",
          false,
        ],
      ]
    : [
        ["Swagger UI", "GET /docs", true],
        ["Document", "GET /docs/json", true],
      ];

  return (
    <section
      aria-labelledby={`${uid}-title`}
      className="overflow-x-clip bg-[#020817] font-sans text-white antialiased [&_a]:text-inherit [&_a]:no-underline"
    >
      {/* Heading */}
      <div className="mx-auto max-w-[1240px] px-6 pb-12 pt-16 sm:pb-16 sm:pt-20">
        <Reveal>
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold tracking-[0.18em] text-main-color">
              @lykosjs/openapi
            </span>

            <h2
              id={`${uid}-title`}
              className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              OpenAPI. <span className="text-main-color">No lies. No drift.</span>
            </h2>

            <p className="mt-3 text-sm leading-7 text-white/50">
              Describe your API once. LykosJS compares every endpoint you
              documented with the routes you really registered, then serves the
              result as OpenAPI 3.1 with Swagger UI. If the docs drift from the
              code, your app tells you before your users do.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Guarantees and workbench */}
      <div>
        <div className="mx-auto max-w-[1240px] px-6 py-8 sm:py-10">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            {/* Guarantees */}
            <div>
              <Reveal>
                <div className="mb-8">
                  <span className="text-xs font-semibold tracking-[0.18em] text-main-color uppercase">
                    What it checks
                  </span>

                  <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                    Docs that cannot lie.
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-white/50">
                    Four guarantees that keep your documentation honest.
                  </p>
                </div>
              </Reveal>

              <ul className="m-0 list-none border-y border-main-color/15 p-0">
                {proofs.map((proof) => (
                  <li
                    key={proof.title}
                    className="group flex items-start gap-4 border-b border-main-color/10 px-3 py-5 transition-colors duration-300 last:border-b-0 hover:bg-white/[0.025]"
                  >
                    <span className="mt-0.5 grid size-11 shrink-0 place-items-center rounded-lg border border-main-color/20 text-main-color transition-colors duration-300 group-hover:border-main-color group-hover:text-main-color">
                      <proof.icon size={20} aria-hidden="true" />
                    </span>

                    <div className="min-w-0">
                      <p className="text-base font-semibold text-white">
                        {proof.title}
                      </p>
                      <p className="mt-1 text-sm leading-6 text-white/50">
                        {proof.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <Reveal>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href="/docs/openapi"
                    className={`group inline-flex h-11 items-center gap-2 rounded-lg bg-main-color px-5 text-sm font-semibold !text-[#04122b] transition-colors duration-300 hover:bg-sky-200 ${focusRing}`}
                  >
                    Read the guide
                    <FiArrowRight
                      size={15}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>

                  <CopyCommand command="bun add @lykosjs/openapi" />
                </div>
              </Reveal>
            </div>

            {/* Workbench */}
            <div className="min-w-0">
              <Reveal>
                <figure className="m-0 flex min-w-0 flex-col overflow-hidden rounded-xl border border-main-color/20 bg-[#020817]">
                  <figcaption className="flex min-h-14 flex-wrap items-center justify-between gap-3 border-b border-main-color/15 bg-white/[0.025] px-4 py-2">
                    <span className="flex min-w-0 items-center gap-2.5 text-sm">
                      <SiOpenapiinitiative
                        size={14}
                        aria-hidden="true"
                        className="shrink-0 text-main-color"
                      />

                      <span className="truncate font-mono font-medium text-white/85">
                        openapi.ts
                      </span>
                    </span>

                    <div className="flex items-center gap-3">
                      <span className="hidden text-xs text-white/40 sm:inline">
                        Try changing the docs:
                      </span>

                      <div
                        role="group"
                        aria-label="Documentation state"
                        className="flex gap-1.5"
                      >
                        {[
                          { label: "In sync", value: false },
                          { label: "Drifted", value: true },
                        ].map((option) => {
                          const selected = drifted === option.value;

                          return (
                            <button
                              key={option.label}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => setDrifted(option.value)}
                              className={`h-8 cursor-pointer rounded-md border px-3 text-xs font-semibold transition-colors duration-200 ${focusRing} ${
                                selected
                                  ? option.value
                                    ? "border-rose-400 bg-rose-400 text-[#2a0710]"
                                    : "border-main-color bg-main-color text-[#04122b]"
                                  : "border-main-color/20 text-white/65 hover:border-main-color hover:text-main-color"
                              }`}
                            >
                              {option.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </figcaption>

                  <pre
                    tabIndex={0}
                    className={`m-0 overflow-auto py-4 font-mono text-[12px] leading-[22px] sm:text-[13px] ${focusRing}`}
                  >
                    <code className="block min-w-max">
                      {lines.map((line, index) => (
                        <span
                          key={index}
                          className={`flex min-h-[22px] items-center whitespace-pre ${
                            line.note
                              ? "bg-rose-400/[0.08] shadow-[inset_2px_0_0_theme(colors.rose.400)]"
                              : ""
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className="w-12 shrink-0 pr-4 text-right text-white/25 select-none"
                          >
                            {index + 1}
                          </span>

                          <span className="pr-5 text-white/80">
                            {renderLine(line)}
                          </span>

                          {line.note && (
                            <span className="pr-5 text-rose-400/80 italic select-none">
                              {"// "}
                              {line.note}
                            </span>
                          )}
                        </span>
                      ))}
                    </code>
                  </pre>

                  {/* Verification */}
                  <div
                    role="status"
                    aria-live="polite"
                    className="border-t border-main-color/15 bg-white/[0.02] px-4 py-6 sm:px-5"
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`grid size-10 shrink-0 place-items-center rounded-lg border transition-colors duration-300 ${
                          drifted
                            ? "border-rose-400 text-rose-400"
                            : "border-main-color bg-main-color text-[#04122b]"
                        }`}
                      >
                        {drifted ? (
                          <FiAlertTriangle size={18} aria-hidden="true" />
                        ) : (
                          <FiCheck
                            size={18}
                            strokeWidth={2.6}
                            aria-hidden="true"
                          />
                        )}
                      </span>

                      <div className="min-w-0">
                        <p className="font-mono text-xs text-white/40">
                          openapi.setup(app)
                        </p>
                        <p className="mt-0.5 text-base font-semibold tracking-tight">
                          {drifted
                            ? "Strict validation failed"
                            : "Docs match the code"}
                        </p>
                      </div>
                    </div>

                    {/* Documented vs registered */}
                    <div className="mt-6">
                      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_20px] gap-3 pb-2 text-[11px] text-white/40">
                        <span>Documented</span>
                        <span>Registered</span>
                        <span className="sr-only">Match</span>
                      </div>

                      {rows.map((row, index) => (
                        <div
                          key={index}
                          className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_20px] items-center gap-3 border-t border-main-color/10 py-3"
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            <span
                              className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold ${
                                row.ok
                                  ? "bg-main-color/10 text-main-color"
                                  : "bg-rose-400/10 text-rose-300"
                              }`}
                            >
                              {row.method}
                            </span>

                            <span
                              className={`truncate font-mono text-xs ${
                                row.ok ? "text-white/85" : "text-rose-300"
                              }`}
                            >
                              {row.documented}
                            </span>
                          </span>

                          <span className="flex min-w-0 items-center gap-2">
                            <span className="shrink-0 rounded bg-main-color/10 px-1.5 py-0.5 text-[10px] font-bold text-main-color">
                              {row.method}
                            </span>

                            <span className="truncate font-mono text-xs text-white/85">
                              {row.registered}
                            </span>
                          </span>

                          <span
                            className={`grid size-5 place-items-center rounded ${
                              row.ok
                                ? "bg-main-color text-[#04122b]"
                                : "bg-rose-400 text-[#2a0710]"
                            }`}
                            aria-label={row.ok ? "Match" : "Mismatch"}
                          >
                            {row.ok ? (
                              <FiCheck size={12} strokeWidth={3} />
                            ) : (
                              <FiX size={12} strokeWidth={3} />
                            )}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Result */}
                    <dl className="m-0 mt-4 grid gap-3 border-t border-main-color/10 pt-4 text-sm leading-6">
                      {result.map(([label, value, mono]) => (
                        <div
                          key={label}
                          className="grid grid-cols-[88px_1fr] gap-4"
                        >
                          <dt className="text-white/40">{label}</dt>
                          <dd
                            className={`m-0 ${
                              mono
                                ? "font-mono text-xs leading-6 text-white/85"
                                : "text-white/55"
                            }`}
                          >
                            {value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  {/* Status bar */}
                  <div
                    aria-hidden="true"
                    className="flex flex-wrap items-center gap-3 border-t border-main-color/15 bg-white/[0.02] px-4 py-3 sm:px-5"
                  >
                    <span
                      className={`rounded-md px-2.5 py-1 font-mono text-xs ${
                        drifted
                          ? "bg-rose-400/10 text-rose-400"
                          : "bg-main-color/10 text-main-color"
                      }`}
                    >
                      {drifted ? "1 problem" : "0 problems"}
                    </span>

                    <span className="text-xs text-white/40">TypeScript</span>
                  </div>
                </figure>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
