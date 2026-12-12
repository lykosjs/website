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
   Benchmark page — LykosJS
   Cinematic black and blue, matching Welcome / Footer.
   Hero in the dark with rising sparks, results explorer below.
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
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-main-color";

const cinematicCss = `
  @keyframes bm-breathe {
    0%, 100% { opacity: .55; transform: scale(1); }
    50%      { opacity: 1;   transform: scale(1.08); }
  }
  @keyframes bm-flicker {
    0%, 100% { opacity: 1; }
    46% { opacity: 1; }
    48% { opacity: .5; }
    50% { opacity: 1; }
    53% { opacity: .75; }
    55% { opacity: 1; }
  }
  .bm-breathe { animation: bm-breathe 6s ease-in-out infinite; }
  .bm-flicker { animation: bm-flicker 5s linear infinite; }
  @media (prefers-reduced-motion: reduce) {
    .bm-breathe, .bm-flicker { animation: none; }
  }
`;

/* ---------- Scroll reveal ---------- */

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
      className={`transition-[opacity,transform,filter] duration-1000 ease-out motion-reduce:transition-none ${
        visible
          ? "translate-y-0 opacity-100 blur-none"
          : "translate-y-8 opacity-0 blur-md"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------- Blue sparks and short electric arcs ---------- */

function Sparks() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let running = false;
    let arc: { points: [number, number][]; life: number } | null = null;

    const spawn = (anywhere = false) => ({
      x: width / 2 + (Math.random() - 0.5) * width * 0.9,
      y: anywhere ? Math.random() * height : height + 10,
      vx: (Math.random() - 0.5) * 0.6,
      vy: -(0.5 + Math.random() * 2.2),
      size: 0.4 + Math.random() * 1.6,
      phase: Math.random() * Math.PI * 2,
    });

    let sparks: ReturnType<typeof spawn>[] = [];

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      sparks = Array.from({ length: width < 640 ? 50 : 120 }, () =>
        spawn(true),
      );
    };

    const makeArc = () => {
      let x = Math.random() < 0.5 ? width * 0.14 : width * 0.86;
      let y = height * (0.08 + Math.random() * 0.4);
      const points: [number, number][] = [[x, y]];
      for (let i = 0; i < 9; i++) {
        x += (Math.random() - 0.5) * 56;
        y += 10 + Math.random() * 24;
        points.push([x, y]);
      }
      return { points, life: 1 };
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";

      sparks.forEach((spark, i) => {
        spark.x += spark.vx + Math.sin(time / 600 + spark.phase) * 0.35;
        spark.y += spark.vy;
        if (spark.y < -10) sparks[i] = spawn();

        const alpha = Math.max(0, spark.y / height) * 0.9;
        ctx.strokeStyle = `rgba(80, 170, 255, ${alpha})`;
        ctx.lineWidth = spark.size;
        ctx.beginPath();
        ctx.moveTo(spark.x, spark.y);
        ctx.lineTo(spark.x - spark.vx * 6, spark.y - spark.vy * 5);
        ctx.stroke();
      });

      if (!arc && Math.random() < 0.008) arc = makeArc();

      if (arc) {
        ctx.shadowColor = "#1677ff";
        ctx.shadowBlur = 24;
        ctx.strokeStyle = `rgba(175, 220, 255, ${arc.life * Math.random()})`;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        arc.points.forEach(([x, y]) => ctx.lineTo(x, y));
        ctx.stroke();
        ctx.shadowBlur = 0;
        arc.life -= 0.06;
        if (arc.life <= 0) arc = null;
      }

      frame = requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        frame = requestAnimationFrame(draw);
      } else if (!entry.isIntersecting) {
        running = false;
        cancelAnimationFrame(frame);
      }
    });

    resize();
    observer.observe(canvas);
    window.addEventListener("resize", resize);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 size-full"
    />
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
      className={`${sora.className} min-h-screen overflow-x-clip bg-black text-white antialiased selection:bg-[#1677ff]/40 [&_a]:no-underline`}
    >
      <style>{cinematicCss}</style>
      <Navbar />

      {/* HERO */}
      <section className="relative isolate flex min-h-[600px] items-center justify-center overflow-hidden px-6 py-32 sm:min-h-[720px]">
        <div className="pointer-events-none absolute inset-0 -z-30">
          <Image
            src="/images/image-3.png"
            alt=""
            fill
            priority
            unoptimized
            className="object-cover object-center opacity-45 brightness-75 contrast-125"
          />
        </div>

        {/* Vignette and blue underlight */}
        <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_45%,rgba(0,0,0,.4)_0%,rgba(0,0,0,.25)_50%,rgba(0,0,0,.85)_100%)]" />
        <div className="bm-breathe pointer-events-none absolute inset-x-0 bottom-0 -z-20 h-3/5 bg-[radial-gradient(ellipse_at_50%_100%,rgba(0,82,255,.4),transparent_65%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-20 h-40 bg-gradient-to-t from-black to-transparent" />

        <Sparks />

        <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
          <Reveal>
            <h1 className="text-balance text-[clamp(44px,8vw,112px)] leading-[1.02] font-bold tracking-[-0.065em]">
              <span className="block bg-gradient-to-b from-white to-[#8a9bb8] bg-clip-text pb-2 text-transparent">
                Speed you can
              </span>
              <span className="bm-flicker block bg-gradient-to-b from-[#bfe3ff] via-[#2f8cff] to-[#06266f] bg-clip-text pb-3 text-transparent drop-shadow-[0_0_40px_rgba(22,119,255,.55)]">
                measure.
              </span>
            </h1>

            <div className="mx-auto mt-6 max-w-3xl">
              <p className="text-base leading-8 text-white/60 sm:text-lg">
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
                className={`group inline-flex h-[52px] items-center gap-2 rounded-full bg-white px-8 text-sm font-semibold !text-black transition-shadow duration-500 hover:shadow-[0_0_48px_rgba(47,140,255,.85)] ${focusRing}`}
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
                className={`group inline-flex h-[52px] items-center gap-2 rounded-full bg-white/[0.07] px-8 text-sm font-semibold text-white backdrop-blur-xl transition-colors duration-300 hover:bg-white/[0.14] ${focusRing}`}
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
      <section id="results" className="relative isolate scroll-mt-20 bg-black">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_0%_20%,rgba(0,71,214,.22),transparent_55%)]" />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#1677ff] to-transparent shadow-[0_0_18px_2px_#1677ff]"
        />

        <div className="mx-auto max-w-[1240px] px-6 py-24 sm:py-32">
          <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            {/* Test navigation */}
            <div>
              <Reveal>
                <div className="mb-10">
                  <span className="text-lg font-medium text-main-color">
                    Test scenario
                  </span>

                  <h2 className="mt-5 bg-gradient-to-b from-white to-[#8a9bb8] bg-clip-text pb-2 text-4xl leading-[1.1] font-semibold tracking-[-0.05em] text-transparent sm:text-6xl">
                    Pick a test.
                  </h2>

                  <p className="mt-5 text-base leading-8 text-white/55">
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
                      className={`group relative flex w-full cursor-pointer items-start gap-4 px-4 py-4 text-left transition-colors duration-500 ${focusRing}`}
                    >
                      {/* Hairline and light that follows the selected test */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-px bg-white/10"
                      />
                      <span
                        aria-hidden="true"
                        className={`absolute inset-y-0 left-0 w-px origin-top bg-gradient-to-b from-[#bfe3ff] via-[#2f8cff] to-transparent shadow-[0_0_14px_1px_#1677ff] transition-transform duration-500 ${
                          selected ? "scale-y-100" : "scale-y-0"
                        }`}
                      />
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1677ff]/15 to-transparent transition-opacity duration-500 ${
                          selected ? "opacity-100" : "opacity-0"
                        }`}
                      />

                      <span
                        className={`relative mt-0.5 w-6 shrink-0 font-mono text-[11px] transition-colors duration-500 ${
                          selected ? "text-main-color" : "text-white/25"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="relative min-w-0 flex-1">
                        <span
                          className={`block text-base font-semibold tracking-[-0.02em] transition-[color,text-shadow] duration-500 ${
                            selected
                              ? "text-white [text-shadow:0_0_22px_rgba(22,119,255,.8)]"
                              : "text-white/40 group-hover:text-white/80"
                          }`}
                        >
                          {item.label}
                        </span>

                        <span
                          className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                            selected
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <span className="overflow-hidden">
                            <span className="block pt-2 text-xs leading-5 text-white/50">
                              {item.detail}
                            </span>
                          </span>
                        </span>
                      </span>

                      <FiArrowRight
                        size={16}
                        aria-hidden="true"
                        className={`relative mt-1.5 shrink-0 transition-all duration-500 ${
                          selected
                            ? "translate-x-0 text-main-color opacity-100"
                            : "-translate-x-1 text-white/25 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                        }`}
                      />
                    </button>
                  );
                })}
                <span
                  aria-hidden="true"
                  className="block h-px bg-white/10"
                />
              </div>
            </div>

            {/* Results panel */}
            <div className="min-w-0">
              <Reveal>
                <figure
                  role="tabpanel"
                  id={`${uid}-panel`}
                  aria-labelledby={`${uid}-tab-${current.id}`}
                  className="m-0 flex min-w-0 flex-col overflow-hidden rounded-2xl bg-gradient-to-b from-[#061434]/95 to-[#01040d]/95 shadow-[0_0_0_1px_rgba(47,140,255,.22),0_30px_120px_-20px_rgba(0,82,255,.55)]"
                >
                  <figcaption className="flex min-h-14 flex-wrap items-center justify-between gap-3 px-5 pt-5">
                    <span className="flex min-w-0 items-center gap-2.5 text-sm">
                      <span className="hidden text-white/35 sm:inline">
                        benchmark /
                      </span>
                      <span className="truncate font-mono font-medium text-white/90">
                        {current.label}
                      </span>
                    </span>

                    <span className="shrink-0 text-xs font-medium text-main-color">
                      Final median
                    </span>
                  </figcaption>

                  <p className="m-0 px-5 pt-2 pb-5 font-mono text-xs text-white/40">
                    {current.detail}
                  </p>

                  <ol className="m-0 list-none p-0">
                    {items.map((item, index) => {
                      const lykos = item.fw.id === "lykosjs";

                      return (
                        <li
                          key={item.fw.id}
                          className={`relative px-5 py-5 ${
                            lykos
                              ? "bg-gradient-to-r from-[#1677ff]/[0.14] via-[#1677ff]/[0.04] to-transparent"
                              : ""
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-5 top-0 h-px bg-white/[0.08]"
                          />
                          {lykos && (
                            <span
                              aria-hidden="true"
                              className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-[#2f8cff] to-transparent shadow-[0_0_14px_1px_#1677ff]"
                            />
                          )}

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
                                  className="size-5 shrink-0 object-contain drop-shadow-[0_0_10px_#1677ff]"
                                />
                              )}

                              <span
                                className={`truncate text-sm font-semibold ${
                                  lykos
                                    ? "text-main-color [text-shadow:0_0_18px_rgba(22,119,255,.7)]"
                                    : "text-white/85"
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
                            className="mt-3.5 h-[3px] overflow-hidden rounded-full bg-white/10"
                          >
                            <div
                              className={`h-full rounded-full transition-[width] duration-700 ease-out motion-reduce:transition-none ${
                                lykos
                                  ? "bg-gradient-to-r from-[#1677ff] to-[#bfe3ff] shadow-[0_0_16px_2px_#1677ff]"
                                  : "bg-white/30"
                              }`}
                              style={{
                                width: `${Math.min(100, Math.max(item.bar, 1.5))}%`,
                              }}
                            />
                          </div>

                          {item.meta.length > 0 && (
                            <dl className="m-0 mt-3.5 flex flex-wrap gap-x-6 gap-y-1 font-mono text-xs">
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

                  <div className="relative flex flex-wrap items-start gap-3 px-5 py-5">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-[#1677ff]/70 to-transparent"
                    />

                    <span className="shrink-0 text-xs font-medium text-main-color">
                      Final median
                    </span>

                    <p
                      aria-live="polite"
                      className="m-0 text-xs leading-6 text-white/55"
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
        <div className="mx-auto max-w-[1240px] px-6 pb-24 sm:pb-32">
          <Reveal>
            <details className="group relative px-1 py-6">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#1677ff]/70 to-transparent shadow-[0_0_18px_2px_rgba(22,119,255,.5)]"
              />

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

              <div className="mt-6 grid gap-8 text-sm leading-7 text-white/50 md:grid-cols-3">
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