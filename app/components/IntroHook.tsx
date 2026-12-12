"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Sora } from "next/font/google";
import { FiX } from "react-icons/fi";

/* ===========================================================
   IntroHook.tsx — LykosJS
   Plays on every load and reload. It is part of the server
   HTML, so the page is never seen before it. For 4 seconds:
   lightning, a wolf lit by each strike, the eyes open, the
   wordmark rises, one last strike. Then it fades away and the
   home page is revealed.

   Usage (app/layout.tsx), before {children}:
     <IntroHook />
     <IntroHook backgroundSrc="/images/image-6.png" />

   Skip: click anywhere, press Escape / Enter / Space, or use the
   corner button. Skipped with prefers-reduced-motion.
   =========================================================== */

const sora = Sora({ subsets: ["latin"], display: "swap" });

const TOTAL = 3500; // ms until it starts to leave
const EXIT = 500; // ms of the exit fade: gone at 4 seconds
const STRIKES = [280, 760, 2800]; // ms, must match the 4s keyframes below

const letters = [
  ..."Lykos".split("").map((char) => ({ char, js: false })),
  ..."JS".split("").map((char) => ({ char, js: true })),
];

/* Left half of a real wolf head, seen from the front:
   tall pointed ear, broad forehead, fur ruff on the cheeks,
   narrowing to the chin. The right half is a mirror of it. */
const HALF =
  "M300 112 L240 108 L172 12 L122 170 L84 232 L50 262 L88 284 L40 344 L100 340 L66 414 L128 388 L134 462 L200 410 L250 466 L300 480";
const MIRROR = "translate(600 0) scale(-1 1)";

/* Almond shaped wolf eye: inner corner lower, outer corner raised */
const EYE = "M174 230 Q218 208 266 258 Q214 268 174 230 Z";

/* Nose of the wolf */
const NOSE = "M266 374 Q300 360 334 374 Q330 404 300 420 Q270 404 266 374 Z";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2f8cff]";

/* One 4 second timeline drives the flashes, the wolf light and the shake.
   Nothing animates until .hk-run is added after hydration, so the CSS
   and the lightning canvas always start together. */
const cinematicCss = `
  @keyframes hk-flash {
    0%, 6%  { opacity: 0; }
    7%      { opacity: .9; }
    9%      { opacity: .08; }
    11%     { opacity: .55; }
    15%     { opacity: 0; }
    19%     { opacity: .8; }
    21%     { opacity: .05; }
    23%     { opacity: .4; }
    28%, 69% { opacity: 0; }
    70%     { opacity: 1; }
    72%     { opacity: .12; }
    74%     { opacity: .6; }
    86%, 100% { opacity: 0; }
  }
  @keyframes hk-wolf {
    0%, 6%  { opacity: 0; }
    7%      { opacity: .95; }
    9%      { opacity: .22; }
    11%     { opacity: .6; }
    15%     { opacity: .06; }
    19%     { opacity: .9; }
    21%     { opacity: .18; }
    23%     { opacity: .5; }
    30%, 69% { opacity: .3; }
    70%     { opacity: 1; }
    72%     { opacity: .4; }
    74%     { opacity: .85; }
    100%    { opacity: .7; }
  }
  @keyframes hk-shake {
    0%, 69%, 78%, 100% { transform: none; }
    70% { transform: translate(-6px, 3px); }
    71% { transform: translate(5px, -4px); }
    72% { transform: translate(-4px, -2px); }
    73% { transform: translate(3px, 3px); }
    75% { transform: translate(-1px, 1px); }
  }
  @keyframes hk-wake {
    0%   { opacity: 0; transform: scaleY(.02); }
    35%  { opacity: 1; transform: scaleY(.06); }
    55%  { transform: scaleY(.55); }
    62%  { transform: scaleY(.08); }
    100% { opacity: 1; transform: scaleY(1); }
  }
  @keyframes hk-blink {
    0%, 93%, 97%, 100% { transform: scaleY(1); }
    95% { transform: scaleY(.04); }
  }
  @keyframes hk-glare {
    0%, 100% { opacity: .85; }
    50%      { opacity: 1; }
  }
  @keyframes hk-letter {
    from { opacity: 0; transform: translateY(45%); filter: blur(12px); }
    to   { opacity: 1; transform: none; filter: blur(0); }
  }
  @keyframes hk-line {
    from { transform: scaleX(0); opacity: 0; }
    to   { transform: scaleX(1); opacity: 1; }
  }
  @keyframes hk-push {
    from { transform: scale(1); }
    to   { transform: scale(1.12); }
  }
  @keyframes hk-breathe {
    0%, 100% { opacity: .55; transform: scale(1); }
    50%      { opacity: 1;   transform: scale(1.07); }
  }

  .hk-flash, .hk-wolf, .hk-eye-wake, .hk-letter, .hk-line { opacity: 0; }
  .hk-eye-wake, .hk-eye-blink { transform-box: fill-box; transform-origin: center; }
  .hk-line { transform-origin: center; }

  .hk-run .hk-flash  { animation: hk-flash 4s linear both; }
  .hk-run .hk-wolf   { animation: hk-wolf 4s linear both; }
  .hk-run .hk-shake  { animation: hk-shake 4s linear both; }
  .hk-run .hk-push   { animation: hk-push 5s cubic-bezier(.2,.6,.2,1) both; }
  .hk-run .hk-breathe { animation: hk-breathe 4s ease-in-out infinite; }

  .hk-run .hk-eye-wake  { animation: hk-wake 1.4s cubic-bezier(.7,0,.2,1) 1.2s both; }
  .hk-run .hk-eye-blink { animation: hk-blink 5s ease-in-out 2.9s infinite; }
  .hk-run .hk-eye-glare { animation: hk-glare 2.2s ease-in-out 2.6s infinite; }

  .hk-run .hk-letter { animation: hk-letter .9s cubic-bezier(.16,1,.3,1) both; }
  .hk-run .hk-line   { animation: hk-line 1s cubic-bezier(.7,0,.2,1) 2.5s both; }
`;

type Point = [number, number];
type Strike = { paths: Point[][]; born: number; life: number };

/* ---------- Lightning and sparks, drawn on one canvas ---------- */

function Atmosphere() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    const start = performance.now();
    const fired = STRIKES.map(() => false);
    let strikes: Strike[] = [];

    const spawn = (anywhere = false) => ({
      x: width / 2 + (Math.random() - 0.5) * width * 0.95,
      y: anywhere ? Math.random() * height : height + 10,
      vx: (Math.random() - 0.5) * 0.6,
      vy: -(0.6 + Math.random() * 2.6),
      size: 0.4 + Math.random() * 1.7,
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
      sparks = Array.from({ length: width < 640 ? 60 : 140 }, () =>
        spawn(true),
      );
    };

    /* Midpoint displacement: a jagged line from a to b. */
    const jag = (a: Point, b: Point, disp: number, out: Point[]) => {
      if (disp < 5) {
        out.push(b);
        return;
      }
      const mid: Point = [
        (a[0] + b[0]) / 2 + (Math.random() - 0.5) * disp,
        (a[1] + b[1]) / 2 + (Math.random() - 0.5) * disp * 0.4,
      ];
      jag(a, mid, disp / 2, out);
      jag(mid, b, disp / 2, out);
    };

    const makeStrike = (bolts: number, now: number): Strike => {
      const paths: Point[][] = [];

      for (let k = 0; k < bolts; k++) {
        const from: Point = [width * (0.22 + Math.random() * 0.56), -10];
        const to: Point = [
          width * 0.5 + (Math.random() - 0.5) * width * 0.3,
          height * (0.36 + Math.random() * 0.12),
        ];
        const main: Point[] = [from];
        jag(from, to, 170, main);
        paths.push(main);

        for (let b = 0; b < 4; b++) {
          const at = main[Math.floor(2 + Math.random() * (main.length - 4))];
          const side = Math.random() < 0.5 ? -1 : 1;
          const end: Point = [
            at[0] + side * (60 + Math.random() * 160),
            at[1] + 70 + Math.random() * 150,
          ];
          const branch: Point[] = [at];
          jag(at, end, 70, branch);
          paths.push(branch);
        }
      }

      return { paths, born: now, life: bolts > 1 ? 680 : 480 };
    };

    const trace = (path: Point[]) => {
      ctx.beginPath();
      path.forEach(([x, y], i) =>
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y),
      );
      ctx.stroke();
    };

    const draw = (now: number) => {
      const elapsed = now - start;

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      STRIKES.forEach((at, i) => {
        if (!fired[i] && elapsed >= at) {
          fired[i] = true;
          strikes.push(makeStrike(i === STRIKES.length - 1 ? 3 : 1, elapsed));
        }
      });

      sparks.forEach((spark, i) => {
        spark.x += spark.vx + Math.sin(now / 600 + spark.phase) * 0.35;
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

      strikes = strikes.filter((s) => elapsed - s.born < s.life);

      strikes.forEach((strike) => {
        const age = (elapsed - strike.born) / strike.life;
        const alpha = (1 - age) * (Math.random() > 0.22 ? 1 : 0.3);

        strike.paths.forEach((path, index) => {
          const main = index % 5 === 0;

          ctx.shadowColor = "#1677ff";
          ctx.shadowBlur = 34;
          ctx.strokeStyle = `rgba(22, 119, 255, ${alpha * 0.4})`;
          ctx.lineWidth = main ? 9 : 5;
          trace(path);

          ctx.shadowBlur = 14;
          ctx.strokeStyle = `rgba(215, 238, 255, ${alpha})`;
          ctx.lineWidth = main ? 2.4 : 1.2;
          trace(path);
        });

        ctx.shadowBlur = 0;
      });

      frame = requestAnimationFrame(draw);
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full"
    />
  );
}

/* ---------- Face details of one half (the other half is mirrored) ---------- */

function HalfDetails() {
  return (
    <>
      {/* inner ear */}
      <path d="M178 54 L222 112 L152 148" />
      <path d="M182 80 L204 112" strokeOpacity=".25" />
      {/* brow ridge and forehead markings */}
      <path d="M176 222 L128 196 L112 176" />
      <path d="M190 212 L150 176" strokeOpacity=".6" />
      <path d="M300 128 L300 196" strokeOpacity=".35" />
      <path d="M262 140 L246 196" strokeOpacity=".4" />
      {/* cheek fur */}
      <path d="M150 262 L96 296" />
      <path d="M160 288 L112 352" />
      <path d="M178 312 L140 392" strokeOpacity=".5" />
      {/* long muzzle */}
      <path d="M268 262 L278 330 L262 376" />
      <path d="M240 300 L232 372 L262 410" strokeOpacity=".4" />
      {/* mouth */}
      <path d="M300 420 L300 440" />
      <path d="M300 440 Q270 462 232 442" />
    </>
  );
}

/* ---------- The wolf: real head, rim light, glowing eyes ---------- */

function Wolf() {
  return (
    <svg
      viewBox="0 0 600 520"
      fill="none"
      aria-hidden="true"
      className="size-full overflow-visible"
    >
      <defs>
        <path id="hk-half" d={HALF} />
        <path id="hk-eye" d={EYE} />
        <clipPath id="hk-eye-clip">
          <path d={EYE} />
        </clipPath>

        <linearGradient id="hk-fur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1634" />
          <stop offset="0.5" stopColor="#030816" />
          <stop offset="1" stopColor="#000000" />
        </linearGradient>

        <radialGradient id="hk-eye-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#8fd0ff" stopOpacity=".9" />
          <stop offset="0.4" stopColor="#1677ff" stopOpacity=".4" />
          <stop offset="1" stopColor="#1677ff" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="hk-iris" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#eaf7ff" />
          <stop offset="0.45" stopColor="#62b8ff" />
          <stop offset="0.85" stopColor="#0c56e0" />
          <stop offset="1" stopColor="#06266f" />
        </radialGradient>

        <filter id="hk-soft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <filter id="hk-bloom" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      {/* Head of the wolf, lit only by the strikes */}
      <g className="hk-wolf">
        <g
          filter="url(#hk-soft)"
          stroke="#2f8cff"
          strokeWidth="4"
          strokeLinejoin="round"
          strokeOpacity=".95"
        >
          <use href="#hk-half" />
          <use href="#hk-half" transform={MIRROR} />
        </g>

        <g
          fill="url(#hk-fur)"
          stroke="#5bb0ff"
          strokeWidth="1.5"
          strokeLinejoin="round"
          strokeOpacity=".85"
        >
          <use href="#hk-half" />
          <use href="#hk-half" transform={MIRROR} />
        </g>

        <g
          stroke="#2f8cff"
          strokeOpacity=".5"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <g>
            <HalfDetails />
          </g>
          <g transform={MIRROR}>
            <HalfDetails />
          </g>
          <path d="M300 250 L300 362" strokeOpacity=".3" />
        </g>

        {/* Nose */}
        <path
          d={NOSE}
          fill="#000"
          stroke="#5bb0ff"
          strokeOpacity=".8"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <g fill="#0a1a3a" stroke="#2f8cff" strokeOpacity=".6" strokeWidth="1">
          <ellipse cx="284" cy="392" rx="6" ry="3.2" transform="rotate(-18 284 392)" />
          <ellipse cx="316" cy="392" rx="6" ry="3.2" transform="rotate(18 316 392)" />
        </g>
        <path
          d="M284 372 Q300 366 316 372"
          stroke="#bfe3ff"
          strokeOpacity=".6"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* Eyes: they open after the second strike */}
      <g>
        {[false, true].map((flip) => (
          <g key={String(flip)} transform={flip ? MIRROR : undefined}>
            <g className="hk-eye-wake">
              <g className="hk-eye-blink">
                <ellipse
                  cx="220"
                  cy="243"
                  rx="96"
                  ry="58"
                  fill="url(#hk-eye-halo)"
                  transform="rotate(17 220 243)"
                />
                <g className="hk-eye-glare">
                  {/* glow */}
                  <use
                    href="#hk-eye"
                    fill="#1677ff"
                    stroke="#1677ff"
                    strokeWidth="12"
                    strokeLinejoin="round"
                    filter="url(#hk-bloom)"
                  />
                  {/* eyeball */}
                  <use href="#hk-eye" fill="#0a2a66" />
                  {/* iris, round pupil and highlight, clipped to the eye */}
                  <g clipPath="url(#hk-eye-clip)">
                    <circle cx="222" cy="242" r="17" fill="url(#hk-iris)" />
                    <circle
                      cx="222"
                      cy="242"
                      r="17"
                      stroke="#06266f"
                      strokeWidth="2"
                    />
                    <circle cx="222" cy="242" r="6.5" fill="#02050f" />
                    <circle cx="215" cy="236" r="3" fill="#ffffff" />
                    <circle cx="228" cy="248" r="1.5" fill="#ffffff" opacity=".7" />
                    {/* shadow of the upper lid */}
                    <path
                      d="M170 226 Q218 200 270 256 L270 200 L170 200 Z"
                      fill="#000"
                      opacity=".35"
                    />
                  </g>
                  {/* lid outline */}
                  <use
                    href="#hk-eye"
                    stroke="#d8f0ff"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M168 232 Q218 200 272 260"
                    stroke="#02050f"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </g>
              </g>
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}

/* ---------- Wordmark ---------- */

function Wordmark() {
  return (
    <p
      aria-label="LykosJS"
      className="m-0 text-center text-[clamp(56px,15vw,210px)] leading-none font-bold tracking-[-0.065em] whitespace-nowrap select-none"
    >
      {letters.map((letter, index) => (
        <span
          key={index}
          aria-hidden="true"
          className={`hk-letter inline-block bg-gradient-to-b bg-clip-text pr-[0.04em] pb-[0.1em] text-transparent ${
            letter.js
              ? "from-[#bfe3ff] via-[#2f8cff] to-[#06266f] drop-shadow-[0_0_40px_rgba(22,119,255,.55)]"
              : "from-white via-[#c3cee3] to-[#6d7d9e]"
          }`}
          style={{ animationDelay: `${1.9 + index * 0.07}s` }}
        >
          {letter.char}
        </span>
      ))}
    </p>
  );
}

/* ---------- The hook ---------- */

export default function IntroHook({
  backgroundSrc = "/images/lykosgif.gif",
}: {
  backgroundSrc?: string;
}) {
  /* Starts as "show" so the server HTML already covers the page */
  const [phase, setPhase] = useState<"show" | "exit" | "done">("show");
  const [running, setRunning] = useState(false);
  const skipRef = useRef<HTMLButtonElement>(null);

  const leave = useCallback(() => {
    setPhase((current) => (current === "show" ? "exit" : current));
  }, []);

  /* After hydration: start the timeline, or skip it for reduced motion */
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduce) setPhase("done");
    else setRunning(true);
  }, []);

  /* While it plays: lock scroll, listen for skip keys, leave on time */
  useEffect(() => {
    if (phase !== "show") return;

    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (["Escape", "Enter", " "].includes(event.key)) {
        event.preventDefault();
        leave();
      }
    };

    window.addEventListener("keydown", onKey);
    skipRef.current?.focus({ preventScroll: true });
    const timer = running ? window.setTimeout(leave, TOTAL) : 0;

    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(timer);
      root.style.overflow = previous;
    };
  }, [phase, running, leave]);

  /* Remove it from the page once the exit fade ends */
  useEffect(() => {
    if (phase !== "exit") return;
    const timer = window.setTimeout(() => setPhase("done"), EXIT);
    return () => window.clearTimeout(timer);
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="LykosJS"
      onPointerDown={leave}
      className={`${sora.className} ${running ? "hk-run" : ""} fixed inset-0 z-[100] overflow-hidden bg-black text-white antialiased transition-[opacity,transform,filter] ease-out select-none ${
        phase === "exit"
          ? "pointer-events-none scale-[1.05] opacity-0 blur-md"
          : "opacity-100"
      }`}
      style={{ transitionDuration: `${EXIT}ms` }}
    >
      <style>{cinematicCss}</style>

      {/* Background image, pushing in slowly */}
      <div className="hk-push pointer-events-none absolute inset-0">
        <Image
          src={backgroundSrc}
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-center opacity-50 brightness-75 contrast-125"
        />
      </div>

      {/* Vignette and blue underlight */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(0,0,0,.25)_0%,rgba(0,0,0,.6)_55%,#000_100%)]" />
      <div className="hk-breathe pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-[radial-gradient(ellipse_at_50%_100%,rgba(0,82,255,.45),transparent_65%)]" />

      <div className="hk-shake absolute inset-0">
        {/* Wolf and wordmark */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
          <div
            className="relative aspect-[600/520] w-[min(720px,92vw)]"
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, #000 58%, transparent 97%)",
              maskImage: "linear-gradient(to bottom, #000 58%, transparent 97%)",
            }}
          >
            <Wolf />
          </div>

          <div className="relative -mt-[9%] w-full sm:-mt-[7%]">
            <Wordmark />
            <div
              aria-hidden="true"
              className="hk-line mx-auto mt-6 h-px w-[min(560px,80%)] bg-gradient-to-r from-transparent via-[#1677ff] to-transparent shadow-[0_0_18px_2px_#1677ff]"
            />
          </div>
        </div>

        {/* Lightning and sparks start with the timeline */}
        {running && <Atmosphere />}
      </div>

      {/* Light from each strike */}
      <div className="hk-flash pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(190,225,255,.9),rgba(22,119,255,.45)_45%,transparent_80%)] mix-blend-screen" />

      <button
        ref={skipRef}
        type="button"
        onPointerDown={(event) => event.stopPropagation()}
        onClick={leave}
        aria-label="Skip intro"
        className={`absolute right-5 bottom-5 grid size-11 cursor-pointer place-items-center rounded-full bg-white/[0.07] text-white/70 transition-colors duration-300 hover:bg-white hover:text-black sm:right-8 sm:bottom-8 ${focusRing}`}
      >
        <FiX size={18} aria-hidden="true" />
      </button>
    </div>
  );
}