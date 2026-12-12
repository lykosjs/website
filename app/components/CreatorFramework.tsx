"use client";

import Image from "next/image";
import { Sora } from "next/font/google";
import { FiArrowRight, FiGithub } from "react-icons/fi";
import { Reveal } from "./welcome/Reveal";

const sora = Sora({ subsets: ["latin"], display: "swap" });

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

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-main-color";

export default function CreatorFramework() {
  return (
    <section
      aria-labelledby="creator-heading"
      className={`${sora.className} relative isolate overflow-hidden bg-black px-6 py-28 text-white antialiased selection:bg-[#1677ff]/40 sm:py-40`}
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_15%_45%,rgba(0,82,255,.3),transparent_40%),radial-gradient(ellipse_at_100%_100%,rgba(0,50,170,.25),transparent_40%)]" />

      <div className="mx-auto max-w-[1240px]">
        {/* Section Header */}
        <Reveal>
          <div className="mx-auto max-w-4xl text-center">
            <span className="text-lg font-medium text-main-color">
              The Creator
            </span>

            <h2
              id="creator-heading"
              className="mt-6 bg-gradient-to-b from-white to-[#6f86ad] bg-clip-text pb-2 text-balance text-[clamp(40px,7vw,88px)] leading-[1.08] font-bold tracking-[-0.06em] text-transparent"
            >
              Meet the mind behind LykosJS.
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/55 sm:text-lg">
              Building backend systems, developer tools, and frameworks focused
              on architecture, performance, and developer experience.
            </p>
          </div>
        </Reveal>

        {/* Creator Content */}
        <div className="mt-24 grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Portrait: emerges from the dark */}
          <Reveal>
            <div className="group relative mx-auto aspect-[4/5] w-full max-w-[480px] overflow-hidden rounded-2xl shadow-[0_40px_140px_-20px_rgba(0,82,255,.65)] lg:mx-0">
              <img
                src="/images/zen3.jpeg"
                alt="Zen Allaham, creator of LykosJS"
                loading="lazy"
                className="h-full w-full object-cover object-center brightness-75 contrast-125 grayscale transition-[filter,transform] duration-1000 group-hover:scale-[1.03] group-hover:brightness-95 group-hover:grayscale-0 motion-reduce:transition-none"
              />

              {/* Blue rim light and shadow */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#0a55e8]/45 mix-blend-color transition-opacity duration-1000 group-hover:opacity-0"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,transparent_35%,rgba(0,0,0,.8)_100%)]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
                <div>
                  <p className="text-sm font-medium text-main-color">
                    Framework Builder
                  </p>
                  <p className="mt-1.5 text-lg font-semibold tracking-tight">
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
          </Reveal>

          {/* Creator Information */}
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

              <h3 className="mt-6 text-[clamp(52px,8vw,104px)] leading-[1.02] font-bold tracking-[-0.065em]">
                <span className="inline-block bg-gradient-to-b from-[#bfe3ff] via-[#2f8cff] to-[#08308a] bg-clip-text pb-3 text-transparent drop-shadow-[0_0_40px_rgba(22,119,255,.4)]">
                  Zen Allaham
                </span>
              </h3>

              <p className="mt-5 text-base font-semibold text-white sm:text-xl">
                Backend Engineer · Creator of LykosJS
              </p>
            </Reveal>

            <Reveal>
              <p className="mt-7 max-w-2xl text-base leading-8 text-white/55 sm:text-lg">
                I build backend systems and developer tools, with a focus on
                architecture, performance, and developer experience. LykosJS is
                my vision of bringing these ideas together into one flexible and
                productive backend framework, powered by Bun and TypeScript.
              </p>
            </Reveal>

            {/* Specialties */}
            <Reveal>
              <ul className="m-0 mt-10 flex list-none flex-wrap gap-x-8 gap-y-3 p-0">
                {specialties.map((item) => (
                  <li
                    key={item}
                    className="text-base font-semibold text-white/35 transition-[color,text-shadow] duration-500 hover:text-white hover:[text-shadow:0_0_20px_#1677ff] sm:text-lg"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Actions */}
            <Reveal>
              <div className="mt-12 flex flex-wrap items-center gap-4">
                <a
                  href="https://github.com/ZenZN99"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group inline-flex h-[52px] items-center gap-2.5 rounded-full bg-white px-8 text-sm font-semibold !text-black transition-shadow duration-500 hover:shadow-[0_0_48px_rgba(47,140,255,.85)] ${focusRing}`}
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
                  className={`group inline-flex h-[52px] items-center gap-2 rounded-full bg-white/[0.07] px-8 text-sm font-semibold text-white transition-colors duration-300 hover:bg-white/[0.14] ${focusRing}`}
                >
                  My Website
                  <FiArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Creator Facts */}
        <div className="m-0 mt-32 grid gap-12 text-center sm:grid-cols-3">
          {facts.map((fact) => (
            <Reveal key={fact.label}>
              <div className="group relative pt-8">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#4fb4ff] to-transparent opacity-50 shadow-[0_0_16px_2px_#1677ff] transition-opacity duration-500 group-hover:opacity-100"
                />
                <p className="text-sm text-white/45">{fact.label}</p>
                <p className="mt-3 text-3xl font-semibold tracking-[-0.04em]">
                  {fact.value}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}