
"use client";

import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import { FiArrowRight, FiBookOpen } from "react-icons/fi";
import { Reveal } from "./welcome/Reveal";

const REPO_URL = "https://github.com/lykosjs/lykos";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-main-color";

export default function CommunityCTA() {
  return (
    <section
      aria-labelledby="community-title"
      className="relative isolate overflow-hidden border-y border-main-color/15 bg-[#020817] px-6 py-24 text-white antialiased sm:py-28 lg:py-32"
    >
      {/* Background glow */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 0%, color-mix(in srgb, var(--color-main-color) 9%, transparent), transparent 75%)",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1240px]">
        <div className="relative overflow-hidden rounded-xl border border-main-color/15 bg-white/[0.02] px-6 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-24">
          {/* Decorative accent */}
          <div
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-main-color/70 to-transparent"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full blur-3xl"
            style={{
              background:
                "color-mix(in srgb, var(--color-main-color) 7%, transparent)",
            }}
            aria-hidden="true"
          />

          <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
            {/* Eyebrow */}
            <Reveal>
              <span className="inline-flex items-center gap-4 text-xs font-semibold tracking-[0.2em] text-main-color uppercase">
                <span
                  className="h-px w-8 bg-main-color sm:w-10"
                  aria-hidden="true"
                />
                Community
                <span
                  className="h-px w-8 bg-main-color sm:w-10"
                  aria-hidden="true"
                />
              </span>
            </Reveal>

            {/* Heading */}
            <Reveal delay={80}>
              <h2
                id="community-title"
                className="mt-7 text-balance text-3xl leading-[1.12] font-semibold tracking-[-0.045em] sm:text-5xl lg:text-6xl"
              >
                A framework grows with the people who{" "}
                <span className="text-main-color">build on it.</span>
              </h2>
            </Reveal>

            {/* Description */}
            <Reveal delay={150}>
              <p className="mt-7 max-w-[650px] text-base leading-8 text-white/55 sm:text-lg">
                Star the repo, report a rough edge, or show us what you are
                building. Every idea shared makes the next project a little
                easier for someone else.
              </p>
            </Reveal>

            {/* Actions */}
            <Reveal delay={220}>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group inline-flex h-12 items-center gap-2.5 rounded-lg bg-main-color px-7 text-sm font-semibold text-[#04122b] transition-colors duration-300 hover:bg-sky-200 ${focusRing}`}
                >
                  <FaGithub size={17} />

                  Join on GitHub

                  <FiArrowRight
                    size={17}
                    strokeWidth={2.6}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>

                <Link
                  href="/docs"
                  className={`group inline-flex h-12 items-center gap-2.5 rounded-lg border border-main-color/20 px-7 text-sm font-semibold text-white/80 transition-colors duration-300 hover:border-sky-300 hover:text-sky-300 ${focusRing}`}
                >
                  <FiBookOpen size={17} />

                  Read the Docs

                  <FiArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </Reveal>

            {/* Bottom note */}
            <Reveal delay={280}>
              <p className="mt-10 text-xs font-medium tracking-wide text-white/30">
                Built by developers, growing with the community.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
