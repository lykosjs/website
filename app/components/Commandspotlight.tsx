"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent, ReactNode } from "react";
import { Manrope } from "next/font/google";
import { Reveal } from "./welcome/Reveal";
import Label from "./Label";


const manrope = Manrope({ subsets: ["latin"], display: "swap" });

const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E")`;

const segments = [
  { text: "bun", note: "Runtime" },
  { text: "create", note: "Scaffold" },
  { text: "lykosjs", note: "Framework" },
  { text: "my-app", note: "Your project" },
] as const;

const offsets = segments.reduce<number[]>((list, segment, i) => {
  list.push(i === 0 ? 0 : list[i - 1] + segments[i - 1].text.length);
  return list;
}, []);

const REST = 0.5;

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-main-color";

const gradientText =
  "bg-gradient-to-b from-white via-[#9fd0ff] to-[#3d8dff] bg-clip-text text-transparent";

const letterStyle: CSSProperties = {
  color:
    "color-mix(in srgb, #a9d6ff calc(var(--l, 0) * 100%), rgba(255, 255, 255, .13))",
  textShadow:
    "0 0 calc(var(--l, 0) * 28px) rgba(22, 119, 255, var(--l, 0)), 0 0 calc(var(--l, 0) * 90px) rgba(22, 119, 255, calc(var(--l, 0) * .7))",
};

const cinematicCss = `
  @keyframes cs-breathe {
    0%, 100% { opacity: .55; transform: scale(1); }
    50%      { opacity: 1;   transform: scale(1.08); }
  }
  .cs-breathe { animation: cs-breathe 6s ease-in-out infinite; }

  @media (prefers-reduced-motion: reduce) {
    .cs-breathe { animation: none; }
    .cs-letter { transition: none !important; }
  }
`;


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

    const spawn = (anywhere = false) => ({
      x: width / 2 + (Math.random() - 0.5) * width * 0.9,
      y: anywhere ? Math.random() * height : height + 10,
      vx: (Math.random() - 0.5) * 0.6,
      vy: -(0.4 + Math.random() * 1.9),
      size: 0.4 + Math.random() * 1.5,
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
      sparks = Array.from({ length: width < 640 ? 30 : 64 }, () =>
        spawn(true),
      );
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";

      sparks.forEach((spark, i) => {
        spark.x += spark.vx + Math.sin(time / 600 + spark.phase) * 0.35;
        spark.y += spark.vy;
        if (spark.y < -10) sparks[i] = spawn();

        const alpha = Math.max(0, spark.y / height) * 0.7;
        ctx.strokeStyle = `rgba(80, 170, 255, ${alpha})`;
        ctx.lineWidth = spark.size;
        ctx.beginPath();
        ctx.moveTo(spark.x, spark.y);
        ctx.lineTo(spark.x - spark.vx * 6, spark.y - spark.vy * 5);
        ctx.stroke();
      });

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


type LetterRef = { el: HTMLSpanElement; seg: number };

export default function CommandSpotlight() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const lettersRef = useRef<LetterRef[]>([]);
  const engaged = useRef(false);
  const raf = useRef(0);

  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);

  const paint = (level: (letter: LetterRef) => number) => {
    lettersRef.current.forEach((letter) => {
      if (letter?.el) letter.el.style.setProperty("--l", String(level(letter)));
    });
  };

  const paintSegment = (seg: number) =>
    paint((letter) => (letter.seg === seg ? 1 : 0));

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const apply = () => {
      setReduced(mq.matches);
      if (mq.matches) {
        setActive(-1);
        paint(() => REST);
      }
    };

    apply();
    mq.addEventListener("change", apply);

    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (reduced) return;

    const id = window.setInterval(() => {
      if (!engaged.current) {
        setActive((current) => (current + 1) % segments.length);
      }
    }, 2000);

    return () => window.clearInterval(id);
  }, [reduced]);

  useEffect(() => {
    if (reduced || engaged.current) return;
    paintSegment(active);
  }, [active, reduced]);

  useEffect(() => {
    return () => cancelAnimationFrame(raf.current);
  }, []);

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    engaged.current = true;

    const { clientX: x, clientY: y } = e;

    if (raf.current) return;

    raf.current = requestAnimationFrame(() => {
      raf.current = 0;

      const root = rootRef.current;

      if (root) {
        const rect = root.getBoundingClientRect();
        root.style.setProperty("--mx", `${x - rect.left}px`);
        root.style.setProperty("--my", `${y - rect.top}px`);
      }

      let nearest = 0;
      let nearestDist = Infinity;

      lettersRef.current.forEach((letter) => {
        if (!letter?.el) return;

        const rect = letter.el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const distance = Math.hypot(cx - x, cy - y);
        const radius = Math.max(90, rect.height * 1.5);
        const value = Math.max(0, 1 - distance / radius) ** 2;

        letter.el.style.setProperty("--l", value.toFixed(3));

        if (distance < nearestDist) {
          nearestDist = distance;
          nearest = letter.seg;
        }
      });

      setActive(nearest);
    });
  };

  const onPointerLeave = () => {
    engaged.current = false;

    if (reduced) {
      setActive(-1);
      paint(() => REST);
    } else {
      paintSegment(active);
    }
  };

  const renderSegment = (i: number) => {
    const segment = segments[i];
    const lit = active === i;

    return (
      <span
        key={segment.text}
        tabIndex={0}
        onFocus={() => {
          engaged.current = true;
          setActive(i);
          paintSegment(i);
        }}
        onBlur={() => {
          engaged.current = false;
        }}
        className={`relative inline-block cursor-default pt-7 outline-none select-none ${focusRing}`}
        aria-label={`${segment.text}, ${segment.note}`}
      >
        <span
          aria-hidden="true"
          className={`absolute top-0 left-1 text-xs font-medium tracking-normal whitespace-nowrap transition-all duration-500 sm:text-sm ${
            lit
              ? "translate-y-0 text-main-color opacity-100 [text-shadow:0_0_18px_#1677ff]"
              : "translate-y-1 opacity-0"
          }`}
        >
          {segment.note}
        </span>

        <span aria-hidden="true" className="block">
          {[...segment.text].map((char, j) => (
            <span
              key={j}
              ref={(el) => {
                if (el) lettersRef.current[offsets[i] + j] = { el, seg: i };
              }}
              style={letterStyle}
              className="cs-letter inline-block text-white/15 transition-[color,text-shadow] duration-300 ease-out"
            >
              {char}
            </span>
          ))}
        </span>
      </span>
    );
  };

  return (
    <section
      aria-label="LykosJS installation command"
      className={`${manrope.className} relative isolate overflow-hidden bg-black px-3 py-24 text-white antialiased selection:bg-[#1677ff]/40 sm:px-5 sm:py-36`}
    >
      <style>{cinematicCss}</style>

      <div className="relative isolate mx-auto max-w-375">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-6 -bottom-10 -z-10 h-2/3 rounded-[64px] bg-[#0b3cc9]/20 blur-[120px]"
        />

        <div
          ref={rootRef}
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
          className="relative isolate overflow-hidden rounded-[40px] bg-[#010206] px-6 py-24 shadow-[0_40px_160px_-40px_rgba(0,82,255,.55)] ring-1 ring-white/10 sm:rounded-[56px] sm:px-12 sm:py-32"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-20 opacity-[.22] mix-blend-overlay"
            style={{ backgroundImage: GRAIN }}
          />
          <div
            aria-hidden="true"
            className="cs-breathe pointer-events-none absolute inset-x-0 bottom-0 -z-20 h-1/2 bg-[radial-gradient(ellipse_at_50%_100%,rgba(0,82,255,.2),transparent_65%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_45%,rgba(0,0,0,0)_0%,rgba(0,0,0,.55)_65%,#000_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-linear-to-r from-transparent via-white/30 to-transparent"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(520px circle at var(--mx, 50%) var(--my, 50%), rgba(22,119,255,.13), transparent 70%)",
            }}
          />

          <Sparks />

          <div className="mx-auto max-w-310">
            <Reveal>
              <div className="mx-auto max-w-3xl text-center">
                <Label>Get Started</Label>

                <h2 className="mt-10 text-balance text-[clamp(38px,6.6vw,100px)] leading-[1.03] font-medium tracking-[-0.055em]">
                  <span className="block text-white">Start building</span>{" "}
                  <span
                    className={`block pb-3 drop-shadow-[0_0_40px_rgba(22,119,255,.4)] ${gradientText}`}
                  >
                    with LykosJS.
                  </span>
                </h2>

                <p className="mx-auto mt-8 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
                  Create your next backend project in seconds with a single
                  command. Simple setup, ready for real engineering.
                </p>
              </div>
            </Reveal>

            <Reveal className="mt-20">
              <div className="relative -mt-4 flex min-h-45 items-center justify-center sm:min-h-57.5">
                <div className="flex flex-col items-center text-center text-[clamp(38px,9.5vw,132px)] leading-[1.1] font-semibold tracking-[-0.06em] sm:leading-[1.15]">
                  <div className="flex flex-wrap justify-center gap-x-[0.24em]">
                    {renderSegment(0)}
                    {renderSegment(1)}
                  </div>

                  <div className="flex flex-wrap justify-center gap-x-[0.24em]">
                    {renderSegment(2)}
                    {renderSegment(3)}
                  </div>
                </div>
              </div>

              <div className="mt-14">
                <div
                  aria-hidden="true"
                  className="h-px bg-linear-to-r from-transparent via-white/20 to-transparent"
                />

                <div className="flex flex-col items-center justify-between gap-5 pt-7 sm:flex-row">
                  <p className="m-0 text-sm text-white/45">
                    Ready to build your next project?
                  </p>

                  <code className="rounded-full bg-white/8 px-6 py-3 font-mono text-xs text-white/80 ring-1 ring-white/15 backdrop-blur-xl sm:text-sm">
                    <span className="mr-2 text-[#7cc0ff]" aria-hidden="true">
                      $
                    </span>
                    bun create lykosjs my-app
                  </code>
                </div>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <p className="mt-10 text-center text-[13px] text-white/30">
                Move across the command to explore
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}