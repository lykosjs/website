"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Sora } from "next/font/google";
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

const sora = Sora({ subsets: ["latin"], display: "swap" });

const LOGO = "/favicon.ico";
const DOCS = "/docs/v1.0.0/installation";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-main-color";

type Item = {
  title: string;
  text: string;
  icon: IconType;
};

const miniFeatures: Item[] = [
  { title: "Bun", text: "Fast runtime", icon: SiBun },
  { title: "TypeScript", text: "Type safe", icon: SiTypescript },
  { title: "CLI", text: "Code generators", icon: BsTerminalFill },
  { title: "Architecture", text: "Modular & scalable", icon: MdAccountTree },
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
    from { opacity: 0; transform: translateY(28px) scale(.97); filter: blur(14px); }
    to   { opacity: 1; transform: none; filter: blur(0); }
  }
  @keyframes lykos-wake {
    0%   { opacity: 0; transform: scaleY(.02); }
    35%  { opacity: 1; transform: scaleY(.06); }
    55%  { transform: scaleY(.5); }
    62%  { transform: scaleY(.08); }
    100% { opacity: 1; transform: scaleY(1); }
  }
  @keyframes lykos-blink {
    0%, 93%, 97%, 100% { transform: scaleY(1); }
    95% { transform: scaleY(.04); }
  }
  @keyframes lykos-breathe {
    0%, 100% { opacity: .55; transform: scale(1); }
    50%      { opacity: 1;   transform: scale(1.08); }
  }
  .lykos-rise { animation: lykos-rise 1.4s cubic-bezier(.16,1,.3,1) both; }
  .lykos-wake { transform-origin: center; animation: lykos-wake 1.8s cubic-bezier(.7,0,.2,1) .3s both; }
  .lykos-blink { transform-origin: 50% 60%; animation: lykos-blink 7s ease-in-out 3s infinite; }
  .lykos-breathe { animation: lykos-breathe 6s ease-in-out infinite; }
  @media (prefers-reduced-motion: reduce) {
    .lykos-rise, .lykos-wake, .lykos-blink, .lykos-breathe { animation: none; }
  }
`;

/* Blue sparks and short electric arcs, drawn on a canvas. */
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
      { threshold: 0.15 },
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

/* Words light up one by one as the reader scrolls. */
function ScrollText({ text }: { text: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [progress, setProgress] = useState(0);
  const words = text.split(" ");

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const element = ref.current;
      if (!element) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setProgress(1);
        return;
      }
      const { top } = element.getBoundingClientRect();
      const value =
        (window.innerHeight * 0.85 - top) / (window.innerHeight * 0.5);
      setProgress(Math.min(1, Math.max(0, value)));
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <h2
      ref={ref}
      className="mt-8 text-balance text-[clamp(36px,6.4vw,84px)] leading-[1.1] font-semibold tracking-[-0.05em]"
    >
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="transition-opacity duration-300"
          style={{ opacity: progress * words.length > i ? 1 : 0.13 }}
        >
          {word}{" "}
        </span>
      ))}
    </h2>
  );
}

/* Each feature stays in shadow until it reaches the light. */
function FeatureRow({ title, text, icon: Icon }: Item) {
  const ref = useRef<HTMLLIElement>(null);
  const [lit, setLit] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLit(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -30% 0px", threshold: 0.6 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <li
      ref={ref}
      className={`relative flex gap-6 py-12 transition-opacity duration-1000 motion-reduce:transition-none sm:gap-10 ${
        lit ? "opacity-100" : "opacity-20"
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute top-0 left-0 h-px bg-gradient-to-r from-[#2f8cff] via-[#2f8cff]/25 to-transparent transition-[width] duration-[1600ms] ease-out ${
          lit ? "w-full" : "w-0"
        }`}
      />

      <Icon
        size={34}
        className="mt-1 shrink-0 text-main-color drop-shadow-[0_0_14px_#1677ff]"
      />

      <div>
        <h3 className="text-2xl font-semibold tracking-[-0.03em] sm:text-4xl">
          {title}
        </h3>
        <p className="mt-4 max-w-xl text-base leading-8 text-white/55 sm:text-lg">
          {text}
        </p>
      </div>
    </li>
  );
}

function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable.
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy command: ${command}`}
      className={`inline-flex h-[52px] max-w-full items-center gap-3 rounded-full bg-white/[0.07] px-6 text-xs text-white backdrop-blur-xl transition-colors duration-300 hover:bg-white/[0.13] sm:text-sm ${focusRing}`}
    >
      <span className="font-mono text-main-color">$</span>
      <code className="font-mono whitespace-nowrap">{command}</code>
      <span className="ml-1 text-white/60">
        {copied ? <FiCheck size={16} /> : <FiCopy size={16} />}
      </span>
    </button>
  );
}

export default function Welcome() {
  return (
    <main
      className={`${sora.className} min-h-screen overflow-x-clip bg-black text-white antialiased selection:bg-[#1677ff]/40`}
    >
      <style>{cinematicCss}</style>
      <Navbar />

      {/* HERO */}
      <section className="relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 pt-28 pb-24">
        <div className="pointer-events-none absolute inset-0 -z-30">
          <Image
            src="/images/lykosgif.gif"
            alt=""
            fill
            priority
            unoptimized
            className="object-cover object-center opacity-70 brightness-75"
          />
        </div>

        {/* Vignette and blue underlight */}
        <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_45%,rgba(0,0,0,.45)_0%,rgba(0,0,0,.2)_55%,rgba(0,0,0,.75)_100%)]" />
        <div className="lykos-breathe pointer-events-none absolute inset-x-0 bottom-0 -z-20 h-3/5 bg-[radial-gradient(ellipse_at_50%_100%,rgba(0,82,255,.38),transparent_65%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-20 h-40 bg-gradient-to-t from-black to-transparent" />

        <Sparks />

        <div className="flex w-full max-w-6xl flex-col items-center text-center">

          <div
            className="lykos-rise mt-6 flex items-center gap-3"
            style={{ animationDelay: "1.4s" }}
          >
            <Image
              src={LOGO}
              alt="LykosJS logo"
              width={56}
              height={56}
              priority
              unoptimized
              className="size-12 object-contain drop-shadow-[0_0_18px_#1677ff] sm:size-14"
            />
            <span className="text-xl font-semibold tracking-tight">
              LykosJS
            </span>
          </div>

          <h1
            className="lykos-rise mt-8 text-balance text-[clamp(44px,8.5vw,116px)] leading-[1.02] font-bold tracking-[-0.065em]"
            style={{ animationDelay: "1.7s" }}
          >
            <span className="block bg-gradient-to-b from-white to-[#8a9bb8] bg-clip-text pb-2 text-transparent">
              Built for Speed.
            </span>
            <span className="block bg-gradient-to-b from-[#bfe3ff] via-[#2f8cff] to-[#06266f] bg-clip-text pb-3 text-transparent drop-shadow-[0_0_40px_rgba(22,119,255,.45)]">
              Designed for Scale.
            </span>
          </h1>

          <p
            className="lykos-rise mt-6 max-w-2xl text-base leading-8 text-white/60 sm:text-lg"
            style={{ animationDelay: "2.1s" }}
          >
            A lightweight, modular backend framework built for speed and
            Developer Experience. Powered by Bun and TypeScript.
          </p>

          <div
            className="lykos-rise mt-10 flex flex-wrap items-center justify-center gap-4"
            style={{ animationDelay: "2.4s" }}
          >
            <Link
              href={DOCS}
              className={`group inline-flex h-[52px] items-center gap-2 rounded-full bg-white px-8 text-sm font-semibold text-black transition-shadow duration-500 hover:shadow-[0_0_48px_rgba(47,140,255,.85)] ${focusRing}`}
            >
              Get Started
              <FiArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <CopyCommand command="bun create lykosjs my-app" />
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-32 sm:py-48">
        <div className="mx-auto max-w-5xl text-center">
          <span className="text-lg font-medium text-main-color">
            Introducing LykosJS
          </span>

          <ScrollText text="Build backend applications with clarity and confidence." />

          <Reveal>
            <p className="mx-auto mt-10 max-w-2xl text-base leading-8 text-white/55 sm:text-lg">
              A lightweight, modular backend framework built for speed and
              Developer Experience. Powered by Bun and TypeScript.
            </p>
          </Reveal>
        </div>

        <Reveal className="mx-auto mt-28 max-w-6xl">
          <ul className="grid grid-cols-2 gap-y-16 text-center lg:grid-cols-4">
            {miniFeatures.map(({ title, text, icon: Icon }) => (
              <li key={title} className="group flex flex-col items-center">
                <Icon
                  size={46}
                  className="text-white/80 transition-[color,filter] duration-500 group-hover:text-[#5bb0ff] group-hover:drop-shadow-[0_0_20px_#1677ff]"
                />
                <h3 className="mt-6 text-xl font-semibold tracking-tight sm:text-2xl">
                  {title}
                </h3>
                <p className="mt-2 text-sm text-white/45">{text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* FEATURES */}
      <section id="features" className="relative isolate px-6 pt-24 pb-[35vh]">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_0%_30%,rgba(0,71,214,.2),transparent_55%)]" />

        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <span className="text-lg font-medium text-main-color">
                Features
              </span>
              <h2 className="mt-5 text-4xl leading-[1.12] font-semibold tracking-[-0.05em] sm:text-6xl">
                Everything you need to build better backends.
              </h2>
              <p className="mt-6 max-w-md text-base leading-8 text-white/55">
                Practical tools and a clean architecture designed to make
                backend development more straightforward.
              </p>
            </Reveal>
          </div>

          <ul>
            {features.map((feature) => (
              <FeatureRow key={feature.title} {...feature} />
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
