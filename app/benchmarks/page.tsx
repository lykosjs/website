"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import Image from "next/image";
import { Sora } from "next/font/google";
import { FiArrowRight, FiArrowUpRight, FiGithub, FiInfo } from "react-icons/fi";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const sora = Sora({ subsets: ["latin"], display: "swap" });

/* ===========================================================
   Benchmark page
   Hero (background image, title, buttons) + results explorer.
   =========================================================== */

type TestId =
  | "overall"
  | "hello"
  | "json"
  | "large"
  | "cpu"
  | "dynamic"
  | "jwt"
  | "validation"
  | "pipeline"
  | "websocket"
  | "stress"
  | "memory";
type Meta = [label: string, value: string, warn?: boolean];

const LOGO = "/favicon.ico";
const REPO = "https://github.com/lykosjs/benchmarks";
const DURATION = 10;
const ROUNDS = 2;

/* Order matters: every data row below follows this order. */
const FW = [
  { id: "lykosjs", name: "LykosJS", tech: "Bun", score: 68.2 },
  { id: "gin", name: "Gin", tech: "Go", score: 88.2 },
  { id: "express", name: "Express.js", tech: "Node.js", score: 33.0 },
  { id: "nest", name: "NestJS", tech: "Node.js", score: 29.9 },
  { id: "elysia", name: "Elysia.js", tech: "Bun", score: 80.0 },
];

const TESTS: { id: TestId; label: string; detail: string }[] = [
  {
    id: "overall",
    label: "Overall",
    detail:
      "Official mean score across 11 scenarios, each normalized to the best result.",
  },
  {
    id: "hello",
    label: "Hello World",
    detail: "GET / · 256 connections · tiny JSON",
  },
  {
    id: "json",
    label: "JSON",
    detail: "GET /json · 256 connections · 50 items",
  },
  {
    id: "large",
    label: "Large payload",
    detail: "GET /large · 64 connections · ~400KB response",
  },
  {
    id: "cpu",
    label: "CPU-bound",
    detail: "GET /compute · 100 connections · fib(25)",
  },
  {
    id: "dynamic",
    label: "Dynamic routes",
    detail: "GET /users/:id/posts/:postId · 256 connections",
  },
  {
    id: "jwt",
    label: "JWT verify",
    detail: "HS256 verification · 256 connections",
  },
  {
    id: "validation",
    label: "Validation",
    detail: "POST body validation · 256 connections",
  },
  {
    id: "pipeline",
    label: "Pipelining",
    detail: "GET /json · 256 connections · pipelining ×10",
  },
  {
    id: "websocket",
    label: "Socket.IO",
    detail: "Socket.IO echo · 50 clients · messages per second",
  },
  {
    id: "stress",
    label: "Stress",
    detail: "GET /json · 1,000 concurrent connections",
  },
  {
    id: "memory",
    label: "Memory usage",
    detail: "RSS · idle, peak load, and 5 seconds after load",
  },
];

/* ---------- Data (final median of 2 rounds) ----------
   Row = [req/s, avg ms, p99 ms, errors, max ms]
   Framework order: LykosJS, Gin, Express, Nest, Elysia
*/

const D: Record<Exclude<TestId, "overall" | "memory">, number[][]> = {
  hello: [
    [50065, 5.07, 9.0, 0, 53],
    [68263, 3.25, 8.5, 0, 75],
    [26526, 9.52, 17.5, 0, 60],
    [24328, 10.43, 17.5, 0, 68],
    [60317, 3.91, 7.5, 0, 56],
  ],
  json: [
    [36473, 7.09, 11.0, 0, 57],
    [35773, 6.71, 36.5, 0, 335],
    [16702, 15.22, 30.0, 0, 82],
    [15115, 16.86, 29.5, 0, 100],
    [45436, 5.37, 8.5, 0, 55],
  ],
  large: [
    [1657, 39.39, 91.0, 0, 163],
    [1563, 40.84, 139.5, 0, 349],
    [742, 85.72, 113.0, 0, 210],
    [776, 82.03, 100.0, 0, 192],
    [2057, 31.13, 71.0, 0, 133],
  ],
  cpu: [
    [2437, 40.58, 50.0, 0, 68],
    [16467, 5.96, 51.5, 0, 158],
    [1605, 61.75, 83.5, 0, 165],
    [1609, 61.57, 80.0, 0, 143],
    [2450, 40.45, 52.0, 0, 61],
  ],
  dynamic: [
    [49059, 4.88, 10.5, 0, 65],
    [72512, 3.03, 8.5, 0, 85],
    [25046, 10.0, 26.0, 0, 116],
    [22026, 11.47, 20.5, 0, 94],
    [61280, 3.99, 9.5, 0, 61],
  ],
  jwt: [
    [28653, 8.88, 13.5, 0, 68],
    [68788, 3.23, 23.5, 0, 99],
    [8030, 31.53, 55.5, 0, 139],
    [7722, 32.64, 48.0, 0, 176],
    [27891, 8.71, 13.5, 0, 58],
  ],
  validation: [
    [13078, 19.11, 30.0, 0, 83],
    [66540, 3.35, 10.5, 0, 82],
    [19646, 12.82, 24.0, 0, 84],
    [13350, 19.66, 32.5, 0, 109],
    [49253, 5.1, 10.5, 0, 56],
  ],
  pipeline: [
    [50792, 49.99, 83.5, 0, 125],
    [60840, 41.39, 314.5, 0, 985],
    [21764, 117.03, 611.5, 0, 2902],
    [20699, 122.62, 423.0, 0, 3895],
    [57104, 44.44, 72.5, 0, 100],
  ],
  websocket: [
    [66161, 0.76, 2.0, 0, 5.8],
    [43295, 1.16, 4.6, 0, 46.0],
    [34070, 1.47, 4.3, 0, 24.1],
    [30127, 1.66, 4.1, 0, 17.9],
    [59294, 0.84, 2.5, 0, 23.7],
  ],
  stress: [
    [34454, 29.68, 48.0, 0, 146],
    [38606, 31.6, 62.0, 454, 270],
    [16409, 106.97, 1559.0, 1624, 4566],
    [14501, 121.41, 873.5, 1508, 3661],
    [38757, 26.27, 50.0, 0, 181],
  ],
};

/* Memory (MB): [idle, peak, after +5s, growth] */
const MEM = [
  [40.2, 55.3, 45.2, 5.0],
  [16.5, 110.5, 110.5, 94.0],
  [70.8, 151.7, 117.7, 46.9],
  [85.2, 163.5, 131.8, 46.6],
  [39.8, 58.4, 47.9, 8.1],
];

/* ---------- Helpers ---------- */

const nf = new Intl.NumberFormat("en-US");
const num = (v: number) => nf.format(Math.round(v));
const ms = (v: number) =>
  v >= 1000
    ? `${(v / 1000).toFixed(1)} s`
    : `${v >= 100 ? Math.round(v) : v.toFixed(1)} ms`;

function build(test: TestId) {
  const lykosIndex = (list: { fw: (typeof FW)[number] }[]) =>
    list.findIndex((row) => row.fw.id === "lykosjs");

  if (test === "overall") {
    const items = FW.map((fw) => ({
      fw,
      key: fw.score,
      value: fw.score.toFixed(1),
      unit: "/ 100",
      bar: fw.score,
      meta: [] as Meta[],
    })).sort((a, b) => b.key - a.key);

    const i = lykosIndex(items);
    const summary =
      i === 0
        ? `LykosJS has the highest overall score (${items[0].value}).`
        : `${items[0].fw.name} has the highest overall score. LykosJS ranks #${i + 1} with ${items[i].value} / 100.`;

    return { items, summary };
  }

  const mem = test === "memory";
  const unit = mem ? "MB growth" : test === "websocket" ? "msg/s" : "req/s";

  const base = FW.map((fw, i) => {
    const r = mem ? MEM[i] : D[test][i];
    return { fw, r, key: mem ? r[3] : r[0] };
  }).sort((a, b) => (mem ? a.key - b.key : b.key - a.key));

  const top = base[0].key;

  const items = base.map(({ fw, r, key }) => {
    let meta: Meta[];

    if (mem) {
      meta = [
        ["Idle", `${r[0].toFixed(1)} MB`],
        ["Peak", `${r[1].toFixed(1)} MB`],
        ["After +5s", `${r[2].toFixed(1)} MB`],
      ];
    } else {
      const errors = r[3] ?? 0;
      meta = [
        ["Avg", ms(r[1])],
        ["P99", ms(r[2])],
      ];
      if (r[4] !== undefined) meta.push(["Max", ms(r[4])]);
      meta.push([
        "Errors",
        num(errors),
        errors / Math.max(r[0] * DURATION * ROUNDS, 1) > 0.01,
      ]);
    }

    return {
      fw,
      key,
      value: mem ? key.toFixed(1) : num(key),
      unit,
      bar: mem ? (top / key) * 100 : (key / top) * 100,
      meta,
    };
  });

  const i = lykosIndex(items);
  let summary: string;

  if (mem) {
    summary =
      i === 0
        ? `LykosJS has the lowest post-load memory growth at ${items[0].value} MB.`
        : `${items[0].fw.name} has the lowest memory growth. LykosJS ranks #${i + 1} at ${items[i].value} MB growth.`;
  } else {
    summary =
      i === 0
        ? `LykosJS leads with ${items[0].value} ${unit}.`
        : `${items[0].fw.name} leads with ${items[0].value} ${unit}. LykosJS ranks #${i + 1} at ${Math.round(
            (items[i].key / top) * 100,
          )}% of the leader.`;
  }

  return { items, summary };
}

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
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------- Page ---------- */

export default function BenchmarkPage() {
  const [active, setActive] = useState(0);

  const uid = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const current = TESTS[active];

  const { items, summary } = useMemo(() => build(current.id), [current.id]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"];
    if (!keys.includes(event.key)) return;

    event.preventDefault();
    const direction =
      event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1;
    const next = (active + direction + TESTS.length) % TESTS.length;

    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <main
      className={`${sora.className} min-h-screen overflow-x-clip bg-[#020817] text-white antialiased selection:bg-main-color/30 [&_a]:no-underline`}
    >
      <Navbar />

      {/* HERO */}
      <section className="relative isolate flex min-h-[560px] items-center justify-center overflow-hidden px-6 py-28 sm:min-h-[640px]">
        {/* Background Image */}
        <div className="pointer-events-none absolute inset-0 -z-20">
          <Image
            src="/images/image-3.png"
            alt=""
            fill
            priority
            unoptimized
            className="object-cover opacity-30"
          />
        </div>

        <div className="pointer-events-none absolute inset-0 -z-10 bg-[#020817]/65" />

        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#020817]/30 via-transparent to-[#020817]" />

        <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
          <Reveal>
            <h1 className="text-balance text-[clamp(42px,7vw,88px)] leading-[1.08] font-semibold tracking-[-0.055em]">
              Speed you can
              <span className="mt-2 block text-main-color">measure.</span>
            </h1>

            <div className="mx-auto mt-4 max-w-3xl">
              <p className="text-sm leading-7 text-white/50 sm:text-base">
                Compare five frameworks through one unified API across eleven
                benchmark scenarios. Explore real-world performance metrics,
                including throughput, latency, error rates, and memory usage.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#results"
                className={`group inline-flex h-12 items-center gap-2 rounded-lg bg-main-color px-7 text-sm font-semibold text-[#04122b] transition-colors duration-300 hover:bg-sky-200 ${focusRing}`}
              >
                View results
                <FiArrowRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>

              <a
                href={REPO}
                target="_blank"
                rel="noopener noreferrer"
                className={`group inline-flex h-12 items-center gap-2 rounded-lg border border-main-color/25 bg-[#07152b]/80 px-7 text-sm font-semibold text-white transition-colors duration-300 hover:border-sky-300 hover:bg-[#0b1c34] ${focusRing}`}
              >
                <FiGithub size={16} aria-hidden="true" />
                Explore the benchmarks
                <FiArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* EXPLORER */}
      <section
        id="results"
        className="scroll-mt-20 border-t border-main-color/15 bg-[#03020c]"
      >
        <div className="mx-auto max-w-[1240px] px-6 py-16 sm:py-20">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            {/* Test navigation */}
            <div>
              <Reveal>
                <div className="mb-8">
                  <span className="text-xs font-semibold tracking-[0.18em] text-main-color uppercase">
                    Test scenario
                  </span>

                  <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                    Pick a test.
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-white/50">
                    Five frameworks, one identical API, eleven benchmark
                    scenarios. Each scenario is ranked on its own. Overall uses
                    the official score across all of them.
                  </p>
                </div>
              </Reveal>

              <div
                role="tablist"
                aria-label="Benchmark scenarios"
                aria-orientation="vertical"
                onKeyDown={onKeyDown}
                className="border-y border-main-color/15"
              >
                {TESTS.map((item, index) => {
                  const selected = index === active;

                  return (
                    <button
                      key={item.id}
                      ref={(element) => {
                        tabRefs.current[index] = element;
                      }}
                      id={`${uid}-tab-${item.id}`}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      aria-controls={`${uid}-panel`}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setActive(index)}
                      className={`group relative flex w-full cursor-pointer items-start gap-4 border-b border-main-color/10 px-3 py-3.5 text-left transition-colors duration-300 last:border-b-0 hover:bg-white/[0.025] ${focusRing}`}
                    >
                      <span
                        className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border font-mono text-[11px] transition-colors duration-300 ${
                          selected
                            ? "border-main-color bg-main-color text-[#04122b]"
                            : "border-main-color/20 text-main-color group-hover:border-main-color group-hover:text-main-color"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span
                          className={`block text-sm font-semibold transition-colors duration-300 ${
                            selected
                              ? "text-white"
                              : "text-white/65 group-hover:text-white"
                          }`}
                        >
                          {item.label}
                        </span>

                        <span
                          className={`grid transition-[grid-template-rows,opacity] duration-300 ${
                            selected
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <span className="overflow-hidden">
                            <span className="block pt-1.5 text-xs leading-5 text-white/50">
                              {item.detail}
                            </span>
                          </span>
                        </span>
                      </span>

                      <FiArrowRight
                        size={16}
                        aria-hidden="true"
                        className={`mt-2 shrink-0 transition-all duration-300 ${
                          selected
                            ? "translate-x-0 text-main-color opacity-100"
                            : "-translate-x-1 text-white/25 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Results panel */}
            <div className="min-w-0">
              <Reveal>
                <figure
                  role="tabpanel"
                  id={`${uid}-panel`}
                  aria-labelledby={`${uid}-tab-${current.id}`}
                  className="m-0 flex min-w-0 flex-col overflow-hidden rounded-xl border border-main-color/20 bg-[#020817]"
                >
                  <figcaption className="flex min-h-14 flex-wrap items-center justify-between gap-3 border-b border-main-color/15 bg-white/[0.025] px-4 py-2">
                    <span className="flex min-w-0 items-center gap-2.5 text-sm">
                      <span className="hidden text-white/35 sm:inline">
                        benchmark /
                      </span>
                      <span className="truncate font-mono font-medium text-white/85">
                        {current.label}
                      </span>
                    </span>

                    <span className="shrink-0 rounded-md bg-main-color/10 px-2.5 py-1 font-mono text-xs text-main-color">
                      Final median
                    </span>
                  </figcaption>

                  <p className="m-0 border-b border-main-color/10 px-4 py-3 font-mono text-xs text-white/40 sm:px-5">
                    {current.detail}
                  </p>

                  <ol className="m-0 list-none p-0">
                    {items.map((item, index) => {
                      const lykos = item.fw.id === "lykosjs";

                      return (
                        <li
                          key={item.fw.id}
                          className={`border-b border-main-color/10 px-4 py-4 last:border-b-0 sm:px-5 ${
                            lykos
                              ? "bg-main-color/[0.045] shadow-[inset_2px_0_0_var(--color-main-color)]"
                              : ""
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <span className="flex min-w-0 items-center gap-3">
                              <span className="w-5 font-mono text-xs text-white/30">
                                {index + 1}
                              </span>

                              {lykos && (
                                <Image
                                  src={LOGO}
                                  alt=""
                                  width={40}
                                  height={40}
                                  unoptimized
                                  className="size-5 shrink-0 object-contain"
                                />
                              )}

                              <span
                                className={`truncate text-sm font-semibold ${
                                  lykos ? "text-main-color" : "text-white/85"
                                }`}
                              >
                                {item.fw.name}
                              </span>

                              <span className="shrink-0 text-xs text-white/35">
                                {item.fw.tech}
                              </span>
                            </span>

                            <span className="shrink-0 font-mono text-sm text-white/90 tabular-nums">
                              {item.value}
                              <span className="ml-1.5 text-[11px] text-white/35">
                                {item.unit}
                              </span>
                            </span>
                          </div>

                          <div
                            aria-hidden="true"
                            className="mt-3 h-[3px] overflow-hidden rounded-full bg-white/10"
                          >
                            <div
                              className={`h-full rounded-full transition-[width] duration-500 ease-out motion-reduce:transition-none ${
                                lykos ? "bg-main-color" : "bg-white/35"
                              }`}
                              style={{
                                width: `${Math.min(100, Math.max(item.bar, 1.5))}%`,
                              }}
                            />
                          </div>

                          {item.meta.length > 0 && (
                            <dl className="m-0 mt-3 flex flex-wrap gap-x-6 gap-y-1 font-mono text-xs">
                              {item.meta.map(([label, value, warn]) => (
                                <div key={label} className="flex gap-2">
                                  <dt className="text-white/35">{label}</dt>
                                  <dd
                                    className={`m-0 tabular-nums ${
                                      warn ? "text-rose-400" : "text-white/70"
                                    }`}
                                  >
                                    {value}
                                  </dd>
                                </div>
                              ))}
                            </dl>
                          )}
                        </li>
                      );
                    })}
                  </ol>

                  <div className="flex flex-wrap items-start gap-3 border-t border-main-color/15 bg-white/[0.02] px-4 py-4 sm:px-5">
                    <span className="shrink-0 rounded-md bg-main-color/10 px-2.5 py-1 font-mono text-xs text-main-color">
                      Final median
                    </span>

                    <p
                      aria-live="polite"
                      className="m-0 text-xs leading-6 text-white/50"
                    >
                      {summary}
                    </p>
                  </div>
                </figure>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Methodology */}
        <div className="mx-auto max-w-[1240px] px-6 pb-16 sm:pb-20">
          <Reveal>
            <details className="group rounded-xl border border-main-color/15 bg-white/[0.02] px-6 py-5">
              <summary
                className={`inline-flex cursor-pointer list-none items-center gap-2 rounded-md text-sm font-semibold text-white/60 transition-colors hover:text-main-color [&::-webkit-details-marker]:hidden ${focusRing}`}
              >
                <FiInfo size={15} aria-hidden="true" />
                Test methodology
                <span
                  aria-hidden="true"
                  className="ml-1 text-lg leading-none transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>

              <div className="mt-5 grid gap-6 text-xs leading-6 text-white/50 md:grid-cols-3">
                <p>
                  <span className="font-semibold text-white/85">Setup. </span>
                  Autocannon, {DURATION}s per run after a 3s warmup, 4 client
                  workers. Intel Core i5-1235U (12 cores), Windows, 7.6GB RAM.
                  Two rounds with rotating server order.
                </p>

                <p>
                  <span className="font-semibold text-white/85">Numbers. </span>
                  Req/s counts successful (2xx) responses only. Errors are
                  connection failures reported by autocannon. Socket.IO is
                  measured in messages/s.
                </p>

                <p>
                  <span className="font-semibold text-white/85">Caveats. </span>
                  Client and servers shared one laptop. Gin uses multiple CPU
                  cores by default, while Bun and Node ran as single processes,
                  which matters most in the CPU-bound test. RSS growth is
                  measured five seconds after load. Results are
                  machine-specific.
                </p>
              </div>
            </details>
          </Reveal>
        </div>
      </section>
      <Footer />
    </main>
  );
}
