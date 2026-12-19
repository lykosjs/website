"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { CSSProperties, ReactNode, RefObject } from "react";
import { Inter, Manrope } from "next/font/google";
import type { IconType } from "react-icons";
import { FiArrowRight, FiCheck, FiCopy } from "react-icons/fi";
import { BsTerminalFill } from "react-icons/bs";
import { MdAccountTree } from "react-icons/md";
import { SiBun, SiTypescript } from "react-icons/si";
import {
  LuBadgeCheck,
  LuPuzzle,
  LuShieldCheck,
  LuSparkles,
  LuTerminal,
  LuZap,
} from "react-icons/lu";
import Navbar from "../Navbar";
import Label from "../Label";

const inter = Inter({ subsets: ["latin"], display: "swap" });
const manrope = Manrope({ subsets: ["latin"], display: "swap" });

const LOGO = "/favicon.ico";
const HERO_IMAGE = "/images/blog/laptopv2.png";
const DOCS = "/docs/installation";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#cc9166]";

const GRADIENT_TEXT =
  "bg-gradient-to-b from-white via-[#9fd0ff] to-[#3d8dff] bg-clip-text text-transparent";

const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E")`;

type Item = {
  title: string;
  text: string;
  icon: IconType;
};

const miniFeatures: Item[] = [
  { title: "Bun", text: "Fast runtime", icon: SiBun },
  { title: "TypeScript", text: "Type safe", icon: SiTypescript },
  { title: "CLI", text: "Code generators", icon: BsTerminalFill },
  {
    title: "Modular Architecture",
    text: "Modular & scalable",
    icon: MdAccountTree,
  },
];

const features: Item[] = [
  {
    title: "Modular Architecture",
    text: "Clean, reusable modules that keep your codebase organized and maintainable.",
    icon: LuPuzzle,
  },
  {
    title: "High Performance",
    text: "Built for Bun and TypeScript, with a lightweight HTTP core.",
    icon: LuZap,
  },
  {
    title: "Ready-to-Use Middleware",
    text: "Protect routes and handle common request workflows.",
    icon: LuShieldCheck,
  },
  {
    title: "Built-in Validation",
    text: "Validate incoming data with a simple, developer-friendly API.",
    icon: LuBadgeCheck,
  },
  {
    title: "Integrated CLI",
    text: "Generate complete modules in seconds.",
    icon: LuTerminal,
  },
  {
    title: "Developer Experience",
    text: "Straightforward APIs and a clean architecture without unnecessary complexity.",
    icon: LuSparkles,
  },
];

const cinematicCss = `
  @keyframes lykos-rise {
    from { opacity: 0; transform: translateY(36px) scale(.97); filter: blur(16px); }
    to   { opacity: 1; transform: none; filter: blur(0); }
  }
  @keyframes lykos-drift-a {
    0%, 100% { transform: translate3d(-6%, 0, 0) scale(1); }
    50%      { transform: translate3d(8%, -6%, 0) scale(1.18); }
  }
  @keyframes lykos-drift-b {
    0%, 100% { transform: translate3d(6%, 4%, 0) scale(1.1); }
    50%      { transform: translate3d(-8%, -4%, 0) scale(.92); }
  }
  @keyframes lykos-halo {
    0%, 100% { opacity: .75; }
    50%      { opacity: 1; }
  }
  @keyframes lykos-beam {
    0%, 100% { opacity: .5; transform: rotate(24deg) translateX(0); }
    50%      { opacity: 1;  transform: rotate(24deg) translateX(24px); }
  }
  .lykos-rise { animation: lykos-rise 1.5s cubic-bezier(.16,1,.3,1) both; }
  .lykos-drift-a { animation: lykos-drift-a 16s ease-in-out infinite; }
  .lykos-drift-b { animation: lykos-drift-b 19s ease-in-out infinite; }
  .lykos-halo { animation: lykos-halo 6s ease-in-out infinite; }
  .lykos-beam { animation: lykos-beam 11s ease-in-out infinite; }

  @media (prefers-reduced-motion: reduce) {
    .lykos-rise, .lykos-drift-a, .lykos-drift-b, .lykos-halo, .lykos-beam { animation: none; }
    .lykos-hero { --p: 0 !important; }
    .lykos-words { --p: 1 !important; }
    .lykos-fan { --p: 1 !important; }
    .lykos-pop { --p: 1 !important; }
    .lykos-moon { --p: 1 !important; }
  }
`;

type ScrollMode = "sticky" | "cross";

function useScrollVar<T extends HTMLElement>(
  ref: RefObject<T | null>,
  mode: ScrollMode,
) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let frame = 0;

    const update = () => {
      const rect = element.getBoundingClientRect();
      const vh = window.innerHeight;
      const value =
        mode === "sticky"
          ? -rect.top / Math.max(1, rect.height - vh)
          : (vh - rect.top) / (vh + rect.height);

      element.style.setProperty(
        "--p",
        Math.min(1, Math.max(0, value)).toFixed(4),
      );
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref, mode]);
}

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
      sparks = Array.from({ length: width < 640 ? 30 : 60 }, () => spawn(true));
    };

    const makeArc = () => {
      let x = Math.random() < 0.5 ? width * 0.14 : width * 0.86;
      let y = height * (0.12 + Math.random() * 0.4);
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

        const alpha = Math.max(0, spark.y / height) * 0.85;
        ctx.strokeStyle = `rgba(110, 185, 255, ${alpha})`;
        ctx.lineWidth = spark.size;
        ctx.beginPath();
        ctx.moveTo(spark.x, spark.y);
        ctx.lineTo(spark.x - spark.vx * 6, spark.y - spark.vy * 5);
        ctx.stroke();
      });

      if (!arc && Math.random() < 0.004) arc = makeArc();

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
      className="pointer-events-none absolute inset-0 -z-10 size-full opacity-70"
    />
  );
}

function Mesh() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-20 overflow-hidden bg-[#040406]"
    >
      <div className="lykos-drift-a absolute left-[-12%] top-[-25%] h-[85%] w-[70%] rounded-full bg-[#1659ff] opacity-60 blur-[110px]" />
      <div className="lykos-drift-b absolute right-[-10%] top-[8%] h-[75%] w-[60%] rounded-full bg-[#0b3cc9] opacity-50 blur-[120px]" />
      <div className="lykos-drift-a absolute bottom-[-30%] left-[18%] h-[70%] w-[60%] rounded-full bg-[#4aa3ff] opacity-30 blur-[130px]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_30%,rgba(0,0,0,.8)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/80 to-transparent" />
      <div
        className="absolute inset-0 opacity-[.26] mix-blend-overlay"
        style={{ backgroundImage: GRAIN }}
      />
    </div>
  );
}

function Case({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[10px] bg-[linear-gradient(201deg,#121317_13.96%,#0b0c0e)] ${className}`}
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[10px] border border-white/60 mix-blend-overlay mask-[linear-gradient(#fff,transparent)]"
      />
    </div>
  );
}

function CopyCommand({
  command,
  className = "",
}: {
  command: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy command: ${command}`}
      className={`group/copy flex h-full min-w-0 flex-1 items-center gap-2.5 rounded-[inherit] text-left text-xs text-white sm:text-sm ${focusRing} ${className}`}
    >
      <span className="font-mono text-[#7cc0ff]">$</span>
      <code className="min-w-0 truncate font-mono whitespace-nowrap">
        {command}
      </code>
      <span className="ml-auto text-white/55 transition-colors group-hover/copy:text-white">
        {copied ? <FiCheck size={15} /> : <FiCopy size={15} />}
      </span>
    </button>
  );
}

function Actions({ variant = "shell" }: { variant?: "shell" | "pill" }) {
  const command = "bun create lykosjs my-app";

  if (variant === "pill") {
    return (
      <div className="flex h-15 w-full max-w-130 items-center rounded-full border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,.08),rgba(255,255,255,.02))] pl-6">
        <CopyCommand command={command} className="pr-3" />
        <Link
          href={DOCS}
          className={`group mr-2 inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-white px-6 text-base font-semibold text-[#1c1d22] transition-colors duration-200 hover:bg-[#e6e8ee] ${focusRing}`}
        >
          Get Started
          <FiArrowRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    );
  }

  return (
    <div className="flex h-12 w-full max-w-110 items-center gap-3 rounded-[10px] border border-[#2e3038] bg-[rgba(28,29,34,.6)] pl-4">
      <CopyCommand command={command} />
      <Link
        href={DOCS}
        className={`group mr-1 inline-flex h-10 shrink-0 items-center gap-2 rounded-md bg-white px-5 text-[15px] leading-none font-semibold tracking-[-0.02em] text-black transition-colors duration-150 hover:bg-[#cdd0d9] ${focusRing}`}
      >
        Get Started
        <FiArrowRight
          size={15}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </Link>
    </div>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  useScrollVar(ref, "sticky");

  return (
    <section ref={ref} className="lykos-hero relative h-[170svh]">
      <div className="sticky top-0 h-svh min-h-170 overflow-hidden bg-[#040406]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20"
        >
          <div className="lykos-beam absolute top-[-12%] left-[34%] h-[140%] w-[20%] bg-linear-to-b from-white/[.14] to-transparent blur-3xl" />
          <div className="lykos-beam absolute top-[-12%] left-[54%] h-[140%] w-[11%] bg-linear-to-b from-[#4aa3ff]/25 to-transparent blur-3xl [animation-delay:-5s]" />

          <div
            className="absolute inset-0"
            style={{
              transform:
                "translate3d(0, calc(var(--p, 0) * 70px), 0) scale(calc(1 + var(--p, 0) * .08))",
              WebkitMaskImage:
                "linear-gradient(90deg, transparent 18%, #000 52%)",
              maskImage: "linear-gradient(90deg, transparent 18%, #000 52%)",
            }}
          >
            <Image
              src={HERO_IMAGE}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-right"
            />
          </div>

          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_52%,transparent_35%,rgba(4,4,6,.9)_100%)]" />
          <div className="absolute inset-y-0 left-0 w-[58%] bg-linear-to-r from-[#040406] via-[#040406]/75 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-[#040406] to-transparent" />
          <div
            className="absolute inset-0 opacity-[.18] mix-blend-overlay"
            style={{ backgroundImage: GRAIN }}
          />
        </div>

        <Sparks />

        <div
          className="relative mx-auto flex h-full max-w-304 flex-col justify-center px-6 pt-16 pb-24 sm:px-8"
          style={{
            opacity: "clamp(0, calc(1 - var(--p) * 2.2), 1)",
            transform: "translateY(calc(var(--p) * -70px))",
            filter: "blur(calc(var(--p) * 14px))",
          }}
        >
          <h1
            className={`lykos-rise ${manrope.className}  max-w-[11ch] text-balance text-[clamp(40px,4.5vw,64px)] leading-[1.05]`}
            style={{ animationDelay: "0.3s" }}
          >
            <span className="block text-white">Built for Speed.</span>
            <span className={`block pr-[.12em] pb-1 italic ${GRADIENT_TEXT}`}>
              Designed for Scale.
            </span>
          </h1>

          <p
            className="lykos-rise mt-5 max-w-100 text-[18px] leading-snug tracking-[-0.02em] text-[#acafb9]"
            style={{ animationDelay: "0.7s" }}
          >
            A lightweight, modular backend framework built for speed and
            Developer Experience. Powered by Bun and TypeScript.
          </p>

          <div className="lykos-rise mt-9" style={{ animationDelay: "1s" }}>
            <Actions />
          </div>
        </div>

        <div
          className="lykos-rise absolute inset-x-0 bottom-6 sm:bottom-8"
          style={{
            animationDelay: "1.3s",
            opacity: "clamp(0, calc(1 - var(--p) * 3), 1)",
          }}
        >
          <div className="mx-auto flex max-w-304 items-center justify-between gap-6 px-6 sm:px-8">
            <div className="flex items-center gap-2.5">
              <Image
                src={LOGO}
                alt="LykosJS logo"
                width={36}
                height={36}
                priority
                unoptimized
                className="size-8 object-contain"
              />
              <span className={`${manrope.className} text-[22px] leading-none`}>
                LykosJS
              </span>
            </div>

            <ul className="m-0 hidden list-none items-center gap-10 p-0 text-[14px] text-[#777a88] md:flex">
              {miniFeatures.map(({ title, icon: Icon }) => (
                <li key={title} className="flex items-center gap-2">
                  <Icon size={18} className="text-[#9194a1]" />
                  {title}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Intro({ text }: { text: string }) {
  const ref = useRef<HTMLElement>(null);
  useScrollVar(ref, "sticky");
  const words = text.split(" ");
  const speed = words.length * 1.1;

  return (
    <section ref={ref} className="lykos-words relative h-[300vh]">
      <div className="sticky top-0 flex h-svh items-center px-6 sm:px-12 lg:px-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_60%,rgba(0,82,255,.2),transparent_60%)]"
          style={{ opacity: "clamp(0, calc(var(--p) * 2), 1)" }}
        />

        <div className="mx-auto grid w-full max-w-304 gap-14 lg:grid-cols-[1.5fr_.5fr] lg:items-end">
          <div>
            <Label>Introducing LykosJS</Label>

            <h2
              className={`${manrope.className}  mt-8 max-w-[17ch] text-balance text-[clamp(36px,6.1vw,88px)] leading-none`}
            >
              {words.map((word, i) => (
                <span
                  key={`${word}-${i}`}
                  style={{
                    opacity: `clamp(.14, calc(var(--p) * ${speed.toFixed(2)} - ${i}), 1)`,
                  }}
                >
                  {word}{" "}
                </span>
              ))}
            </h2>
          </div>

          <p
            className="max-w-sm text-[18px] leading-snug tracking-[-0.02em] text-[#9194a1]"
            style={{
              opacity: "clamp(0, calc((var(--p) - .6) * 4), 1)",
              transform:
                "translateY(calc((1 - clamp(0, (var(--p) - .6) * 4, 1)) * 40px))",
            }}
          >
            A lightweight, modular backend framework built for speed and
            Developer Experience. Powered by Bun and TypeScript.
          </p>
        </div>
      </div>
    </section>
  );
}

function Fan({ items = miniFeatures }: { items?: Item[] }) {
  const ref = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useScrollVar(ref, "cross");

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = ref.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !section || !ctx) return;

    const random = (min: number, max: number) =>
      Math.random() * (max - min) + min;

    let stars: {
      x: number;
      y: number;
      radius: number;
      opacity: number;
      speed: number;
      phase: number;
    }[] = [];

    let width = 0;
    let height = 0;
    let animationFrame = 0;
    let lastTime = 0;

    const resize = () => {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const starCount = Math.min(260, Math.floor((width * height) / 3000));

      stars = Array.from({ length: starCount }, () => ({
        x: random(0, width),
        y: random(0, height),
        radius: random(0.4, 1.5),
        opacity: random(0.25, 0.9),
        speed: random(0.0003, 0.0012),
        phase: random(0, Math.PI * 2),
      }));
    };

    const draw = (time: number) => {
      lastTime = time;

      ctx.clearRect(0, 0, width, height);

      ctx.fillStyle = "#020203";
      ctx.fillRect(0, 0, width, height);

      stars.forEach((star) => {
        const twinkle = Math.sin(time * star.speed + star.phase) * 0.25;

        const opacity = Math.max(0.12, Math.min(1, star.opacity + twinkle));

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.fill();

        if (star.radius > 1.25) {
          ctx.save();
          ctx.globalAlpha = opacity * 0.35;
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 0.5;

          ctx.beginPath();
          ctx.moveTo(star.x - 4, star.y);
          ctx.lineTo(star.x + 4, star.y);
          ctx.moveTo(star.x, star.y - 4);
          ctx.lineTo(star.x, star.y + 4);
          ctx.stroke();

          ctx.restore();
        }
      });

      animationFrame = requestAnimationFrame(draw);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(section);

    resize();
    animationFrame = requestAnimationFrame(draw);

    return () => {
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  const count = items.length;
  const mid = (count - 1) / 2;

  const fanStyle = {
    "--f": "clamp(0, calc((var(--p) - .12) * 2.4), 1)",
    "--w": `min(320px, calc((100vw - 80px) / ${(1 + (count - 1) * 0.32).toFixed(2)}))`,
  } as CSSProperties;

  return (
    <section
      ref={ref}
      className="lykos-fan relative isolate overflow-hidden bg-[#040406] py-24 sm:py-36"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      />

      <div className="pointer-events-none absolute inset-0 z-1 bg-[#02040a]/15" />

      <div className="pointer-events-none absolute inset-0 z-2 bg-[radial-gradient(ellipse_at_75%_35%,rgba(40,100,220,.07),transparent_55%)]" />

      <div
        className="relative z-10 mx-auto flex w-full max-w-[1800px] items-center justify-center px-8 sm:px-10 lg:px-12"
        style={fanStyle}
      >
        {items.map(({ title, icon: Icon }, i) => {
          const offset = mid - i;
          const tilt = (i - mid) * 2;
          const drop = Math.abs(i - mid) * 12;

          return (
            <div
              key={title}
              className="group relative shrink-0 hover:z-50!"
              style={{
                width: "var(--w)",
                marginLeft: i === 0 ? 0 : "calc(var(--w) * -0.32)",
                zIndex: i + 1,
                transform: `
                  translateX(calc((1 - var(--f)) * ${offset} * var(--w) * .32))
                  translateY(calc(var(--f) * ${drop}px))
                  rotate(calc(var(--f) * ${tilt}deg))
                `,
                transition: "transform 800ms cubic-bezier(.22,1,.36,1)",
              }}
            >
              <div
                className="
                  relative isolate flex aspect-4/5 flex-col
                  items-center justify-center overflow-hidden
                  rounded-[20px] border border-white/10
                  bg-[linear-gradient(145deg,#19191c_0%,#101013_48%,#08080a_100%)]
                  p-3 text-center
                  shadow-[0_22px_55px_rgba(0,0,0,.7)]
                  transition-all duration-500 ease-out
                  group-hover:-translate-y-2
                  group-hover:border-white/25
                  group-hover:shadow-[0_25px_65px_rgba(190,200,220,.12)]
                  sm:rounded-[26px] sm:p-5
                "
              >
                <div
                  className="
                    pointer-events-none absolute -right-1/3 -top-1/3
                    aspect-square w-[85%] rounded-full
                    bg-[radial-gradient(circle,rgba(230,235,245,.13),transparent_70%)]
                    opacity-60 blur-xl transition-opacity duration-500
                    group-hover:opacity-100
                  "
                />

                <div
                  className="
                    pointer-events-none absolute inset-0
                    bg-[linear-gradient(125deg,transparent_30%,rgba(255,255,255,.045)_48%,transparent_65%)]
                    opacity-70 transition-opacity duration-500
                    group-hover:opacity-100
                  "
                />

                <div className="pointer-events-none absolute left-[18%] top-[15%] size-1 rounded-full bg-white/35 shadow-[0_0_8px_rgba(255,255,255,.3)]" />
                <div className="pointer-events-none absolute right-[17%] top-[32%] size-0.75 rounded-full bg-white/30" />
                <div className="pointer-events-none absolute bottom-[18%] left-[25%] size-0.75 rounded-full bg-white/25" />

                <div className="pointer-events-none absolute inset-x-[12%] top-0 h-px bg-linear-to-r from-transparent via-white/30 to-transparent" />

                <div className="relative z-10 flex flex-col items-center">
                  <div
                    className="
                      mb-4 flex items-center justify-center
                      rounded-full border border-white/10
                      bg-[linear-gradient(145deg,rgba(255,255,255,.09),rgba(255,255,255,.015))]
                      p-3
                      shadow-[inset_0_1px_1px_rgba(255,255,255,.10),0_8px_25px_rgba(0,0,0,.4)]
                      transition-all duration-500
                      group-hover:border-white/25
                      group-hover:shadow-[0_0_25px_rgba(210,220,235,.10)]
                    "
                  >
                    <Icon
                      className="
                        size-[clamp(30px,3.5vw,54px)]
                        text-[#c9cbd2]
                        transition-all duration-500
                        group-hover:text-white
                        group-hover:drop-shadow-[0_0_14px_rgba(230,235,245,.4)]
                      "
                    />
                  </div>

                  <h3
                    className="
                      px-2 font-semibold leading-tight
                      tracking-[-0.02em] text-[#e7e7eb]
                    "
                    style={{
                      fontSize: "clamp(12px, 1.15vw, 18px)",
                    }}
                  >
                    {title}
                  </h3>
                </div>

                <div
                  className="
                    pointer-events-none absolute bottom-0 left-[20%]
                    h-px w-[60%]
                    bg-linear-to-r from-transparent via-white/25 to-transparent
                    opacity-60 transition-opacity duration-500
                    group-hover:opacity-100
                  "
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Showcase() {
  const ref = useRef<HTMLElement>(null);
  useScrollVar(ref, "cross");

  const grow = "clamp(0, calc(var(--p) * 2.6), 1)";

  return (
    <section
      id="features"
      ref={ref}
      className="lykos-pop px-3 pt-10 sm:px-5 sm:pt-20"
    >
      <div
        className="relative isolate mx-auto flex min-h-[85svh] max-w-375 flex-col justify-center overflow-hidden px-8 py-24 ring-1 ring-white/10 sm:px-16 lg:px-24"
        style={{
          transform: `scale(calc(.86 + .14 * ${grow}))`,
          borderRadius: `calc(72px - 52px * ${grow})`,
        }}
      >
        <Mesh />

        <Label>Features</Label>

        <h2
          className={`${manrope.className}  mt-10 max-w-[15ch] text-balance text-[clamp(40px,6.1vw,88px)] leading-none`}
        >
          Everything you need to build{" "}
          <span className={`pr-[.12em] italic ${GRADIENT_TEXT}`}>
            better backends.
          </span>
        </h2>

        <p className="mt-10 max-w-xl text-[18px] leading-snug tracking-[-0.02em] text-[#acafb9]">
          Practical tools and a clean architecture designed to make backend
          development more straightforward.
        </p>
      </div>
    </section>
  );
}

function FeaturesFan() {
  const ref = useRef<HTMLElement>(null);
  useScrollVar(ref, "cross");

  const count = features.length;
  const mid = (count - 1) / 2;

  const fanStyle = {
    "--f": "clamp(0, calc((var(--p) - .12) * 2.4), 1)",
    "--w": `min(320px, calc((100vw - 80px) / ${(1 + (count - 1) * 0.32).toFixed(2)}))`,
  } as CSSProperties;

  return (
    <section
      ref={ref}
      className="lykos-fan relative isolate overflow-hidden bg-[#040406] py-24 sm:py-36"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_48%,rgba(190,200,220,.07),transparent_65%)]" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-125 w-225 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(190,200,220,.045),transparent_70%)] blur-3xl" />

      <div
        className="mx-auto flex w-full max-w-[1800px] items-center justify-center px-8 sm:px-10 lg:px-12"
        style={fanStyle}
      >
        {features.map(({ title, text, icon: Icon }, i) => {
          const offset = mid - i;
          const tilt = (i - mid) * 2;
          const drop = Math.abs(i - mid) * 12;

          return (
            <div
              key={title}
              className="group relative shrink-0 hover:z-50!"
              style={{
                width: "var(--w)",
                marginLeft: i === 0 ? 0 : "calc(var(--w) * -0.32)",
                zIndex: i + 1,
                transform: `
                  translateX(calc((1 - var(--f)) * ${offset} * var(--w) * .32))
                  translateY(calc(var(--f) * ${drop}px))
                  rotate(calc(var(--f) * ${tilt}deg))
                `,
                transition: "transform 800ms cubic-bezier(.22,1,.36,1)",
              }}
            >
              <Case
                className="
                  relative isolate flex aspect-4/5 flex-col
                  items-center justify-center overflow-hidden
                  rounded-[20px] border border-white/10
                  bg-[linear-gradient(145deg,#19191c_0%,#101013_48%,#08080a_100%)]
                  p-3 text-center
                  shadow-[0_22px_55px_rgba(0,0,0,.7)]
                  transition-all duration-500 ease-out
                  group-hover:-translate-y-2
                  group-hover:border-white/25
                  group-hover:shadow-[0_25px_65px_rgba(190,200,220,.12)]
                  sm:rounded-[26px] sm:p-5
                "
              >
                <div
                  className="
                    pointer-events-none absolute -right-1/3 -top-1/3
                    aspect-square w-[85%] rounded-full
                    bg-[radial-gradient(circle,rgba(230,235,245,.13),transparent_70%)]
                    opacity-60 blur-xl transition-opacity duration-500
                    group-hover:opacity-100
                  "
                />

                <div
                  className="
                    pointer-events-none absolute inset-0
                    bg-[linear-gradient(125deg,transparent_30%,rgba(255,255,255,.045)_48%,transparent_65%)]
                    opacity-70 transition-opacity duration-500
                    group-hover:opacity-100
                  "
                />

                <div className="pointer-events-none absolute left-[18%] top-[15%] size-1 rounded-full bg-white/35 shadow-[0_0_8px_rgba(255,255,255,.3)]" />
                <div className="pointer-events-none absolute right-[17%] top-[32%] size-0.75 rounded-full bg-white/30" />
                <div className="pointer-events-none absolute bottom-[18%] left-[25%] size-0.75 rounded-full bg-white/25" />

                <div className="pointer-events-none absolute inset-x-[12%] top-0 h-px bg-linear-to-r from-transparent via-white/30 to-transparent" />

                <div className="relative z-10 flex flex-col items-center">
                  <div
                    className="
                      mb-4 flex items-center justify-center
                      rounded-full border border-white/10
                      bg-[linear-gradient(145deg,rgba(255,255,255,.09),rgba(255,255,255,.015))]
                      p-3
                      shadow-[inset_0_1px_1px_rgba(255,255,255,.10),0_8px_25px_rgba(0,0,0,.4)]
                      transition-all duration-500
                      group-hover:border-white/25
                      group-hover:shadow-[0_0_25px_rgba(210,220,235,.10)]
                    "
                  >
                    <Icon
                      className="
                        size-[clamp(30px,3.5vw,54px)]
                        text-[#c9cbd2]
                        transition-all duration-500
                        group-hover:text-white
                        group-hover:drop-shadow-[0_0_14px_rgba(230,235,245,.4)]
                      "
                    />
                  </div>

                  <h3
                    className="
                      px-2 font-semibold leading-tight
                      tracking-[-0.02em] text-[#e7e7eb]
                    "
                    style={{
                      fontSize: "clamp(12px, 1.15vw, 18px)",
                    }}
                  >
                    {title}
                  </h3>

                  <p
                    className="
                      relative mt-3 hidden px-3
                      text-[clamp(11px,.9vw,14px)]
                      leading-relaxed font-light
                      text-[#858995]
                      transition-colors duration-500
                      group-hover:text-[#c1c4ce]
                      sm:block
                    "
                  >
                    {text}
                  </p>
                </div>

                <div
                  className="
                    pointer-events-none absolute bottom-0 left-[20%]
                    h-px w-[60%]
                    bg-linear-to-r from-transparent via-white/25 to-transparent
                    opacity-60 transition-opacity duration-500
                    group-hover:opacity-100
                  "
                />
              </Case>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function Welcome() {
  const uid = useId();

  return (
    <main
      aria-labelledby={`${uid}-title`}
      className={`${inter.className}  min-h-screen overflow-x-clip bg-[#040406] text-white antialiased selection:bg-[#1677ff]/40`}
    >
      <style>{cinematicCss}</style>
      <Navbar />

      <Hero />

      <Intro text="Build backend applications with clarity and confidence." />

      <Fan />

      <Showcase />

      <FeaturesFan />
    </main>
  );
}
