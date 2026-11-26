"use client";

import { useEffect, useRef, useState } from "react";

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
    position: "left-[2%] top-[5%] sm:left-[7%] sm:top-[5%]",
    delay: "0.9s",
  },
  {
    name: "NestJS",
    subtitle: "Structured Architecture",
    description: "Modular design, dependency injection and organization.",
    logo: "https://cdn.simpleicons.org/nestjs",
    url: "https://nestjs.com",
    position: "right-[2%] top-[5%] sm:right-[7%] sm:top-[5%]",
    delay: "1.05s",
  },
  {
    name: "Express.js",
    subtitle: "Flexibility",
    description: "A lightweight foundation with freedom to build.",
    logo: "https://cdn.simpleicons.org/express/ffffff",
    url: "https://expressjs.com",
    position: "left-[2%] bottom-[5%] sm:left-[7%] sm:bottom-[5%]",
    delay: "1.2s",
  },
  {
    name: "Elysia",
    subtitle: "Performance & Type Safety",
    description: "A modern TypeScript-first approach to backend development.",
    logo: "/elysia.png",
    url: "https://elysiajs.com",
    position: "right-[2%] bottom-[5%] sm:right-[7%] sm:bottom-[5%]",
    logoClass: "max-w-[90px] object-contain",
    delay: "1.35s",
  },
];

const principles = [
  "Productivity",
  "Modular Architecture",
  "Flexibility",
  "Performance",
];

// Lines run from the center outwards (x, y inside a 900x560 viewBox)
const connections = [
  { d: "M 450 280 L 205 100", delay: "0.3s" },
  { d: "M 450 280 L 695 100", delay: "0.45s" },
  { d: "M 450 280 L 205 460", delay: "0.6s" },
  { d: "M 450 280 L 695 460", delay: "0.75s" },
];

function FrameworkCard({ framework }: { framework: Framework }) {
  return (
    <a
      href={framework.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${framework.name} official website`}
      style={{ ["--d" as string]: framework.delay }}
      className={`fio-card absolute z-10 flex h-[112px] w-[145px] flex-col justify-center rounded-lg border border-white/10 bg-[#071326] p-3 hover:border-main-color/50 hover:bg-[#0a1b32] focus-visible:outline-2 focus-visible:outline-main-color sm:h-[125px] sm:w-[190px] sm:p-5 ${framework.position}`}
    >
      <div className="mb-2 flex h-7 items-center gap-2.5 sm:mb-3 sm:h-8">
        <img
          src={framework.logo}
          alt={`${framework.name} logo`}
          loading="lazy"
          className={`h-6 w-6 shrink-0 object-contain sm:h-7 sm:w-7 ${framework.logoClass ?? ""}`}
        />

        <span className="truncate text-xs font-semibold text-white sm:text-sm">
          {framework.name}
        </span>
      </div>

      <p className="text-[9px] font-semibold tracking-wide text-main-color sm:text-[10px]">
        {framework.subtitle}
      </p>

      <p className="mt-1 text-[9px] leading-4 text-white/50 sm:text-[11px] sm:leading-5">
        {framework.description}
      </p>
    </a>
  );
}

function ConnectionLines() {
  return (
    <svg
      viewBox="0 0 900 560"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
      fill="none"
      aria-hidden="true"
    >
      {connections.map((line) => (
        <g key={line.d} style={{ ["--d" as string]: line.delay }}>
          {/* Base line, draws itself */}
          <path
            d={line.d}
            pathLength={1}
            className="fio-line"
            stroke="var(--color-main-color)"
            strokeOpacity=".35"
            strokeWidth="1.25"
          />
          {/* Pulse travelling from the center to the framework */}
          <path
            d={line.d}
            pathLength={1}
            className="fio-pulse"
            stroke="var(--color-main-color)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      ))}
    </svg>
  );
}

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
      { threshold: 0.25 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="four-in-one"
      aria-labelledby="four-in-one-title"
      className="overflow-hidden bg-[#03020c] px-6 py-20 font-sans text-white sm:py-24 lg:py-28"
    >
      <style>{`
        .fio-card {
          opacity: 0;
          transform: translateY(14px);
          transition:
            opacity .7s ease,
            transform .7s cubic-bezier(.22, 1, .36, 1),
            border-color .25s ease,
            background-color .25s ease;
        }
        .fio-center {
          opacity: 0;
          transform: translate(-50%, -50%) scale(.94);
          transition:
            opacity .7s ease,
            transform .7s cubic-bezier(.22, 1, .36, 1);
        }
        .fio-ring {
          opacity: 0;
          transition: opacity 1s ease .2s;
        }
        .fio-line {
          stroke-dasharray: 1;
          stroke-dashoffset: 1;
          transition: stroke-dashoffset 1.1s cubic-bezier(.4, 0, .2, 1) var(--d);
        }
        .fio-pulse {
          stroke-dasharray: .08 2;
          stroke-dashoffset: .08;
          opacity: 0;
        }

        .fio-in .fio-card {
          opacity: 1;
          transform: none;
          transition-delay: var(--d), var(--d), 0s, 0s;
        }
        .fio-in .fio-card:hover {
          transform: translateY(-3px);
          transition-delay: 0s;
        }
        .fio-in .fio-center {
          opacity: 1;
          transform: translate(-50%, -50%) scale(1);
        }
        .fio-in .fio-ring { opacity: 1; }
        .fio-in .fio-line { stroke-dashoffset: 0; }
        .fio-in .fio-pulse {
          opacity: 1;
          animation: fio-travel 4s cubic-bezier(.4, 0, .2, 1) infinite;
          animation-delay: calc(var(--d) + 1.6s);
        }

        @keyframes fio-travel {
          0%   { stroke-dashoffset: .08; }
          45%  { stroke-dashoffset: -1; }
          100% { stroke-dashoffset: -1; }
        }

        @media (prefers-reduced-motion: reduce) {
          .fio-card,
          .fio-ring { opacity: 1 !important; transform: none !important; transition: none !important; }
          .fio-center { opacity: 1 !important; transform: translate(-50%, -50%) !important; transition: none !important; }
          .fio-line { stroke-dashoffset: 0 !important; transition: none !important; }
          .fio-pulse { display: none; }
        }
      `}</style>

      <div className="mx-auto max-w-[1240px]">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-mono text-xs font-medium tracking-[0.18em] text-main-color uppercase">
            One Framework. Four Strengths.
          </span>

          <h2
            id="four-in-one-title"
            className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl"
          >
            Four philosophies.
            <span className="block text-main-color">
              One unified framework.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">
            LykosJS brings together the strengths of four influential backend
            ecosystems into one cohesive development experience.
          </p>
        </div>

        {/* Framework visualization */}
        <div
          ref={stageRef}
          className={`relative mx-auto mt-12 h-[470px] max-w-[900px] sm:mt-16 sm:h-[560px] ${
            visible ? "fio-in" : ""
          }`}
        >
          {/* Concentric rings */}
          <div
            aria-hidden="true"
            className="fio-ring pointer-events-none absolute top-1/2 left-1/2 size-[290px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07] sm:size-[360px]"
          />
          <div
            aria-hidden="true"
            className="fio-ring pointer-events-none absolute top-1/2 left-1/2 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.04] sm:size-[500px]"
          />

          <ConnectionLines />

          {frameworks.map((framework) => (
            <FrameworkCard key={framework.name} framework={framework} />
          ))}

          {/* Center logo */}
          <div className="fio-center absolute top-1/2 left-1/2 z-20 flex size-[175px] flex-col items-center justify-center rounded-2xl border border-main-color/40 bg-[#07152a] sm:size-[220px]">
            <img
              src={logoSrc}
              alt="LykosJS logo"
              className="mb-3 size-16 object-contain sm:size-20"
            />

            <span className="text-xl font-bold tracking-tight sm:text-2xl">
              Lykos<span className="text-main-color">JS</span>
            </span>

            <span className="mt-2 rounded border border-main-color/25 px-2.5 py-1 font-mono text-[9px] font-medium tracking-[0.12em] text-main-color uppercase sm:text-[10px]">
              Four in one
            </span>
          </div>
        </div>

        {/* Explanation */}
        <div className="mx-auto mt-10 max-w-3xl text-center sm:mt-14">
          <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
            The best of four worlds. Built as one.
          </h3>

          <p className="mt-4 text-sm leading-7 text-white/55 sm:text-base">
            From Laravel-inspired productivity and NestJS-style architecture to
            Express-like flexibility and Elysia-inspired performance, LykosJS
            brings these ideas together without forcing you to work across four
            different frameworks.
          </p>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {principles.map((item) => (
              <li
                key={item}
                className="rounded-md border border-white/10 px-4 py-2 font-mono text-xs text-white/65"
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
