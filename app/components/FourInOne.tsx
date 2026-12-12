"use client";

import { useEffect, useRef, useState } from "react";
import { Sora } from "next/font/google";

const sora = Sora({ subsets: ["latin"], display: "swap" });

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

// Jagged bolts from the center outwards (inside a 900x600 viewBox)
const bolts = [
  { d: "M450 300 L405 248 L418 232 L340 188 L352 170 L190 90", delay: "0.3s" },
  { d: "M450 300 L495 248 L482 232 L560 188 L548 170 L710 90", delay: "0.45s" },
  { d: "M450 300 L405 352 L418 368 L340 412 L352 430 L190 510", delay: "0.6s" },
  { d: "M450 300 L495 352 L482 368 L560 412 L548 430 L710 510", delay: "0.75s" },
];

const cinematicCss = `
  .fio-rise {
    opacity: 0;
    transform: translateY(28px);
    filter: blur(12px);
    transition: opacity 1s ease var(--d), transform 1s cubic-bezier(.16,1,.3,1) var(--d), filter 1s ease var(--d);
  }
  .fio-line {
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
    transition: stroke-dashoffset .9s cubic-bezier(.7,0,.2,1) var(--d);
  }
  .fio-pulse { stroke-dasharray: .1 2; stroke-dashoffset: .1; opacity: 0; }
  .fio-in .fio-rise { opacity: 1; transform: none; filter: none; }
  .fio-in .fio-line { stroke-dashoffset: 0; }
  .fio-in .fio-pulse {
    opacity: 1;
    animation: fio-travel 3s cubic-bezier(.4,0,.2,1) calc(var(--d) + 1.4s) infinite;
  }
  .fio-aura { animation: fio-breathe 4s ease-in-out infinite; }
  @keyframes fio-travel {
    0% { stroke-dashoffset: .1; }
    40%, 100% { stroke-dashoffset: -1; }
  }
  @keyframes fio-breathe {
    0%, 100% { opacity: .5; transform: scale(1); }
    50% { opacity: 1; transform: scale(1.15); }
  }
  @media (prefers-reduced-motion: reduce) {
    .fio-rise { opacity: 1; transform: none; filter: none; transition: none; }
    .fio-line { stroke-dashoffset: 0; transition: none; }
    .fio-pulse { display: none; }
    .fio-aura { animation: none; }
  }
`;

export default function FourInOne({
  logoSrc = "/logo.png",
}: {
  logoSrc?: string;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="four-in-one"
      aria-labelledby="four-in-one-title"
      className={`${sora.className} relative isolate overflow-hidden bg-black px-6 py-28 text-white antialiased selection:bg-[#1677ff]/40 sm:py-40`}
    >
      <style>{cinematicCss}</style>

      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_50%,rgba(0,82,255,.26),transparent_42%)]" />

      <div className="mx-auto max-w-[1240px]">
        {/* Heading */}
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-lg font-medium text-main-color">
            One Framework. Four Strengths.
          </span>

          <h2
            id="four-in-one-title"
            className="mt-6 text-[clamp(38px,7vw,92px)] leading-[1.08] font-bold tracking-[-0.06em]"
          >
            <span className="block bg-gradient-to-b from-white to-[#8a9bb8] bg-clip-text pb-2 text-transparent">
              Four philosophies.
            </span>{" "}
            <span className="block bg-gradient-to-b from-[#bfe3ff] via-[#2f8cff] to-[#06266f] bg-clip-text pb-3 text-transparent drop-shadow-[0_0_40px_rgba(22,119,255,.45)]">
              One unified framework.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/55 sm:text-lg">
            LykosJS brings together the strengths of four influential backend
            ecosystems into one cohesive development experience.
          </p>
        </div>

        {/* The pack: one core, four strengths */}
        <div
          ref={stageRef}
          className={`relative mx-auto mt-20 grid max-w-[1040px] grid-cols-2 gap-x-6 gap-y-14 lg:block lg:h-[620px] ${
            visible ? "fio-in" : ""
          }`}
        >
          <svg
            viewBox="0 0 900 600"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden size-full drop-shadow-[0_0_8px_#1677ff] lg:block"
          >
            {bolts.map((bolt) => (
              <g key={bolt.d} style={{ ["--d" as string]: bolt.delay }}>
                <path
                  d={bolt.d}
                  pathLength={1}
                  className="fio-line"
                  stroke="#1677ff"
                  strokeOpacity=".55"
                  strokeWidth="1.25"
                />
                <path
                  d={bolt.d}
                  pathLength={1}
                  className="fio-pulse"
                  stroke="#e8f6ff"
                  strokeWidth="2.5"
                />
              </g>
            ))}
          </svg>

          {/* Center */}
          <div className="relative col-span-2 flex flex-col items-center text-center lg:absolute lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2">
            <div className="relative grid size-44 place-items-center sm:size-56">
              <span
                aria-hidden="true"
                className="fio-aura absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(22,119,255,.65),transparent_68%)]"
              />
              <img
                src={logoSrc}
                alt="LykosJS logo"
                className="relative size-28 object-contain drop-shadow-[0_0_26px_#1677ff] sm:size-36"
              />
            </div>

            <span className="text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
              Lykos<span className="text-main-color">JS</span>
            </span>
            <span className="mt-2 text-sm text-white/55">Four in one</span>
          </div>

          {frameworks.map((framework) => (
            <a
              key={framework.name}
              href={framework.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${framework.name} official website`}
              style={{ ["--d" as string]: framework.delay }}
              className={`fio-rise group flex flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-main-color lg:absolute lg:w-[260px] ${framework.position}`}
            >
              <img
                src={framework.logo}
                alt={`${framework.name} logo`}
                loading="lazy"
                className={`h-12 w-12 object-contain opacity-70 transition-[opacity,filter] duration-500 group-hover:opacity-100 group-hover:drop-shadow-[0_0_20px_#1677ff] ${framework.logoClass ?? ""}`}
              />
              <span className="mt-4 text-xl font-semibold tracking-tight transition-[text-shadow] duration-500 group-hover:[text-shadow:0_0_20px_#1677ff] sm:text-2xl">
                {framework.name}
              </span>
              <span className="mt-1.5 text-xs font-semibold text-main-color sm:text-sm">
                {framework.subtitle}
              </span>
              <span className="mt-2 text-xs leading-6 text-white/50 sm:text-sm">
                {framework.description}
              </span>
            </a>
          ))}
        </div>

        {/* Explanation */}
        <div className="mx-auto mt-32 max-w-4xl text-center">
          <h3 className="text-balance text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
            The best of four worlds. Built as one.
          </h3>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-white/55 sm:text-lg">
            From Laravel-inspired productivity and NestJS-style architecture to
            Express-like flexibility and Elysia-inspired performance, LykosJS
            brings these ideas together without forcing you to work across four
            different frameworks.
          </p>

          <ul className="m-0 mt-14 flex list-none flex-wrap items-center justify-center gap-x-10 gap-y-4 p-0">
            {principles.map((item) => (
              <li
                key={item}
                className="text-lg font-semibold text-white/30 transition-[color,text-shadow] duration-500 hover:text-white hover:[text-shadow:0_0_20px_#1677ff] sm:text-2xl"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}