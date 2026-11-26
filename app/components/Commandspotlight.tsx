
"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { Reveal } from "./welcome/Reveal";

const segments = [
  { text: "bun", note: "Runtime" },
  { text: "create", note: "Scaffold" },
  { text: "lykosjs", note: "Framework" },
  { text: "my-app", note: "Your project" },
] as const;

export default function CommandSpotlight() {
  const rootRef = useRef<HTMLElement | null>(null);
  const segRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const engaged = useRef(false);
  const raf = useRef(0);

  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);

  // Respect reduced motion preference
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const apply = () => {
      setReduced(mq.matches);
      if (mq.matches) setActive(-1);
    };

    apply();
    mq.addEventListener("change", apply);

    return () => mq.removeEventListener("change", apply);
  }, []);

  // Automatic spotlight rotation
  useEffect(() => {
    if (reduced) return;

    const id = window.setInterval(() => {
      if (!engaged.current) {
        setActive((current) => (current + 1) % segments.length);
      }
    }, 2000);

    return () => window.clearInterval(id);
  }, [reduced]);

  useEffect(() => {
    return () => cancelAnimationFrame(raf.current);
  }, []);

  // Find the closest segment to the pointer
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    engaged.current = true;

    const { clientX: x, clientY: y } = e;

    if (raf.current) return;

    raf.current = requestAnimationFrame(() => {
      raf.current = 0;

      const root = rootRef.current;

      if (root) {
        const rect = root.getBoundingClientRect();

        root.style.setProperty("--mx", `${x - rect.left}px`);
        root.style.setProperty("--my", `${y - rect.top}px`);
      }

      let best = 0;
      let bestDist = Infinity;

      segRefs.current.forEach((el, i) => {
        if (!el) return;

        const rect = el.getBoundingClientRect();

        const dx = Math.max(rect.left - x, 0, x - rect.right);
        const dy = Math.max(rect.top - y, 0, y - rect.bottom);
        const distance = Math.hypot(dx, dy);

        if (distance < bestDist) {
          bestDist = distance;
          best = i;
        }
      });

      setActive(best);
    });
  };

  const onPointerLeave = () => {
    engaged.current = false;

    if (reduced) {
      setActive(-1);
    }
  };

  const renderSegment = (i: number) => {
    const segment = segments[i];
    const lit = active === i;
    const rest = active === -1;

    return (
      <span
        key={segment.text}
        ref={(el) => {
          segRefs.current[i] = el;
        }}
        tabIndex={0}
        onFocus={() => {
          engaged.current = true;
          setActive(i);
        }}
        onBlur={() => {
          engaged.current = false;
        }}
        className="relative inline-block cursor-default pt-6 pb-3 outline-none select-none"
        aria-label={`${segment.text}, ${segment.note}`}
      >
        {/* Segment description */}
        <span
          aria-hidden="true"
          className={`absolute top-0 left-1 text-[10px] font-semibold tracking-[0.2em] whitespace-nowrap uppercase transition-all duration-300 sm:text-xs ${
            lit
              ? "translate-y-0 text-main-color opacity-100"
              : "translate-y-1 opacity-0"
          }`}
        >
          {segment.note}
        </span>

        {/* Command text */}
        <span
          className={`block transition-[color,text-shadow] duration-500 ease-out ${
            lit
              ? "text-main-color [text-shadow:0_0_55px_color-mix(in_srgb,var(--color-main-color)_30%,transparent)]"
              : rest
                ? "text-white/65"
                : "text-white/25"
          }`}
        >
          {segment.text}
        </span>

        {/* Active underline */}
        <span
          aria-hidden="true"
          className={`absolute inset-x-0 bottom-0 h-[2px] origin-left rounded-full bg-main-color transition-transform duration-500 ease-out ${
            lit ? "scale-x-100" : "scale-x-0"
          }`}
        />
      </span>
    );
  };

  return (
    <section
      ref={rootRef}
      aria-label="LykosJS installation command"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative isolate overflow-hidden border-y border-main-color/15 bg-[#020817] px-6 py-24 text-white antialiased sm:py-28 lg:py-32"
    >
      {/* Pointer spotlight */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(480px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--color-main-color) 9%, transparent), transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1240px]">
        {/* Section Header */}
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold tracking-[0.2em] text-main-color uppercase">
              Get Started
            </span>

            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Start building with LykosJS.
            </h2>

            <p className="mt-5 text-base leading-8 text-white/55">
              Create your next backend project in seconds with a single
              command. Simple setup, ready for real engineering.
            </p>
          </div>
        </Reveal>

        {/* Command Showcase */}
        <Reveal className="mt-16">
          <div className="relative overflow-hidden rounded-xl border border-main-color/15 bg-white/[0.02] px-4 py-14 sm:px-8 sm:py-20 lg:py-24">
            {/* Top accent */}
            <div
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-main-color/60 to-transparent"
              aria-hidden="true"
            />

            {/* Command */}
            <div className="relative flex min-h-[180px] items-center justify-center sm:min-h-[230px]">
              <div className="flex flex-col items-center text-center text-[clamp(38px,9.5vw,132px)] leading-[1.1] font-semibold tracking-[-0.065em] sm:leading-[1.15]">
                <div className="flex flex-wrap justify-center gap-x-[0.24em]">
                  {renderSegment(0)}
                  {renderSegment(1)}
                </div>

                <div className="flex flex-wrap justify-center gap-x-[0.24em]">
                  {renderSegment(2)}
                  {renderSegment(3)}
                </div>
              </div>
            </div>

            {/* Bottom Information */}
            <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-main-color/10 pt-7 sm:flex-row">
              <div className="flex items-center gap-3">
                <span className="size-2 rounded-full bg-main-color shadow-[0_0_12px_var(--color-main-color)]" />

                <p className="text-xs font-medium text-white/45">
                  Ready to build your next project?
                </p>
              </div>

              <code className="rounded-lg border border-main-color/15 bg-[#020817] px-4 py-2.5 font-mono text-xs text-white/65">
                bun create lykosjs my-app
              </code>
            </div>
          </div>
        </Reveal>

        {/* Hint */}
        <Reveal delay={150}>
          <p className="mt-7 text-center text-[10px] font-semibold tracking-[0.2em] text-white/30 uppercase sm:text-xs">
            Move across the command to explore
          </p>
        </Reveal>
      </div>
    </section>
  );
}
