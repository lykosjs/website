"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Sora } from "next/font/google";
import type { IconType } from "react-icons";
import { FiArrowRight, FiCheck, FiCopy, FiGithub } from "react-icons/fi";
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
const REPO = "https://github.com/lykosjs/lykos";
const DOCS = "/docs/installation";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-main-color";

type MiniFeature = {
  title: string;
  text: string;
  icon: IconType;
};

type Feature = {
  title: string;
  text: string;
  icon: IconType;
};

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
      { threshold: 0.12 },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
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
      className={`group inline-flex h-12 items-center gap-3 rounded-lg border border-main-color/25 bg-[#07152b]/80 px-4 text-sm text-white transition-colors duration-300 hover:border-sky-300 hover:bg-[#0b1c34] ${focusRing}`}
    >
      <span className="font-mono text-main-color">$</span>

      <code className="font-mono whitespace-nowrap">{command}</code>

      <span className="ml-2 text-main-color transition-colors duration-300 group-hover:text-sky-300">
        {copied ? <FiCheck size={16} /> : <FiCopy size={16} />}
      </span>
    </button>
  );
}

const miniFeatures: MiniFeature[] = [
  {
    title: "Bun",
    text: "Fast runtime",
    icon: SiBun,
  },
  {
    title: "TypeScript",
    text: "Type safe",
    icon: SiTypescript,
  },
  {
    title: "CLI",
    text: "Code generators",
    icon: BsTerminalFill,
  },
  {
    title: "Architecture",
    text: "Modular & scalable",
    icon: MdAccountTree,
  },
];

const features: Feature[] = [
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

export default function Welcome() {
  return (
    <main
      className={`${sora.className} min-h-screen overflow-x-clip bg-[#020817] text-white antialiased selection:bg-main-color/30`}
    >
      <Navbar />

      {/* HERO */}
      <section className="relative isolate flex min-h-[680px] items-center justify-center overflow-hidden px-6 py-28 sm:min-h-[760px]">
        {/* Background Image - Preserved */}
        <div className="pointer-events-none absolute inset-0 -z-20">
          <Image
            src="/images/image-1.png"
            alt=""
            fill
            priority
            unoptimized
            className="object-cover opacity-30"
          />
        </div>

        <div className="pointer-events-none absolute inset-0 -z-10 bg-[#020817]/65" />

        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#020817]/30 via-transparent to-[#020817]" />

        <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
          <Reveal>
            <Image
              src={LOGO}
              alt="LykosJS logo"
              width={112}
              height={112}
              priority
              unoptimized
              className="mx-auto size-24 object-contain sm:size-28"
            />

            <span className="mt-5 block text-xl font-semibold tracking-tight text-main-color">
              LykosJS
            </span>
          </Reveal>

          <Reveal>
            <h1 className="mt-9 text-balance text-[clamp(42px,7vw,88px)] leading-[1.08] font-semibold tracking-[-0.055em]">
              Built for Speed.
              <span className="mt-2 block text-main-color">
                Designed for Scale.
              </span>
            </h1>
          </Reveal>

          <Reveal>
            <p className="mt-7 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
              A lightweight, modular backend framework built for speed and
              Developer Experience. Powered by Bun and TypeScript.
            </p>
          </Reveal>

          <Reveal>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href={DOCS}
                className={`group inline-flex h-12 items-center gap-2 rounded-lg bg-main-color px-7 text-sm font-semibold text-[#04122b] transition-colors duration-300 hover:bg-sky-200 ${focusRing}`}
              >
                Get Started
                <FiArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <CopyCommand command="bun create lykosjs my-app" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="border-y border-main-color/15 bg-[#030b1b]">
        <div className="mx-auto grid max-w-[1240px] gap-12 px-6 py-24 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:py-32">
          <Reveal>
            <span className="text-xs font-semibold tracking-[0.2em] text-main-color uppercase">
              Introducing LykosJS
            </span>

            <h2 className="mt-6 max-w-3xl text-3xl leading-tight font-semibold tracking-[-0.04em] sm:text-5xl">
              Build backend applications with clarity and confidence.
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/55">
              A lightweight, modular backend framework built for speed and
              Developer Experience. Powered by Bun and TypeScript.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 gap-3">
            {miniFeatures.map((item, index) => (
              <Reveal key={item.title}>
                <div className="h-full rounded-xl border border-main-color/15 bg-white/[0.025] p-5 transition-colors duration-300 hover:border-sky-300/50">
                  <item.icon size={23} className="text-main-color" />

                  <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>

                  <p className="mt-1 text-sm text-white/45">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="bg-[#020817] px-6 py-24 sm:py-32">
        <div className="mx-auto max-w-[1240px]">
          <Reveal>
            <div className="max-w-2xl">
              <span className="text-xs font-semibold tracking-[0.2em] text-main-color uppercase">
                Features
              </span>

              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
                Everything you need to build better backends.
              </h2>

              <p className="mt-5 text-base leading-8 text-white/55">
                Practical tools and a clean architecture designed to make
                backend development more straightforward.
              </p>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Reveal key={feature.title}>
                <article className="group h-full rounded-xl border border-main-color/15 bg-white/[0.02] p-7 transition-colors duration-300 hover:border-sky-300/50 hover:bg-white/[0.035]">
                  <div className="flex size-12 items-center justify-center rounded-lg border border-main-color/20 bg-main-color/10 text-main-color transition-colors duration-300 group-hover:border-sky-300 group-hover:bg-sky-300 group-hover:text-[#04122b]">
                    <feature.icon size={23} />
                  </div>

                  <h3 className="mt-7 text-xl font-semibold tracking-tight">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-white/55">
                    {feature.text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
