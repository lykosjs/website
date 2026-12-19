"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode, RefObject } from "react";
import { Inter, Manrope } from "next/font/google";
import Label from "./Label";

const inter = Inter({ subsets: ["latin"], display: "swap" });
const manrope = Manrope({ subsets: ["latin"], display: "swap" });

type Framework = {
  name: string;
  subtitle: string;
  description: string;
  logo: string;
  position: string;
  url: string;
  logoClass?: string;
  delay: string;
};

const frameworks: Framework[] = [
  {
    name: "Laravel",
    subtitle: "Developer Productivity",
    description: "Expressive APIs and a productive developer experience.",
    logo: "https://cdn.simpleicons.org/laravel",
    url: "https://laravel.com",
    position: "lg:left-0 lg:top-0",
    delay: "0.9s",
  },
  {
    name: "NestJS",
    subtitle: "Structured Architecture",
    description: "Modular design, dependency injection and organization.",
    logo: "https://cdn.simpleicons.org/nestjs",
    url: "https://nestjs.com",
    position: "lg:right-0 lg:top-0",
    delay: "1.05s",
  },
  {
    name: "Express.js",
    subtitle: "Flexibility",
    description: "A lightweight foundation with freedom to build.",
    logo: "https://cdn.simpleicons.org/express/ffffff",
    url: "https://expressjs.com",
    position: "lg:bottom-0 lg:left-0",
    delay: "1.2s",
  },
  {
    name: "Elysia",
    subtitle: "Performance & Type Safety",
    description: "A modern TypeScript-first approach to backend development.",
    logo: "/elysia.png",
    url: "https://elysiajs.com",
    position: "lg:bottom-0 lg:right-0",
    logoClass: "max-w-[90px]",
    delay: "1.35s",
  },
];

const principles = [
  "Productivity",
  "Modular Architecture",
  "Flexibility",
  "Performance",
];

const headlineLines = [
  { words: ["Four", "philosophies."], tone: "white" },
  { words: ["One", "unified", "framework."], tone: "blue" },
] as const;

const bolts = [
  { d: "M450 300 L405 248 L418 232 L340 188 L352 170 L190 90", delay: "0.3s" },
  { d: "M450 300 L495 248 L482 232 L560 188 L548 170 L710 90", delay: "0.45s" },
  { d: "M450 300 L405 352 L418 368 L340 412 L352 430 L190 510", delay: "0.6s" },
  {
    d: "M450 300 L495 352 L482 368 L560 412 L548 430 L710 510",
    delay: "0.75s",
  },
];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-main-color";

const gradientText =
  "bg-gradient-to-b from-white via-[#9fd0ff] to-[#3d8dff] bg-clip-text text-transparent";

const whiteGradientText =
  "bg-gradient-to-b from-white via-white to-[#7f93b8] bg-clip-text text-transparent";

const cinematicCss = `
  @keyframes four-rise {
    from { opacity: 0; transform: translateY(36px) scale(.97); filter: blur(16px); }
    to   { opacity: 1; transform: none; filter: blur(0); }
  }
  @keyframes four-aura {
    0%, 100% { opacity: .4; transform: scale(1); }
    50%      { opacity: .85; transform: scale(1.16); }
  }
  @keyframes four-travel {
    0% { stroke-dashoffset: .1; }
    40%, 100% { stroke-dashoffset: -1; }
  }

  .four-rise { animation: four-rise 1.5s cubic-bezier(.16,1,.3,1) both; }
  .four-aura { animation: four-aura 5s ease-in-out infinite; }

  .four-line {
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
    transition: stroke-dashoffset 1.2s cubic-bezier(.16,1,.3,1) var(--d);
  }
  .four-pulse { stroke-dasharray: .1 2; stroke-dashoffset: .1; opacity: 0; }
  .four-in .four-line { stroke-dashoffset: 0; }
  .four-in .four-pulse {
    opacity: 1;
    animation: four-travel 3s cubic-bezier(.4,0,.2,1) calc(var(--d) + 1.4s) infinite;
  }

  .four-card {
    opacity: 0;
    transform: translateY(28px) scale(.97);
    filter: blur(12px);
    transition:
      opacity 1s ease var(--d),
      transform 1s cubic-bezier(.16,1,.3,1) var(--d),
      filter 1s ease var(--d);
  }
  .four-in .four-card { opacity: 1; transform: none; filter: blur(0); }

  @media (prefers-reduced-motion: reduce) {
    .four-rise, .four-aura { animation: none; }
    .four-card { opacity: 1; transform: none; filter: none; transition: none; }
    .four-line { stroke-dashoffset: 0; transition: none; }
    .four-pulse { display: none; }
    .four-pop, .four-words { --p: 1 !important; }
  }
`;

type ScrollMode = "sticky" | "cross";

function useScrollVar<T extends HTMLElement>(
  ref: RefObject<T | null>,
  mode: ScrollMode = "cross",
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

function useInView<T extends Element = HTMLDivElement>(threshold = 0.15) {
  const ref = useRef<T>(null);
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
      { threshold },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, visible } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-[opacity,transform,filter] duration-1000 ease-out motion-reduce:transition-none ${
        visible
          ? "translate-y-0 opacity-100 blur-none"
          : "translate-y-10 opacity-0 blur-md"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function StarField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const random = (min: number, max: number) =>
      Math.random() * (max - min) + min;

    type Star = {
      x: number;
      y: number;
      radius: number;
      opacity: number;
      speed: number;
      phase: number;
    };

    let stars: Star[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let running = false;
    let comet: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
    } | null = null;

    const resize = () => {
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(320, Math.floor((width * height) / 2800));
      stars = Array.from({ length: count }, () => ({
        x: random(0, width),
        y: random(0, height),
        radius: random(0.4, 1.5),
        opacity: random(0.25, 0.9),
        speed: random(0.0003, 0.0012),
        phase: random(0, Math.PI * 2),
      }));

      if (reduce) draw(0);
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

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

      if (reduce) return;

      if (!comet && Math.random() < 0.0018) {
        comet = {
          x: random(width * 0.1, width * 0.8),
          y: random(0, height * 0.35),
          vx: random(5, 8),
          vy: random(2, 3.5),
          life: 1,
        };
      }

      if (comet) {
        const tail = ctx.createLinearGradient(
          comet.x,
          comet.y,
          comet.x - comet.vx * 14,
          comet.y - comet.vy * 14,
        );
        tail.addColorStop(0, `rgba(255,255,255,${comet.life * 0.9})`);
        tail.addColorStop(1, "rgba(255,255,255,0)");

        ctx.strokeStyle = tail;
        ctx.lineWidth = 1.2;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(comet.x, comet.y);
        ctx.lineTo(comet.x - comet.vx * 14, comet.y - comet.vy * 14);
        ctx.stroke();

        comet.x += comet.vx;
        comet.y += comet.vy;
        comet.life -= 0.014;
        if (comet.life <= 0) comet = null;
      }
    };

    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    const visibility = new IntersectionObserver(([entry]) => {
      if (reduce) return;
      if (entry.isIntersecting && !running) {
        running = true;
        frame = requestAnimationFrame(loop);
      } else if (!entry.isIntersecting) {
        running = false;
        cancelAnimationFrame(frame);
      }
    });

    resize();
    visibility.observe(host);

    return () => {
      resizeObserver.disconnect();
      visibility.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
    />
  );
}

function NightCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollVar(ref);

  const grow = "clamp(0, calc(var(--p) * 2.6), 1)";

  return (
    <div ref={ref} className="four-pop px-3 sm:px-5">
      <div
        className={`relative isolate overflow-clip bg-[#020203] ring-1 ring-white/10 ${className}`}
        style={{
          transform: `scale(calc(.88 + .12 * ${grow}))`,
          borderRadius: `calc(72px - 40px * ${grow})`,
        }}
      >
        <StarField />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[-5] bg-[radial-gradient(ellipse_at_75%_30%,rgba(190,200,220,.07),transparent_55%),radial-gradient(ellipse_at_50%_50%,transparent_35%,rgba(0,0,0,.7)_100%)]"
        />

        {children}
      </div>
    </div>
  );
}

function Principles() {
  const { ref, visible } = useInView<HTMLDivElement>();

  return (
    <div ref={ref}>
      <ul className="m-0 grid list-none gap-12 p-0 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        {principles.map((item, index) => (
          <li
            key={item}
            className={`group relative pl-8 transition-opacity duration-1000 motion-reduce:transition-none lg:pt-10 lg:pr-6 lg:pl-0 ${
              visible ? "opacity-100" : "opacity-10"
            }`}
            style={{ transitionDelay: `${index * 350}ms` }}
          >
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 h-full w-px bg-linear-to-b from-[#7cc0ff] to-transparent lg:h-px lg:w-full lg:bg-linear-to-r lg:from-[#7cc0ff] lg:to-[#1677ff]/25"
            />
            <span
              aria-hidden="true"
              className="absolute top-0 -left-0.75 size-1.75 rounded-full bg-white shadow-[0_0_16px_5px_#1677ff] lg:-top-0.75 lg:left-0"
            />

            <p
              className={`${manrope.className} m-0 text-2xl font-medium tracking-[-0.04em] text-white/80 transition-[color,text-shadow] duration-500 group-hover:text-white group-hover:[text-shadow:0_0_20px_#1677ff] sm:text-3xl`}
            >
              {item}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Intro() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollVar(ref, "sticky");

  const total = headlineLines.reduce((sum, line) => sum + line.words.length, 0);
  const speed = (total * 1.1).toFixed(2);
  let index = 0;

  return (
    <div ref={ref} className="four-words relative h-[300vh]">
      <div className="sticky top-0 flex h-svh items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_60%,rgba(190,200,220,.07),transparent_60%)]"
          style={{ opacity: "clamp(0, calc(var(--p) * 2), 1)" }}
        />

        <div className="mx-auto w-full max-w-375 px-6 sm:px-12 lg:px-20">
          <div className="grid gap-10 lg:grid-cols-[1.5fr_.5fr] lg:items-end">
            <div>
              <Label>One Framework. Four Strengths.</Label>
              <h2
                id="four-in-one-title"
                className={`${manrope.className} mt-8 max-w-[18ch] text-balance text-[clamp(44px,7.6vw,124px)] leading-[1.03] font-medium tracking-[-0.055em]`}
              >
                {headlineLines.map((line) => (
                  <span
                    key={line.words.join(" ")}
                    className={`block ${
                      line.tone === "blue"
                        ? "drop-shadow-[0_0_40px_rgba(22,119,255,.4)]"
                        : ""
                    }`}
                  >
                    {line.words.map((word) => {
                      const i = index++;
                      const w = `clamp(0, calc(var(--p) * ${speed} - ${i}), 1)`;

                      return (
                        <span
                          key={`${word}-${i}`}
                          className={`mr-[.22em] inline-block pb-3 will-change-[opacity,transform,filter] ${
                            line.tone === "blue"
                              ? gradientText
                              : whiteGradientText
                          }`}
                          style={{
                            opacity: `calc(.1 + .9 * ${w})`,
                            transform: `translateY(calc((1 - ${w}) * 32px)) scale(calc(.94 + .06 * ${w}))`,
                            filter: `blur(calc((1 - ${w}) * 14px))`,
                          }}
                        >
                          {word}
                        </span>
                      );
                    })}
                  </span>
                ))}
              </h2>
            </div>

            <p
              className="max-w-sm text-sm leading-7 text-white/55 sm:text-base"
              style={{
                opacity: "clamp(0, calc((var(--p) - .6) * 4), 1)",
                transform:
                  "translateY(calc((1 - clamp(0, (var(--p) - .6) * 4, 1)) * 40px))",
              }}
            >
              LykosJS brings together the strengths of four influential backend
              ecosystems into one cohesive development experience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FourInOne({
  logoSrc = "/logo.png",
}: {
  logoSrc?: string;
}) {
  const { ref: stageRef, visible } = useInView<HTMLDivElement>(0.2);

  return (
    <section
      id="four-in-one"
      aria-labelledby="four-in-one-title"
      className={`${inter.className} relative isolate overflow-x-clip bg-black text-white antialiased selection:bg-[#1677ff]/40`}
    >
      <style>{cinematicCss}</style>

      <Intro />

      <div className="pt-8 sm:pt-16">
        <NightCard className="px-5 py-16 sm:px-12 sm:py-24 lg:px-20">
          <div
            ref={stageRef}
            className={`relative mx-auto grid max-w-260 grid-cols-2 gap-4 lg:block lg:h-155 ${
              visible ? "four-in" : ""
            }`}
          >
            <svg
              viewBox="0 0 900 600"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden size-full drop-shadow-[0_0_6px_rgba(170,205,255,.55)] lg:block"
            >
              {bolts.map((bolt) => (
                <g key={bolt.d} style={{ ["--d" as string]: bolt.delay }}>
                  <path
                    d={bolt.d}
                    pathLength={1}
                    className="four-line"
                    stroke="#b9d4ff"
                    strokeOpacity=".4"
                    strokeWidth="1.25"
                  />
                  <path
                    d={bolt.d}
                    pathLength={1}
                    className="four-pulse"
                    stroke="#ffffff"
                    strokeWidth="2.5"
                  />
                </g>
              ))}
            </svg>

            <div className="relative order-first col-span-2 mb-6 flex flex-col items-center text-center lg:absolute lg:top-1/2 lg:left-1/2 lg:z-10 lg:mb-0 lg:-translate-x-1/2 lg:-translate-y-1/2">
              <div className="relative grid size-44 place-items-center sm:size-56">
                <span
                  aria-hidden="true"
                  className="four-aura absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(190,200,220,.2),transparent_68%)] blur-xl"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-6 rounded-full bg-black/70 ring-1 ring-white/15 backdrop-blur-2xl sm:inset-8"
                />
                <img
                  src={logoSrc}
                  alt="LykosJS logo"
                  className="four-rise relative size-24 object-contain drop-shadow-[0_0_30px_rgba(22,119,255,.55)] sm:size-28"
                />
              </div>

              <span
                className={`${manrope.className} mt-2 text-3xl font-medium tracking-tighter [text-shadow:0_0_18px_#1677ff,0_0_44px_#0047d6] sm:text-4xl`}
              >
                Lykos<span className="text-main-color">JS</span>
              </span>
              <span className="mt-2 text-sm text-[#9fd8ff]">Four in one</span>
            </div>

            {frameworks.map((framework) => (
              <a
                key={framework.name}
                href={framework.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${framework.name} official website`}
                style={{ ["--d" as string]: framework.delay }}
                className={`four-card group block ${focusRing} lg:absolute lg:z-0 lg:w-67.5 ${framework.position}`}
              >
                <span
                  className="
                    relative isolate flex h-full flex-col
                    items-center justify-center overflow-hidden
                    rounded-[20px] border border-white/10
                    bg-[linear-gradient(145deg,#19191c_0%,#101013_48%,#08080a_100%)]
                    p-4 text-center
                    shadow-[0_22px_55px_rgba(0,0,0,.7)]
                    transition-all duration-500 ease-out
                    group-hover:-translate-y-2
                    group-hover:border-white/25
                    group-hover:shadow-[0_25px_65px_rgba(190,200,220,.12)]
                    sm:rounded-[26px] sm:p-6
                  "
                >
                  <span
                    aria-hidden="true"
                    className="
                      pointer-events-none absolute -right-1/3 -top-1/3
                      aspect-square w-[85%] rounded-full
                      bg-[radial-gradient(circle,rgba(230,235,245,.13),transparent_70%)]
                      opacity-60 blur-xl transition-opacity duration-500
                      group-hover:opacity-100
                    "
                  />

                  <span
                    aria-hidden="true"
                    className="
                      pointer-events-none absolute inset-0
                      bg-[linear-gradient(125deg,transparent_30%,rgba(255,255,255,.045)_48%,transparent_65%)]
                      opacity-70 transition-opacity duration-500
                      group-hover:opacity-100
                    "
                  />

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[18%] top-[15%] size-1 rounded-full bg-white/35 shadow-[0_0_8px_rgba(255,255,255,.3)]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-[17%] top-[32%] size-0.75 rounded-full bg-white/30"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-[18%] left-[25%] size-0.75 rounded-full bg-white/25"
                  />

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-[12%] top-0 h-px bg-linear-to-r from-transparent via-white/30 to-transparent"
                  />

                  <span className="relative z-10 flex flex-col items-center">
                    <span
                      className="
                        mb-4 flex items-center justify-center
                        rounded-full border border-white/10
                        bg-[linear-gradient(145deg,rgba(255,255,255,.09),rgba(255,255,255,.015))]
                        p-3.5
                        shadow-[inset_0_1px_1px_rgba(255,255,255,.10),0_8px_25px_rgba(0,0,0,.4)]
                        transition-all duration-500
                        group-hover:border-white/25
                        group-hover:shadow-[0_0_25px_rgba(210,220,235,.10)]
                      "
                    >
                      <img
                        src={framework.logo}
                        alt={`${framework.name} logo`}
                        loading="lazy"
                        className={`h-10 w-10 object-contain opacity-80 transition-[opacity,filter] duration-500 group-hover:opacity-100 group-hover:drop-shadow-[0_0_14px_rgba(230,235,245,.4)] ${framework.logoClass ?? ""}`}
                      />
                    </span>

                    <span
                      className={`${manrope.className} px-2 text-xl leading-tight font-semibold tracking-[-0.02em] text-[#e7e7eb] sm:text-2xl`}
                    >
                      {framework.name}
                    </span>
                    <span className="mt-1.5 px-2 text-xs font-semibold text-[#8cc8ff] sm:text-sm">
                      {framework.subtitle}
                    </span>
                    <span className="mt-3 px-2 text-xs leading-relaxed font-light text-[#858995] transition-colors duration-500 group-hover:text-[#c1c4ce] sm:text-sm">
                      {framework.description}
                    </span>
                  </span>

                  <span
                    aria-hidden="true"
                    className="
                      pointer-events-none absolute bottom-0 left-[20%]
                      h-px w-[60%]
                      bg-linear-to-r from-transparent via-white/25 to-transparent
                      opacity-60 transition-opacity duration-500
                      group-hover:opacity-100
                    "
                  />
                </span>
              </a>
            ))}
          </div>
        </NightCard>
      </div>

      <div className="mx-auto max-w-375 px-6 pt-32 pb-28 sm:px-12 sm:pt-44 sm:pb-40 lg:px-20">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-[1.5fr_.5fr] lg:items-end">
            <h3
              className={`${manrope.className} max-w-[18ch] text-balance text-[clamp(38px,6vw,96px)] leading-[1.05] font-medium tracking-[-0.055em]`}
            >
              <span className={gradientText}>
                The best of four worlds. Built as one.
              </span>
            </h3>

            <p className="max-w-sm text-sm leading-7 text-white/55 sm:text-base">
              From Laravel-inspired productivity and NestJS-style architecture
              to Express-like flexibility and Elysia-inspired performance,
              LykosJS brings these ideas together without forcing you to work
              across four different frameworks.
            </p>
          </div>
        </Reveal>

        <div className="mt-20 sm:mt-28">
          <Principles />
        </div>
      </div>
    </section>
  );
}
