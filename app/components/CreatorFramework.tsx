"use client";

import { useEffect, useRef } from "react";
import type { ReactNode, RefObject } from "react";
import Image from "next/image";
import { Inter, Manrope } from "next/font/google";
import { FiArrowRight, FiGithub } from "react-icons/fi";
import { Reveal } from "./welcome/Reveal";
import Label from "./Label";


const inter = Inter({ subsets: ["latin"], display: "swap" });
const manrope = Manrope({ subsets: ["latin"], display: "swap" });

const BACKDROP = "/images/image-10.png";

const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E")`;

const AGE = 18;

const facts = [
  { label: "Age", value: `${AGE} years old` },
  { label: "Focus", value: "Backend Engineering" },
  { label: "Framework", value: "LykosJS Creator" },
];

const specialties = [
  "Backend Engineering",
  "TypeScript",
  "Bun",
  "Framework Design",
];

const HEADLINE = "Meet the mind behind LykosJS.";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-main-color";

const gradientText =
  "bg-gradient-to-b from-white via-[#9fd0ff] to-[#3d8dff] bg-clip-text text-transparent";

const cinematicCss = `
  @keyframes lykos-cr-fog-a {
    0%, 100% { transform: translate3d(-4%, 0, 0) scale(1.05); opacity: .55; }
    50%      { transform: translate3d(6%, -3%, 0) scale(1.2); opacity: .85; }
  }
  @keyframes lykos-cr-fog-b {
    0%, 100% { transform: translate3d(5%, 3%, 0) scale(1.15); opacity: .4; }
    50%      { transform: translate3d(-6%, -2%, 0) scale(1); opacity: .7; }
  }
  @keyframes lykos-cr-flicker {
    0%, 100% { opacity: 0; }
    42% { opacity: 0; }
    44% { opacity: .22; }
    46% { opacity: 0; }
    47% { opacity: .12; }
    49% { opacity: 0; }
    83% { opacity: 0; }
    84% { opacity: .18; }
    86% { opacity: 0; }
  }
  @keyframes lykos-cr-breathe {
    0%, 100% { opacity: .85; }
    50%      { opacity: 1; }
  }
  .lykos-cr-fog-a { animation: lykos-cr-fog-a 18s ease-in-out infinite; }
  .lykos-cr-fog-b { animation: lykos-cr-fog-b 23s ease-in-out infinite; }
  .lykos-cr-flicker { animation: lykos-cr-flicker 9s linear infinite; }
  .lykos-cr-breathe { animation: lykos-cr-breathe 7s ease-in-out infinite; }

  @media (prefers-reduced-motion: reduce) {
    .lykos-cr-fog-a, .lykos-cr-fog-b, .lykos-cr-breathe { animation: none; }
    .lykos-cr-flicker { display: none; }
    .lykos-cr-words, .lykos-cr-stage, .lykos-cr-portrait { --p: 1 !important; }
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


function Backdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            transform:
              "scale(calc(1.04 + var(--p, 0) * .1)) translate3d(calc(var(--p, 0) * -2%), 0, 0)",
          }}
        >
          <Image
            src={BACKDROP}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[75%_50%] contrast-[1.18] saturate-[.75]"
          />
        </div>

        <div className="absolute inset-0 bg-[#02060f]/45 mix-blend-multiply" />
        <div className="absolute inset-0 bg-linear-to-l from-black via-black/85 to-transparent mask-[linear-gradient(270deg,#000_0%,#000_38%,transparent_82%)]" />

        <div className="absolute inset-0 bg-linear-to-r from-transparent via-transparent to-black/20" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_48%,transparent_15%,rgba(0,0,0,.2)_55%,rgba(0,0,0,.9)_100%)]" />

        <div className="lykos-cr-fog-a absolute top-[8%] right-[-10%] h-[70%] w-[65%] rounded-full bg-[radial-gradient(ellipse,rgba(120,150,200,.22),transparent_68%)] blur-[80px]" />
        <div className="lykos-cr-fog-b absolute bottom-[-8%] right-[10%] h-[55%] w-[60%] rounded-full bg-[radial-gradient(ellipse,rgba(90,120,170,.2),transparent_68%)] blur-[90px]" />

        <div className="lykos-cr-flicker absolute inset-y-0 right-0 w-[60%] bg-[radial-gradient(ellipse_at_70%_40%,rgba(190,215,255,.5),transparent_65%)] mix-blend-screen" />

        <div className="lykos-cr-breathe absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,transparent_50%,rgba(0,0,0,.55)_100%)]" />

        <div
          className="absolute inset-0 opacity-[.2] mix-blend-overlay"
          style={{ backgroundImage: GRAIN }}
        />
      </div>

      <div className="absolute inset-x-0 top-0 h-[40svh] bg-linear-to-b from-black to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-[40svh] bg-linear-to-t from-black to-transparent" />
    </div>
  );
}


function Intro() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollVar(ref, "sticky");

  const words = HEADLINE.split(" ");
  const speed = (words.length * 1.1).toFixed(2);

  return (
    <div ref={ref} className="lykos-cr-words relative h-[280vh]">
      <div className="sticky top-0 flex h-svh items-center">
        <div className="mx-auto w-full max-w-310 px-6 sm:px-12">
          <Label>The Creator</Label>

          <h2
            id="creator-heading"
            className={`${manrope.className} mt-10 max-w-[14ch] text-balance text-[clamp(44px,7.6vw,124px)] leading-[1.03] font-medium tracking-[-0.055em]`}
          >
            {words.map((word, i) => {
              const w = `clamp(0, calc(var(--p) * ${speed} - ${i}), 1)`;

              return (
                <span
                  key={`${word}-${i}`}
                  className={`mr-[.22em] inline-block pb-3 will-change-[opacity,transform,filter] ${gradientText}`}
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
          </h2>

          <p
            className="mt-8 max-w-xl text-sm leading-7 text-white/65 sm:text-base"
            style={{
              opacity: "clamp(0, calc((var(--p) - .6) * 4), 1)",
              transform:
                "translateY(calc((1 - clamp(0, (var(--p) - .6) * 4, 1)) * 40px))",
            }}
          >
            Building backend systems, developer tools, and frameworks focused on
            architecture, performance, and developer experience.
          </p>
        </div>
      </div>
    </div>
  );
}


export default function CreatorFramework() {
  const stageRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useScrollVar(stageRef, "sticky");
  useScrollVar(portraitRef);

  return (
    <section
      ref={stageRef}
      aria-labelledby="creator-heading"
      className={`${inter.className} lykos-cr-stage relative isolate overflow-x-clip bg-black text-white antialiased selection:bg-[#1677ff]/40`}
    >
      <style>{cinematicCss}</style>


      <Intro />

      <div className="relative isolate mx-auto max-w-310 px-6 pt-10 pb-24 sm:px-12 sm:pb-36">
        <Backdrop />
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div className="min-w-0">
            <Reveal>
              <div className="flex items-center gap-3">
                <Image
                  src="/favicon.ico"
                  alt=""
                  width={32}
                  height={32}
                  unoptimized
                  aria-hidden="true"
                  className="size-8 object-contain drop-shadow-[0_0_12px_#1677ff]"
                />
                <span className="text-sm font-semibold text-main-color">
                  LykosJS Creator
                </span>
              </div>

              <h3
                className={`${manrope.className} mt-6 text-[clamp(52px,8vw,112px)] leading-[1.02] font-medium tracking-[-0.06em]`}
              >
                <span
                  className={`inline-block pb-3 drop-shadow-[0_0_40px_rgba(22,119,255,.4)] ${gradientText}`}
                >
                  Zen Allaham
                </span>
              </h3>

              <p
                className={`${manrope.className} mt-5 text-base font-semibold text-white sm:text-xl`}
              >
                Backend Engineer · Creator of LykosJS
              </p>
            </Reveal>

            <Reveal>
              <p className="mt-7 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
                I build backend systems and developer tools, with a focus on
                architecture, performance, and developer experience. LykosJS is
                my vision of bringing these ideas together into one flexible and
                productive backend framework, powered by Bun and TypeScript.
              </p>
            </Reveal>

            <Reveal>
              <ul className="m-0 mt-10 flex list-none flex-wrap gap-x-8 gap-y-3 p-0">
                {specialties.map((item) => (
                  <li
                    key={item}
                    className="text-sm font-semibold text-white/45 transition-[color,text-shadow] duration-500 hover:text-white hover:[text-shadow:0_0_24px_#1677ff]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal>
              <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5">
                <a
                  href="https://github.com/ZenZN99"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-8 text-sm font-semibold text-black! transition-shadow duration-500 hover:shadow-[0_0_56px_rgba(80,160,255,.85)] ${focusRing}`}
                >
                  <FiGithub size={17} />
                  GitHub Profile
                  <FiArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>

                <a
                  href="https://zenallaham.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group inline-flex h-12 items-center gap-2 text-sm font-semibold text-white/80 transition-colors duration-300 hover:text-white ${focusRing}`}
                >
                  My Website
                  <FiArrowRight
                    size={16}
                    className="text-[#7cc0ff] transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>
              </div>
            </Reveal>
          </div>

          <div
            ref={portraitRef}
            className="lykos-cr-portrait order-first lg:order-last"
          >
            <div
              className="relative mx-auto aspect-4/5 w-full max-w-120 lg:mr-0 lg:ml-auto"
              style={{
                transform: "translateY(calc((1 - var(--p, 1)) * 60px))",
                opacity: "clamp(0, calc(var(--p, 1) * 3), 1)",
                WebkitMaskImage:
                  "radial-gradient(ellipse at 50% 42%, #000 52%, transparent 78%)",
                maskImage:
                  "radial-gradient(ellipse at 50% 42%, #000 52%, transparent 78%)",
              }}
            >
              <img
                src="/images/zen3.jpeg"
                alt="Zen Allaham, creator of LykosJS"
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-black via-black/25 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-8 sm:p-10">
                <div>
                  <p className="text-sm font-medium text-main-color">
                    Framework Builder
                  </p>
                  <p
                    className={`${manrope.className} mt-1.5 text-lg font-semibold tracking-tight`}
                  >
                    Building for real engineering.
                  </p>
                </div>

                <Image
                  src="/favicon.ico"
                  alt="LykosJS"
                  width={44}
                  height={44}
                  unoptimized
                  className="size-11 shrink-0 object-contain drop-shadow-[0_0_16px_#1677ff]"
                />
              </div>
            </div>
          </div>
        </div>

        <dl className="m-0 mt-24 grid gap-12 sm:mt-32 sm:grid-cols-3 sm:gap-8">
          {facts.map((fact, index) => (
            <Reveal key={fact.label} delay={index * 150}>
              <div className="flex flex-col-reverse">
                <dd
                  className={`${manrope.className} m-0 mt-3 text-2xl font-medium tracking-[-0.04em] sm:text-3xl`}
                >
                  {fact.value}
                </dd>
                <dt className="text-sm text-white/45">{fact.label}</dt>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
