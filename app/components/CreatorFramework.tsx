"use client";

import Image from "next/image";
import { FiArrowRight, FiGithub } from "react-icons/fi";
import { Reveal } from "./welcome/Reveal";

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
  "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-main-color";

export default function CreatorFramework() {
  return (
    <section
      aria-labelledby="creator-heading"
      className="relative overflow-hidden border-y border-main-color/15 bg-[#030b1b] px-6 py-24 text-white sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1240px]">
        {/* Section Header */}
        <Reveal>
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-[0.2em] text-main-color uppercase">
              The Creator
            </span>

            <h2
              id="creator-heading"
              className="mt-5 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl"
            >
              Meet the mind behind LykosJS.
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-white/55">
              Building backend systems, developer tools, and frameworks focused
              on architecture, performance, and developer experience.
            </p>
          </div>
        </Reveal>

        {/* Creator Content */}
        <div className="mt-16 grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Portrait */}
          <Reveal>
            <div className="group relative mx-auto w-full max-w-[460px] lg:mx-0">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-main-color/15 bg-white/[0.025]">
                <img
                  src="/images/zen3.jpeg"
                  alt="Zen Allaham, creator of LykosJS"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                />

                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#020817]/90 via-transparent to-transparent"
                  aria-hidden="true"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.18em] text-main-color uppercase">
                      Framework Builder
                    </p>

                    <p className="mt-2 text-lg font-semibold tracking-tight text-white">
                      Building for real engineering.
                    </p>
                  </div>

                  <div className="grid size-11 shrink-0 place-items-center rounded-lg border border-main-color/20 bg-[#020817]/70 p-2.5 backdrop-blur-md">
                    <Image
                      src="/favicon.ico"
                      alt="LykosJS"
                      width={28}
                      height={28}
                      className="size-full object-contain"
                    />
                  </div>
                </div>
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
                  width={30}
                  height={30}
                  aria-hidden="true"
                  className="size-8 object-contain"
                />

                <span className="text-sm font-semibold tracking-wide text-main-color">
                  LykosJS Creator
                </span>
              </div>

              <h3 className="mt-6 text-4xl leading-tight font-semibold tracking-[-0.05em] sm:text-5xl lg:text-6xl">
                Zen Allaham
              </h3>

              <p className="mt-4 text-base font-semibold text-main-color sm:text-lg">
                Backend Engineer · Creator of LykosJS
              </p>
            </Reveal>

            <Reveal>
              <p
                className="mt-7 max-w-2xl text-base leading-8 text-white/60 sm:text-lg"
                style={{ transitionDelay: "100ms" }}
              >
                I build backend systems and developer tools, with a focus on
                architecture, performance, and developer experience. LykosJS is
                my vision of bringing these ideas together into one flexible and
                productive backend framework, powered by Bun and TypeScript.
              </p>
            </Reveal>

            {/* Specialties */}
            <Reveal>
              <div
                className="mt-8 flex flex-wrap gap-2"
                style={{ transitionDelay: "150ms" }}
              >
                {specialties.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-main-color/15 bg-white/[0.025] px-3.5 py-2 text-xs font-medium text-white/65 transition-colors duration-300 hover:border-main-color/40 hover:text-main-color"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>

            {/* Actions */}
            <Reveal>
              <div
                className="mt-10 flex flex-wrap items-center gap-4"
                style={{ transitionDelay: "200ms" }}
              >
                <a
                  href="https://github.com/ZenZN99"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group inline-flex h-12 items-center gap-2.5 rounded-lg bg-main-color px-7 text-sm font-semibold text-[#04122b] transition-colors duration-300 hover:bg-sky-200 ${focusRing}`}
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
                  className={`group inline-flex h-12 items-center gap-2 rounded-lg border border-main-color/20 px-7 text-sm font-semibold text-white/80 transition-colors duration-300 hover:border-sky-300 hover:text-sky-300 ${focusRing}`}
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
        <div className="mt-16 grid gap-5 sm:mt-20 sm:grid-cols-3">
          {facts.map((fact, index) => (
            <Reveal key={fact.label}>
              <article
                className="group h-full rounded-xl border border-main-color/15 bg-white/[0.02] p-6 transition-colors duration-300 hover:border-sky-300/50 hover:bg-white/[0.035] sm:p-7"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <p className="text-xs font-semibold tracking-[0.16em] text-white/40 uppercase">
                  {fact.label}
                </p>

                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.035em] text-white sm:text-3xl">
                  {fact.value}
                </h3>

                <div className="mt-6 h-px w-10 bg-main-color/50 transition-all duration-500 group-hover:w-full group-hover:bg-sky-300" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
