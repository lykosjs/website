"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { Sora } from "next/font/google";
import { Reveal } from "./welcome/Reveal";

/* ===========================================================
   CommandSpotlight.tsx — LykosJS
   Cinematic black and blue, matching Welcome / Footer.
   Two eyes in the dark follow the pointer across the command.
   =========================================================== */

const sora = Sora({ subsets: ["latin"], display: "swap" });

const segments = [
  { text: "bun", note: "Runtime" },
  { text: "create", note: "Scaffold" },
  { text: "lykosjs", note: "Framework" },
  { text: "my-app", note: "Your project" },
] as const;

const EYE = "M16 24 Q86 10 150 76 Q78 80 16 24 Z";
const MIRROR = "translate(400 0) scale(-1 1)";

const cinematicCss = `
  @keyframes cs-blink {
    0%, 93%, 97%, 100% { transform: scaleY(1); }
    95% { transform: scaleY(.04); }
  }
  @keyframes cs-breathe {
    0%, 100% { opacity: .55; transform: scale(1); }
    50%      { opacity: 1;   transform: scale(1.08); }
  }
  @keyframes cs-flicker {
    0%, 100% { opacity: 1; }
    46% { opacity: 1; }
    48% { opacity: .55; }
    50% { opacity: 1; }
    53% { opacity: .75; }
    55% { opacity: 1; }
  }

  .cs-eyes {
    transform: translate(calc(var(--ex, 0) * 18px), calc(var(--ey, 0) * 8px));
    transition: transform .6s cubic-bezier(.16,1,.3,1);
  }
  .cs-eye-lid {
    transform-box: fill-box;
    transform-origin: center;
    animation: cs-blink 7s ease-in-out 2s infinite;
  }
  .cs-breathe { animation: cs-breathe 6s ease-in-out infinite; }
  .cs-flicker { animation: cs-flicker 4.5s linear infinite; }

  @media (prefers-reduced-motion: reduce) {
    .cs-eyes { transition: none; transform: none; }
    .cs-eye-lid, .cs-breathe, .cs-flicker { animation: none; }
  }
`;

/* ---------- Blue sparks rising from the dark ---------- */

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
      sparks = Array.from({ length: width < 640 ? 40 : 90 }, () =>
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

        const alpha = Math.max(0, spark.y / height) * 0.85;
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



export default function CommandSpotlight() {
  const rootRef = useRef<HTMLElement | null>(null);
  const segRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const engaged = useRef(false);
  const raf = useRef(0);

  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);

  // Respect reduced motion preference
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const apply = () => {
      setReduced(mq.matches);
      if (mq.matches) setActive(-1);
    };

    apply();
    mq.addEventListener("change", apply);

    return () => mq.removeEventListener("change", apply);
  }, []);

  // Automatic spotlight rotation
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
    return () => cancelAnimationFrame(raf.current);
  }, []);

  // Find the closest segment to the pointer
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

        if (!reduced) {
          const nx = ((x - rect.left) / rect.width) * 2 - 1;
          const ny = ((y - rect.top) / rect.height) * 2 - 1;
          root.style.setProperty("--ex", nx.toFixed(3));
          root.style.setProperty("--ey", ny.toFixed(3));
        }
      }

      let best = 0;
      let bestDist = Infinity;

      segRefs.current.forEach((el, i) => {
        if (!el) return;

        const rect = el.getBoundingClientRect();

        const dx = Math.max(rect.left - x, 0, x - rect.right);
        const dy = Math.max(rect.top - y, 0, y - rect.bottom);
        const distance = Math.hypot(dx, dy);

        if (distance < bestDist) {
          bestDist = distance;
          best = i;
        }
      });

      setActive(best);
    });
  };

  const onPointerLeave = () => {
    engaged.current = false;

    if (reduced) {
      setActive(-1);
    }
  };

  const renderSegment = (i: number) => {
    const segment = segments[i];
    const lit = active === i;
    const rest = active === -1;

    return (
      <span
        key={segment.text}
        ref={(el) => {
          segRefs.current[i] = el;
        }}
        tabIndex={0}
        onFocus={() => {
          engaged.current = true;
          setActive(i);
        }}
        onBlur={() => {
          engaged.current = false;
        }}
        className="relative inline-block cursor-default pt-7 pb-4 outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-main-color"
        aria-label={`${segment.text}, ${segment.note}`}
      >
        {/* Segment description */}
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

        {/* Command text */}
        <span
          className={`block transition-[color,text-shadow] duration-500 ease-out ${
            lit
              ? "cs-flicker text-[#5bb0ff] [text-shadow:0_0_28px_#1677ff,0_0_80px_rgba(22,119,255,.65)]"
              : rest
                ? "text-white/65"
                : "text-white/20"
          }`}
        >
          {segment.text}
        </span>

        {/* Active underline */}
        <span
          aria-hidden="true"
          className={`absolute inset-x-0 bottom-0 h-[2px] origin-left rounded-full bg-gradient-to-r from-[#2f8cff] to-[#bfe3ff] shadow-[0_0_18px_2px_#1677ff] transition-transform duration-500 ease-out ${
            lit ? "scale-x-100" : "scale-x-0"
          }`}
        />
      </span>
    );
  };

  return (
    <section
      ref={rootRef}
      aria-label="LykosJS installation command"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={`${sora.className} relative isolate overflow-hidden bg-black px-6 py-28 text-white antialiased selection:bg-[#1677ff]/40 sm:py-40`}
    >
      <style>{cinematicCss}</style>

      {/* Underlight and vignette */}
      <div
        aria-hidden="true"
        className="cs-breathe pointer-events-none absolute inset-x-0 bottom-0 -z-20 h-3/5 bg-[radial-gradient(ellipse_at_50%_100%,rgba(0,82,255,.34),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_45%,rgba(0,0,0,0)_0%,rgba(0,0,0,.6)_65%,#000_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#1677ff] to-transparent shadow-[0_0_18px_2px_#1677ff]"
      />

      {/* Pointer spotlight: a cold light moving through the dark */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(560px circle at var(--mx, 50%) var(--my, 50%), rgba(22,119,255,.2), transparent 70%)",
        }}
        aria-hidden="true"
      />

      <Sparks />

      <div className="mx-auto max-w-[1240px]">
        {/* Section Header */}
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-lg font-medium text-main-color">
              Get Started
            </span>

            <h2 className="mt-6 text-[clamp(38px,6.4vw,84px)] leading-[1.08] font-bold tracking-[-0.06em]">
              <span className="block bg-gradient-to-b from-white to-[#8a9bb8] bg-clip-text pb-2 text-transparent">
                Start building
              </span>{" "}
              <span className="block bg-gradient-to-b from-[#bfe3ff] via-[#2f8cff] to-[#06266f] bg-clip-text pb-3 text-transparent drop-shadow-[0_0_40px_rgba(22,119,255,.45)]">
                with LykosJS.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-white/55 sm:text-lg">
              Create your next backend project in seconds with a single
              command. Simple setup, ready for real engineering.
            </p>
          </div>
        </Reveal>

        {/* Command Showcase */}
        <Reveal className="mt-20">

          <div className="relative -mt-4 flex min-h-[180px] items-center justify-center sm:min-h-[230px]">
            <div className="flex flex-col items-center text-center text-[clamp(38px,9.5vw,132px)] leading-[1.1] font-bold tracking-[-0.065em] sm:leading-[1.15]">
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

          {/* Bottom Information */}
          <div className="mt-14">
            <div
              aria-hidden="true"
              className="h-px bg-gradient-to-r from-transparent via-[#1677ff]/70 to-transparent shadow-[0_0_18px_2px_rgba(22,119,255,.6)]"
            />

            <div className="flex flex-col items-center justify-between gap-5 pt-7 sm:flex-row">
              <p className="m-0 text-sm text-white/45">
                Ready to build your next project?
              </p>

              <code className="rounded-full bg-white/[0.07] px-6 py-3 font-mono text-xs text-white/75 backdrop-blur-xl sm:text-sm">
                bun create lykosjs my-app
              </code>
            </div>
          </div>
        </Reveal>

        {/* Hint */}
        <Reveal delay={150}>
          <p className="mt-10 text-center text-[13px] text-white/30">
            Move across the command to explore
          </p>
        </Reveal>
      </div>
    </section>
  );
}