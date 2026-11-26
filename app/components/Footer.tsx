
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import {
  FiArrowUp,
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiTerminal,
} from "react-icons/fi";
import { Reveal } from "./welcome/Reveal";

/* ===========================================================
   Footer.tsx — LykosJS
   - Background image with dark overlay
   - CTA with copyable installation command
   - Navigation links
   - Animated LykosJS wordmark
   - Back to top
   =========================================================== */

const LOGO = "/favicon.ico";
const REPO = "https://github.com/lykosjs/lykos";
const INSTALL = "bun create lykosjs my-app";

const letters = [
  ..."Lykos".split("").map((char) => ({ char, color: "text-white" })),
  ..."JS".split("").map((char) => ({ char, color: "text-main-color" })),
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
      {
        label: "License",
        href: `${REPO}/blob/main/LICENSE`,
        external: true,
      },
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
  "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-main-color";

const EASE = "ease-[cubic-bezier(.22,1,.36,1)]";

/* ---------- Wordmark scroll animation ---------- */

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
    let listening = false;

    const update = () => {
      raf = 0;

      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      const raw = (vh - top) / Math.min(vh * 0.4, 300);

      el.style.setProperty(
        "--p",
        Math.min(1, Math.max(0, raw)).toFixed(3),
      );
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const listen = () => {
      if (listening) return;

      listening = true;
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    };

    const unlisten = () => {
      if (!listening) return;

      listening = false;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          listen();
        } else {
          unlisten();
        }

        update();
      },
      { rootMargin: "10% 0px" },
    );

    observer.observe(el);
    update();

    return () => {
      observer.disconnect();
      unlisten();

      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{ "--p": 0 } as CSSProperties}
    >
      {children}
    </div>
  );
}

/* ---------- Large wordmark ---------- */

function Wordmark() {
  return (
    <p
      aria-label="LykosJS"
      className="m-0 text-center text-[clamp(56px,19vw,320px)] leading-[0.92] font-semibold tracking-[-0.05em] whitespace-nowrap select-none"
    >
      {letters.map((letter, index) => {
        const progress = `clamp(0, (var(--p) - ${(index * 0.09).toFixed(2)}) * 3, 1)`;

        return (
          <span
            key={index}
            aria-hidden="true"
            className={`inline-block will-change-transform ${letter.color}`}
            style={{
              opacity: `calc(0.08 + ${progress} * 0.92)`,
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

/* ---------- Footer navigation link ---------- */

function FooterLink({ item }: { item: FooterLinkItem }) {
  const className = `group/link relative inline-flex items-center gap-1.5 py-1.5 text-sm text-white/55 transition-colors duration-300 hover:text-main-color ${focusRing}`;

  const content = (
    <>
      <span className="relative">
        {item.label}

        <span
          aria-hidden="true"
          className={`absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-main-color transition-transform duration-500 ${EASE} group-hover/link:scale-x-100 motion-reduce:transition-none`}
        />
      </span>

      {item.external && (
        <FiArrowUpRight
          size={14}
          aria-hidden="true"
          className="opacity-40 transition duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:opacity-100"
        />
      )}
    </>
  );

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {content}
      </a>
    );
  }

  if (item.href.startsWith("/")) {
    return (
      <Link href={item.href} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <a href={item.href} className={className}>
      {content}
    </a>
  );
}

/* ---------- Installation command card ---------- */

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
      /* Clipboard unavailable */
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-main-color/15 bg-[#020817]/85 backdrop-blur-md">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-main-color/10 bg-white/[0.025] px-4 py-3">
        <span className="flex items-center gap-2.5 text-[13px] font-medium text-white/80">
          <FiTerminal
            size={15}
            aria-hidden="true"
            className="text-main-color"
          />
          Terminal
        </span>

        <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.025] p-1">
          {(Object.keys(INSTALL_COMMANDS) as PackageManager[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setManager(item);
                setCopied(false);
              }}
              aria-pressed={manager === item}
              className={`rounded-md px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                manager === item
                  ? "bg-main-color text-[#04122b]"
                  : "text-white/45 hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 px-4 py-7 sm:gap-4 sm:px-7 sm:py-9">
        <code className="min-w-0 overflow-x-auto font-mono text-[clamp(12px,1.5vw,17px)] whitespace-nowrap text-white/85">
          <span
            aria-hidden="true"
            className="mr-3 font-bold text-main-color select-none"
          >
            $
          </span>
          {command}
        </code>

        <button
          type="button"
          onClick={copy}
          aria-label={copied ? "Copied" : "Copy install command"}
          className={`inline-flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-lg border px-3.5 text-xs font-semibold transition-colors duration-200 ${
            copied
              ? "border-main-color bg-main-color text-[#04122b]"
              : "border-main-color/20 text-white/70 hover:border-main-color hover:bg-main-color hover:text-[#04122b]"
          } ${focusRing}`}
        >
          {copied ? <FiCheck size={14} /> : <FiCopy size={13} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}

/* ---------- Footer ---------- */

export default function Footer() {
  const toTop = () => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <footer
      aria-labelledby="footer-title"
      className="relative isolate w-full overflow-hidden border-t border-main-color/15 bg-[#020817] font-sans text-white antialiased [&_a]:no-underline"
    >
      {/* Background image */}
      <div className="pointer-events-none absolute inset-0 -z-20">
        <Image
          src="/images/image-6.png"
          alt=""
          fill
          priority={false}
          unoptimized
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
      </div>

      {/* Dark overlay */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[#020817]/75"
        aria-hidden="true"
      />

      {/* Gradient overlay */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#020817]/40 via-[#020817]/65 to-[#020817]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1240px] px-6 pt-24 sm:pt-28 lg:pt-32">
        {/* ---------------- CTA ---------------- */}
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
          <div className="min-w-0">
            <Reveal>
              <h2
                id="footer-title"
                className="text-[clamp(40px,6.4vw,100px)] leading-[0.98] font-semibold tracking-[-0.05em]"
              >
                Ship faster
                <span className="block text-main-color">
                  with LykosJS.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={100}>
              <p className="mt-8 max-w-[520px] text-[clamp(16px,1.5vw,19px)] leading-[1.65] text-white/55">
                A lightweight, modular backend framework built for speed and
                DX. Create a project in seconds and structure your first
                feature in minutes.
              </p>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  href="/docs"
                  className={`group inline-flex h-12 items-center gap-2.5 rounded-lg bg-main-color px-7 text-sm font-semibold text-[#04122b] transition-colors duration-300 hover:bg-sky-200 ${focusRing}`}
                >
                  Read the docs

                  <FiArrowUpRight
                    size={17}
                    strokeWidth={2.6}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>

                <a
                  href="#benchmarks"
                  className={`inline-flex h-12 items-center rounded-lg border border-main-color/20 px-7 text-sm font-semibold text-white/80 transition-colors duration-300 hover:border-main-color hover:text-main-color ${focusRing}`}
                >
                  View benchmarks
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={120} className="min-w-0">
            <InstallCard />

            <p className="mt-4 text-[13px] text-white/40">
              Works with Bun and TypeScript out of the box.
            </p>
          </Reveal>
        </div>

        {/* ---------------- Navigation Links ---------------- */}
        <div className="mt-28 grid gap-12 border-t border-main-color/15 pt-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3.5">
              <Image
                src={LOGO}
                alt="LykosJS"
                width={80}
                height={80}
                unoptimized
                className="size-10 object-contain"
              />

              <span className="text-xl font-semibold tracking-[-0.03em]">
                Lykos
                <span className="text-main-color">JS</span>
              </span>
            </div>

            <p className="mt-5 max-w-[300px] text-sm leading-[1.7] text-white/45">
              Modular architecture, honest benchmarks and a simple API for
              real-world backends.
            </p>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h3 className="text-xs font-semibold tracking-[0.16em] text-white/40 uppercase">
                {column.title}
              </h3>

              <ul className="m-0 mt-5 grid list-none gap-1 p-0">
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

      {/* ---------------- Large Wordmark ---------------- */}
      <EnterStage className="mx-auto mt-24 max-w-[1500px] overflow-hidden px-6">
        <Wordmark />
      </EnterStage>

      {/* ---------------- Bottom Bar ---------------- */}
      <div className="relative mx-auto max-w-[1240px] px-6 pb-8">
        <div className="flex flex-col gap-5 border-t border-main-color/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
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
              className={`group grid size-11 cursor-pointer place-items-center rounded-lg border border-main-color/20 text-main-color transition-colors duration-300 hover:border-main-color hover:bg-main-color hover:text-[#04122b] ${focusRing}`}
            >
              <FiArrowUp
                size={18}
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
