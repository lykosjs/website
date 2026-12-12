"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { Sora } from "next/font/google";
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
   Cinematic black and blue, matching Welcome.tsx.
   Drifted turns the whole workbench into an alarm.
   =========================================================== */

const sora = Sora({ subsets: ["latin"], display: "swap" });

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
  "text-[#9fe0ff]",
  "text-[#3d94ff]",
  "text-white",
  "text-white",
  "text-[#8fa8ff]",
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
          <span className="text-rose-200 underline decoration-rose-500 decoration-wavy decoration-[1.5px] underline-offset-4">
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
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-main-color";

const cinematicCss = `
  @keyframes lykos-api-shake {
    0%, 100% { transform: translateX(0); }
    20% { transform: translateX(-9px); }
    40% { transform: translateX(7px); }
    60% { transform: translateX(-4px); }
    80% { transform: translateX(2px); }
  }
  .lykos-api-shake { animation: lykos-api-shake .45s ease-out; }
  @media (prefers-reduced-motion: reduce) {
    .lykos-api-shake { animation: none; }
  }
`;

function Reveal({ children }: { children: ReactNode }) {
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
      className={`transition-[opacity,transform,filter] duration-1000 ease-out motion-reduce:transition-none ${
        visible
          ? "translate-y-0 opacity-100 blur-none"
          : "translate-y-8 opacity-0 blur-md"
      }`}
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
      className={`inline-flex h-[52px] max-w-full cursor-pointer items-center gap-3 rounded-full bg-white/[0.07] px-6 transition-colors duration-300 hover:bg-white/[0.13] ${focusRing}`}
    >
      <span className="text-main-color" aria-hidden="true">
        $
      </span>
      <code className="font-mono text-xs whitespace-nowrap text-white/85">
        {command}
      </code>
      <span className="text-white/60">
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
      className={`${sora.className} relative isolate overflow-x-clip bg-black text-white antialiased selection:bg-[#1677ff]/40`}
    >
      <style>{cinematicCss}</style>

      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,82,255,.32),transparent_30%),radial-gradient(ellipse_at_100%_65%,rgba(0,50,170,.25),transparent_40%)]" />

      <div className="mx-auto max-w-[1240px] px-6 py-28 sm:py-40">
        {/* Heading */}
        <Reveal>
          <div className="mx-auto max-w-4xl text-center">
            <span className="font-mono text-sm text-main-color">
              @lykosjs/openapi
            </span>

            <h2
              id={`${uid}-title`}
              className="mt-6 text-[clamp(44px,8.5vw,112px)] leading-[1.04] font-bold tracking-[-0.065em]"
            >
              <span className="block bg-gradient-to-b from-white to-[#8a9bb8] bg-clip-text pb-2 text-transparent">
                OpenAPI.
              </span>{" "}
              <span className="block bg-gradient-to-b from-[#bfe3ff] via-[#2f8cff] to-[#06266f] bg-clip-text pb-3 text-transparent drop-shadow-[0_0_40px_rgba(22,119,255,.45)]">
                No lies. No drift.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/55 sm:text-lg">
              Describe your API once. LykosJS compares every endpoint you
              documented with the routes you really registered, then serves the
              result as OpenAPI 3.1 with Swagger UI. If the docs drift from the
              code, your app tells you before your users do.
            </p>
          </div>
        </Reveal>

        {/* Guarantees and workbench */}
        <div className="mt-36 grid gap-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="min-w-0">
            <Reveal>
              <span className="text-lg font-medium text-main-color">
                What it checks
              </span>
              <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
                Docs that cannot lie.
              </h3>
              <p className="mt-5 text-base leading-8 text-white/55">
                Four guarantees that keep your documentation honest.
              </p>
            </Reveal>

            <ul className="m-0 mt-10 list-none p-0">
              {proofs.map((proof) => (
                <li
                  key={proof.title}
                  className="group relative flex items-start gap-5 py-7"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px bg-white/10"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 h-px w-0 bg-gradient-to-r from-[#bfe3ff] via-[#1677ff] to-transparent shadow-[0_0_14px_#1677ff] transition-[width] duration-700 group-hover:w-full"
                  />
                  <proof.icon
                    size={28}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-main-color drop-shadow-[0_0_12px_#1677ff]"
                  />
                  <div className="min-w-0">
                    <p className="text-lg font-semibold tracking-tight sm:text-xl">
                      {proof.title}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-white/50">
                      {proof.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/docs/openapi"
                className={`group inline-flex h-[52px] items-center gap-2 rounded-full bg-white px-8 text-sm font-semibold !text-black transition-shadow duration-500 hover:shadow-[0_0_48px_rgba(47,140,255,.85)] ${focusRing}`}
              >
                Read the guide
                <FiArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <CopyCommand command="bun add @lykosjs/openapi" />
            </div>
          </div>

          {/* Workbench */}
          <div className="min-w-0">
            <figure
              className={`m-0 min-w-0 overflow-hidden rounded-2xl bg-gradient-to-b transition-shadow duration-500 ${
                drifted
                  ? "lykos-api-shake from-[#230611] to-[#070104] shadow-[0_0_0_1px_rgba(244,63,94,.4),0_30px_120px_-20px_rgba(225,29,72,.6)]"
                  : "from-[#061434] to-[#01040d] shadow-[0_0_0_1px_rgba(47,140,255,.22),0_30px_120px_-20px_rgba(0,82,255,.55)]"
              }`}
            >
              <figcaption className="flex min-h-16 flex-wrap items-center justify-between gap-3 px-5 py-3">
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
                    className="flex gap-1 rounded-full bg-white/[0.07] p-1"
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
                          className={`h-8 cursor-pointer rounded-full px-4 text-xs font-semibold transition-colors duration-300 ${focusRing} ${
                            selected
                              ? option.value
                                ? "bg-rose-500 text-white"
                                : "bg-white text-black"
                              : "text-white/60 hover:text-white"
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
                          ? "bg-gradient-to-r from-rose-500/30 to-transparent shadow-[inset_2px_0_0_#fb7185]"
                          : ""
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="w-12 shrink-0 pr-4 text-right text-white/30 select-none"
                      >
                        {index + 1}
                      </span>
                      <span className="pr-5 text-white/80">
                        {renderLine(line)}
                      </span>
                      {line.note && (
                        <span className="pr-5 text-rose-400 italic select-none">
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
                className="border-t border-white/10 px-5 py-8"
              >
                <div
                  className={`flex items-center gap-4 ${
                    drifted ? "text-rose-500" : "text-main-color"
                  }`}
                >
                  {drifted ? (
                    <FiAlertTriangle
                      size={36}
                      aria-hidden="true"
                      className="shrink-0 drop-shadow-[0_0_14px_#e11d48]"
                    />
                  ) : (
                    <FiCheck
                      size={36}
                      aria-hidden="true"
                      className="shrink-0 drop-shadow-[0_0_14px_#1677ff]"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-white/40">
                      openapi.setup(app)
                    </p>
                    <p
                      className={`mt-1 text-2xl font-semibold tracking-tight text-white ${
                        drifted
                          ? "[text-shadow:0_0_24px_#e11d48]"
                          : "[text-shadow:0_0_24px_#1677ff]"
                      }`}
                    >
                      {drifted
                        ? "Strict validation failed"
                        : "Docs match the code"}
                    </p>
                  </div>
                </div>

                {/* Documented vs registered */}
                <div className="mt-7">
                  <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_20px] gap-3 pb-2 text-xs text-white/40">
                    <span>Documented</span>
                    <span>Registered</span>
                    <span className="sr-only">Match</span>
                  </div>

                  {rows.map((row, index) => (
                    <div
                      key={index}
                      className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_20px] items-center gap-3 border-t border-white/10 py-3 font-mono text-xs"
                    >
                      <span
                        className={`truncate ${
                          row.ok ? "text-white/85" : "text-rose-400"
                        }`}
                      >
                        <span className="mr-2 font-bold text-main-color">
                          {row.method}
                        </span>
                        {row.documented}
                      </span>
                      <span className="truncate text-white/85">
                        <span className="mr-2 font-bold text-main-color">
                          {row.method}
                        </span>
                        {row.registered}
                      </span>
                      <span
                        role="img"
                        aria-label={row.ok ? "Match" : "Mismatch"}
                        className={row.ok ? "text-main-color" : "text-rose-500"}
                      >
                        {row.ok ? <FiCheck size={16} /> : <FiX size={16} />}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Result */}
                <dl className="m-0 mt-2 grid gap-3 border-t border-white/10 pt-5 text-sm leading-6">
                  {result.map(([label, value, mono]) => (
                    <div key={label} className="grid grid-cols-[88px_1fr] gap-4">
                      <dt className="text-white/40">{label}</dt>
                      <dd
                        className={`m-0 ${
                          mono
                            ? "font-mono text-xs leading-6 text-white/85"
                            : "text-white/65"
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
                className="flex items-center gap-4 border-t border-white/10 px-5 py-4 font-mono text-xs"
              >
                <span className={drifted ? "text-rose-400" : "text-main-color"}>
                  {drifted ? "1 problem" : "0 problems"}
                </span>
                <span className="text-white/40">TypeScript</span>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}