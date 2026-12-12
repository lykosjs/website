"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Sora } from "next/font/google";
import { FaGithub } from "react-icons/fa";
import { FiArrowRight, FiBookOpen } from "react-icons/fi";
import { Reveal } from "./welcome/Reveal";

/* ===========================================================
   CommunityCTA.tsx — LykosJS
   Cinematic black and blue, matching Welcome / Footer.
   A wolf wakes in the dark: lightning, then the eyes open.
   =========================================================== */

const sora = Sora({ subsets: ["latin"], display: "swap" });

const REPO_URL = "https://github.com/lykosjs/lykos";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-main-color";

/* Left half of the head. The right half is a mirror of it. */
const HALF =
  "M300 108 L224 116 L152 16 L102 206 L58 292 L108 278 L84 376 L140 344 L150 432 L206 392 L246 470 L300 506";
const MIRROR = "translate(600 0) scale(-1 1)";
const EYE = "M158 226 Q214 222 264 270 Q205 272 158 226 Z";

const cinematicCss = `
  @keyframes cta-wake {
    0%   { opacity: 0; transform: scaleY(.02); }
    35%  { opacity: 1; transform: scaleY(.06); }
    55%  { transform: scaleY(.55); }
    62%  { transform: scaleY(.08); }
    100% { opacity: 1; transform: scaleY(1); }
  }
  @keyframes cta-blink {
    0%, 94%, 98%, 100% { transform: scaleY(1); }
    96% { transform: scaleY(.04); }
  }
  @keyframes cta-flash {
    0%   { opacity: 0; }
    6%   { opacity: .75; }
    12%  { opacity: .05; }
    20%  { opacity: .5; }
    34%  { opacity: 0; }
    100% { opacity: 0; }
  }
  @keyframes cta-breathe {
    0%, 100% { opacity: .55; transform: scale(1); }
    50%      { opacity: 1;   transform: scale(1.07); }
  }
  @keyframes cta-glare {
    0%, 100% { opacity: .85; }
    50%      { opacity: 1; }
  }

  .cta-body { opacity: .1; transition: opacity 2.4s ease .1s; }
  .cta-awake .cta-body { opacity: 1; }

  .cta-eye-wake,
  .cta-eye-blink {
    transform-box: fill-box;
    transform-origin: center;
  }
  .cta-eye-wake { opacity: 0; transform: scaleY(.02); }
  .cta-awake .cta-eye-wake { animation: cta-wake 1.8s cubic-bezier(.7,0,.2,1) .7s both; }
  .cta-awake .cta-eye-blink { animation: cta-blink 8s ease-in-out 4s infinite; }
  .cta-awake .cta-eye-glare { animation: cta-glare 3.4s ease-in-out 2.6s infinite; }

  .cta-flash { opacity: 0; }
  .cta-awake .cta-flash { animation: cta-flash 2.2s ease-out .15s both; }

  .cta-breathe { animation: cta-breathe 6s ease-in-out infinite; }

  @media (prefers-reduced-motion: reduce) {
    .cta-body { opacity: 1; transition: none; }
    .cta-eye-wake { opacity: 1; transform: none; animation: none !important; }
    .cta-eye-blink, .cta-eye-glare { animation: none !important; }
    .cta-flash { display: none; }
    .cta-breathe { animation: none; }
  }
`;

/* ---------- Blue sparks and short electric arcs ---------- */

function Sparks() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let running = false;
    let arc: { points: [number, number][]; life: number } | null = null;

    const spawn = (anywhere = false) => ({
      x: width / 2 + (Math.random() - 0.5) * width * 0.9,
      y: anywhere ? Math.random() * height : height + 10,
      vx: (Math.random() - 0.5) * 0.6,
      vy: -(0.5 + Math.random() * 2.2),
      size: 0.4 + Math.random() * 1.6,
      phase: Math.random() * Math.PI * 2,
    });

    let sparks: ReturnType<typeof spawn>[] = [];

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      sparks = Array.from({ length: width < 640 ? 45 : 110 }, () =>
        spawn(true),
      );
    };

    const makeArc = () => {
      let x = Math.random() < 0.5 ? width * 0.16 : width * 0.84;
      let y = height * (0.04 + Math.random() * 0.3);
      const points: [number, number][] = [[x, y]];
      for (let i = 0; i < 10; i++) {
        x += (Math.random() - 0.5) * 60;
        y += 10 + Math.random() * 26;
        points.push([x, y]);
      }
      return { points, life: 1 };
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";

      sparks.forEach((spark, i) => {
        spark.x += spark.vx + Math.sin(time / 600 + spark.phase) * 0.35;
        spark.y += spark.vy;
        if (spark.y < -10) sparks[i] = spawn();

        const alpha = Math.max(0, spark.y / height) * 0.9;
        ctx.strokeStyle = `rgba(80, 170, 255, ${alpha})`;
        ctx.lineWidth = spark.size;
        ctx.beginPath();
        ctx.moveTo(spark.x, spark.y);
        ctx.lineTo(spark.x - spark.vx * 6, spark.y - spark.vy * 5);
        ctx.stroke();
      });

      if (!arc && Math.random() < 0.007) arc = makeArc();

      if (arc) {
        ctx.shadowColor = "#1677ff";
        ctx.shadowBlur = 24;
        ctx.strokeStyle = `rgba(175, 220, 255, ${arc.life * Math.random()})`;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        arc.points.forEach(([x, y]) => ctx.lineTo(x, y));
        ctx.stroke();
        ctx.shadowBlur = 0;
        arc.life -= 0.06;
        if (arc.life <= 0) arc = null;
      }

      frame = requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        frame = requestAnimationFrame(draw);
      } else if (!entry.isIntersecting) {
        running = false;
        cancelAnimationFrame(frame);
      }
    });

    resize();
    observer.observe(canvas);
    window.addEventListener("resize", resize);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 size-full"
    />
  );
}




/* ---------- Section ---------- */

export default function CommunityCTA() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [awake, setAwake] = useState(false);

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAwake(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-labelledby="community-title"
      className={`${sora.className} relative isolate overflow-hidden bg-black px-6 pt-24 pb-28 text-white antialiased selection:bg-[#1677ff]/40 sm:pt-32 sm:pb-40`}
    >
      <style>{cinematicCss}</style>

      {/* Vignette and blue underlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_30%,rgba(0,0,0,0)_0%,rgba(0,0,0,.55)_60%,#000_100%)]"
      />
      <div
        aria-hidden="true"
        className="cta-breathe pointer-events-none absolute inset-x-0 bottom-0 -z-20 h-3/5 bg-[radial-gradient(ellipse_at_50%_100%,rgba(0,82,255,.34),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#1677ff] to-transparent shadow-[0_0_18px_2px_#1677ff]"
      />

      <Sparks />

      <div className="mx-auto flex max-w-[1240px] flex-col items-center text-center">
        {/* The wolf wakes as it enters the screen */}
        <div
          ref={stageRef}
          className={`relative w-[min(760px,100%)] ${awake ? "cta-awake" : ""}`}
        >
          <div
            className="relative p-10 w-full"
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, #000 58%, transparent 97%)",
              maskImage:
                "linear-gradient(to bottom, #000 58%, transparent 97%)",
            }}
          >
          </div>

          {/* One flash of lightning before the eyes open */}
          <div
            aria-hidden="true"
            className="cta-flash pointer-events-none absolute inset-[-20%] mix-blend-screen bg-[radial-gradient(ellipse_at_50%_40%,rgba(120,190,255,.55),transparent_62%)]"
          />
        </div>

        <div className="relative -mt-[11%] flex flex-col items-center sm:-mt-[9%]">
          <Reveal>
            <span className="text-lg font-medium text-main-color">
              Community
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h2
              id="community-title"
              className="mt-6 text-balance text-[clamp(38px,6.6vw,92px)] leading-[1.06] font-bold tracking-[-0.06em]"
            >
              <span className="block bg-gradient-to-b from-white to-[#8a9bb8] bg-clip-text pb-2 text-transparent">
                A framework grows with the people who
              </span>{" "}
              <span className="block bg-gradient-to-b from-[#bfe3ff] via-[#2f8cff] to-[#06266f] bg-clip-text pb-3 text-transparent drop-shadow-[0_0_40px_rgba(22,119,255,.45)]">
                build on it.
              </span>
            </h2>
          </Reveal>

          <Reveal delay={150}>
            <p className="mx-auto mt-6 max-w-[650px] text-base leading-8 text-white/55 sm:text-lg">
              Star the repo, report a rough edge, or show us what you are
              building. Every idea shared makes the next project a little
              easier for someone else.
            </p>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`group inline-flex h-[52px] items-center gap-2.5 rounded-full bg-white px-8 text-sm font-semibold !text-black transition-shadow duration-500 hover:shadow-[0_0_48px_rgba(47,140,255,.85)] ${focusRing}`}
              >
                <FaGithub size={17} aria-hidden="true" />
                Join on GitHub
                <FiArrowRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>

              <Link
                href="/docs"
                className={`group inline-flex h-[52px] items-center gap-2.5 rounded-full bg-white/[0.07] px-8 text-sm font-semibold text-white backdrop-blur-xl transition-colors duration-300 hover:bg-white/[0.14] ${focusRing}`}
              >
                <FiBookOpen size={17} aria-hidden="true" />
                Read the Docs
                <FiArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={280}>
            <p className="mt-10 text-[13px] text-white/40">
              Built by developers, growing with the community.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}