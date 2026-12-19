"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { Manrope } from "next/font/google";
import {
  FiArrowUp,
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiTerminal,
} from "react-icons/fi";
import { Reveal } from "./welcome/Reveal";
import Label from "./Label";

const manrope = Manrope({ subsets: ["latin"], display: "swap" });

const LOGO = "/favicon.ico";
const REPO = "https://github.com/lykosjs/lykos";

const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E")`;

const letters = [
  ..."Lykos".split("").map((char) => ({ char, js: false })),
  ..."JS".split("").map((char) => ({ char, js: true })),
];

type FooterLinkItem = {
  label: string;
  href: string;
  external?: boolean;
};

const columns: { title: string; links: FooterLinkItem[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Documentation", href: "/docs" },
      { label: "Installation", href: "/docs/installation" },
      { label: "Benchmarks", href: "/benchmarks" },
    ],
  },
  {
    title: "Open source",
    links: [
      { label: "GitHub", href: REPO, external: true },
      {
        label: "Contributing",
        href: `${REPO}/blob/main/CONTRIBUTING.md`,
        external: true,
      },
      { label: "License", href: `${REPO}/blob/main/LICENSE`, external: true },
      {
        label: "Orvexa marketplace",
        href: "https://github.com/ZenZN99/Orvexa-Digital-Services-Marketplace",
        external: true,
      },
    ],
  },
  {
    title: "Built with",
    links: [
      { label: "Bun", href: "https://bun.sh", external: true },
      {
        label: "TypeScript",
        href: "https://www.typescriptlang.org",
        external: true,
      },
    ],
  },
];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-main-color";

const gradientText =
  "bg-gradient-to-b from-white via-[#9fd0ff] to-[#3d8dff] bg-clip-text text-transparent";


function EnterStage({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const raw =
        (vh - el.getBoundingClientRect().top) / Math.min(vh * 0.55, 420);
      const p = reduce ? 1 : Math.min(1, Math.max(0, raw));
      el.style.setProperty("--p", p.toFixed(3));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className={className} style={{ "--p": 0 } as CSSProperties}>
      {children}
    </div>
  );
}

function Wordmark() {
  return (
    <p
      aria-label="LykosJS"
      className="m-0 text-center text-[clamp(56px,19vw,300px)] leading-none font-semibold tracking-[-0.07em] whitespace-nowrap select-none"
    >
      {letters.map((letter, index) => {
        const progress = `clamp(0, (var(--p) - ${(index * 0.09).toFixed(2)}) * 3, 1)`;

        return (
          <span
            key={index}
            aria-hidden="true"
            className={`inline-block bg-linear-to-b bg-clip-text pr-[0.04em] pb-[0.1em] text-transparent ${
              letter.js
                ? "from-[#bfe3ff] via-[#2f8cff] to-[#04123d]"
                : "from-white via-[#8a9bb8] to-[#0a1024]"
            }`}
            style={{
              opacity: `calc(0.06 + ${progress} * 0.94)`,
              transform: `translateY(calc((1 - ${progress}) * 40%))`,
            }}
          >
            {letter.char}
          </span>
        );
      })}
    </p>
  );
}

function FooterLink({ item }: { item: FooterLinkItem }) {
  const className = `inline-flex items-center gap-1.5 py-1.5 text-sm text-white/55 transition-[color,text-shadow] duration-500 hover:text-white hover:[text-shadow:0_0_16px_#1677ff] ${focusRing}`;

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {item.label}
        <FiArrowUpRight size={14} aria-hidden="true" className="opacity-40" />
      </a>
    );
  }

  return (
    <Link href={item.href} className={className}>
      {item.label}
    </Link>
  );
}

const INSTALL_COMMANDS = {
  Bun: "bun create lykosjs my-app",
  npm: "npm create lykosjs@latest my-app",
  pnpm: "pnpm create lykosjs my-app",
  Yarn: "yarn create lykosjs my-app",
  npx: "npx create-lykosjs my-app",
} as const;

type PackageManager = keyof typeof INSTALL_COMMANDS;

function InstallCard() {
  const [manager, setManager] = useState<PackageManager>("Bun");
  const [copied, setCopied] = useState(false);

  const command = INSTALL_COMMANDS[manager];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
    }
  };

  return (
    <div className="relative isolate">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[48px] bg-[#1659ff]/20 blur-3xl"
      />

      <div className="relative overflow-hidden rounded-[28px] bg-[#010206] shadow-[0_40px_120px_-20px_rgba(0,82,255,.55)] ring-1 ring-white/15">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[.2] mix-blend-overlay"
          style={{ backgroundImage: GRAIN }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-white/30 to-transparent"
        />

        <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
          <span className="flex items-center gap-2.5 text-sm font-medium text-white/80">
            <FiTerminal
              size={15}
              aria-hidden="true"
              className="text-main-color"
            />
            Terminal
          </span>

          <div className="flex items-center gap-1 rounded-full bg-white/[0.07] p-1 ring-1 ring-white/10">
            {(Object.keys(INSTALL_COMMANDS) as PackageManager[]).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setManager(item);
                  setCopied(false);
                }}
                aria-pressed={manager === item}
                className={`cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-semibold transition-[background-color,color,box-shadow] duration-300 ${focusRing} ${
                  manager === item
                    ? "bg-white text-black shadow-[0_0_24px_rgba(80,160,255,.7)]"
                    : "text-white/55 hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="relative flex items-center justify-between gap-3 px-5 py-10">
          <code className="min-w-0 overflow-x-auto font-mono text-[clamp(12px,1.5vw,17px)] whitespace-nowrap">
            <span
              aria-hidden="true"
              className="mr-3 font-bold text-[#7cc0ff] select-none"
            >
              $
            </span>
            {command}
          </code>

          <button
            type="button"
            onClick={copy}
            aria-label={copied ? "Copied" : "Copy install command"}
            className={`inline-flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 text-xs font-semibold ring-1 transition-colors duration-300 ${
              copied
                ? "bg-white text-black ring-white"
                : "bg-white/8 text-white/75 ring-white/15 hover:bg-white/16"
            } ${focusRing}`}
          >
            {copied ? <FiCheck size={14} /> : <FiCopy size={13} />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>
    </div>
  );
}


export default function Footer() {
  const toTop = () => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <footer
      aria-labelledby="footer-title"
      className={`${manrope.className} relative isolate w-full overflow-hidden bg-black px-3 pt-3 pb-3 text-white antialiased selection:bg-[#1677ff]/40 sm:px-5 sm:pt-5 sm:pb-5`}
    >
      <div className="relative isolate overflow-hidden rounded-[40px] bg-[#010206] shadow-[0_-40px_160px_-60px_rgba(0,82,255,.5)] ring-1 ring-white/10 sm:rounded-[56px]">
        <div className="pointer-events-none absolute inset-0 -z-30">
          <Image
            src="/images/image-6.png"
            alt=""
            fill
            unoptimized
            sizes="100vw"
            className="object-cover object-center opacity-30 brightness-75 contrast-125"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 bg-linear-to-b from-[#010206] via-[#010206]/60 to-[#010206]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_100%,rgba(0,82,255,.22),transparent_45%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[.22] mix-blend-overlay"
          style={{ backgroundImage: GRAIN }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-linear-to-r from-transparent via-white/30 to-transparent"
        />

        <div className="mx-auto max-w-310 px-6 pt-24 sm:px-10 sm:pt-32">
          <div className="grid gap-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
            <div className="min-w-0">
              <Reveal>
                <h2
                  id="footer-title"
                  className="text-balance text-[clamp(44px,7vw,108px)] leading-[1.03] font-medium tracking-[-0.055em]"
                >
                  <span className="block text-white">Ship faster</span>{" "}
                  <span
                    className={`block pb-3 drop-shadow-[0_0_40px_rgba(22,119,255,.4)] ${gradientText}`}
                  >
                    with LykosJS.
                  </span>
                </h2>
              </Reveal>

              <Reveal delay={100}>
                <p className="mt-8 max-w-130 text-sm leading-7 text-white/65 sm:text-base">
                  A lightweight, modular backend framework built for speed and
                  DX. Create a project in seconds and structure your first
                  feature in minutes.
                </p>
              </Reveal>

              <Reveal delay={180}>
                <div className="mt-10 flex flex-wrap items-center gap-3">
                  <Link
                    href="/docs"
                    className={`group inline-flex h-12 items-center gap-2 rounded-full bg-white px-8 text-sm font-semibold text-black! transition-shadow duration-500 hover:shadow-[0_0_56px_rgba(80,160,255,.85)] ${focusRing}`}
                  >
                    Read the docs
                    <FiArrowUpRight
                      size={17}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>

                  <Link
                    href="/benchmarks"
                    className={`inline-flex h-12 items-center rounded-full bg-white/8 px-8 text-sm font-semibold ring-1 ring-white/15 backdrop-blur-xl transition-colors duration-300 hover:bg-white/16 ${focusRing}`}
                  >
                    View benchmarks
                  </Link>
                </div>
              </Reveal>
            </div>

            <Reveal delay={120} className="min-w-0">
              <InstallCard />
              <p className="mt-6 text-center text-[13px] text-white/40">
                Works with Bun and TypeScript out of the box.
              </p>
            </Reveal>
          </div>

          <div className="mt-28 grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-3.5">
                <Image
                  src={LOGO}
                  alt="LykosJS"
                  width={80}
                  height={80}
                  unoptimized
                  className="size-10 object-contain drop-shadow-[0_0_14px_#1677ff]"
                />
                <span className="text-xl font-semibold tracking-[-0.04em]">
                  Lykos<span className="text-main-color">JS</span>
                </span>
              </div>

              <p className="mt-5 max-w-75 text-sm leading-7 text-white/45">
                Modular architecture, honest benchmarks and a simple API for
                real-world backends.
              </p>
            </div>

            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h3 className="m-0">
                  <Label>{column.title}</Label>
                </h3>
                <ul className="m-0 mt-4 grid list-none gap-1 p-0">
                  {column.links.map((item) => (
                    <li key={item.label}>
                      <FooterLink item={item} />
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <EnterStage className="mx-auto mt-24 max-w-375 overflow-hidden px-6 pt-6">
          <Wordmark />
        </EnterStage>

        <div className="mx-auto max-w-310 px-6 pb-8 sm:px-10">
          <div
            aria-hidden="true"
            className="h-px bg-linear-to-r from-transparent via-white/25 to-transparent"
          />

          <div className="flex flex-col gap-5 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="m-0 text-[13px] text-white/40">
              © 2026 Zen Allaham, LykosJS. MIT License.
            </p>

            <div className="flex items-center gap-6">
              <span className="hidden text-[13px] text-white/30 sm:inline">
                Built with Bun &amp; TypeScript
              </span>

              <button
                type="button"
                onClick={toTop}
                aria-label="Back to top"
                className={`group grid size-11 cursor-pointer place-items-center rounded-full bg-white/8 ring-1 ring-white/15 transition-[background-color,color,box-shadow] duration-300 hover:bg-white hover:text-black hover:shadow-[0_0_40px_rgba(80,160,255,.7)] ${focusRing}`}
              >
                <FiArrowUp
                  size={18}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
