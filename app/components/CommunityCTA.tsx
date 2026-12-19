"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Manrope } from "next/font/google";
import { FaGithub } from "react-icons/fa";
import { FiArrowRight, FiBookOpen } from "react-icons/fi";
import { Reveal } from "./welcome/Reveal";
import Label from "./Label";

const manrope = Manrope({ subsets: ["latin"], display: "swap" });

const REPO_URL = "https://github.com/lykosjs/lykos";

const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E")`;

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-main-color";

const gradientText =
  "bg-gradient-to-b from-white via-[#9fd0ff] to-[#3d8dff] bg-clip-text text-transparent";

const cinematicCss = `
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

  .cta-flash { opacity: 0; }
  .cta-awake .cta-flash { animation: cta-flash 2.2s ease-out .15s both; }
  .cta-breathe { animation: cta-breathe 6s ease-in-out infinite; }

  @media (prefers-reduced-motion: reduce) {
    .cta-flash { display: none; }
    .cta-breathe { animation: none; }
  }
`;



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
      sparks = Array.from({ length: width < 640 ? 36 : 80 }, () =>
        spawn(true),
      );
    };

    const makeArc = () => {
      let x = Math.random() < 0.5 ? width * 0.12 : width * 0.88;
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

        const alpha = Math.max(0, spark.y / height) * 0.8;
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
      className={`${manrope.className} relative isolate overflow-hidden bg-black px-3 py-16 text-white antialiased selection:bg-[#1677ff]/40 sm:px-5 sm:py-24`}
    >
      <style>{cinematicCss}</style>

      <div className="relative isolate mx-auto max-w-375">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-6 -bottom-10 -z-10 h-2/3 rounded-[64px] bg-[#0b3cc9]/20 blur-[120px]"
        />

        <div
          ref={stageRef}
          className={`relative isolate flex min-h-[85svh] flex-col items-center justify-center overflow-hidden rounded-[40px] bg-[#010206] px-6 py-24 text-center shadow-[0_40px_160px_-40px_rgba(0,82,255,.55)] ring-1 ring-white/10 sm:rounded-[56px] sm:px-12 ${
            awake ? "cta-awake" : ""
          }`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-20 opacity-[.22] mix-blend-overlay"
            style={{ backgroundImage: GRAIN }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_30%,rgba(0,0,0,0)_0%,rgba(0,0,0,.55)_60%,#000_100%)]"
          />
          <div
            aria-hidden="true"
            className="cta-breathe pointer-events-none absolute inset-x-0 bottom-0 -z-20 h-1/2 bg-[radial-gradient(ellipse_at_50%_100%,rgba(0,82,255,.2),transparent_65%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-linear-to-r from-transparent via-white/30 to-transparent"
          />

          <Sparks />

          <div
            aria-hidden="true"
            className="cta-flash pointer-events-none absolute inset-0 -z-10 mix-blend-screen bg-[radial-gradient(ellipse_at_50%_40%,rgba(120,190,255,.45),transparent_62%)]"
          />

          <div className="relative flex max-w-5xl flex-col items-center">
            <Reveal>
              <Label>Community</Label>
            </Reveal>

            <Reveal delay={80}>
              <h2
                id="community-title"
                className="mt-10 text-balance text-[clamp(38px,6.8vw,108px)] leading-[1.04] font-medium tracking-[-0.055em]"
              >
                <span className="block text-white">
                  A framework grows with the people who
                </span>{" "}
                <span
                  className={`block pb-3 drop-shadow-[0_0_40px_rgba(22,119,255,.4)] ${gradientText}`}
                >
                  build on it.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={150}>
              <p className="mx-auto mt-8 max-w-162.5 text-sm leading-7 text-white/65 sm:text-base">
                Star the repo, report a rough edge, or show us what you are
                building. Every idea shared makes the next project a little
                easier for someone else.
              </p>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-8 text-sm font-semibold text-black! transition-shadow duration-500 hover:shadow-[0_0_56px_rgba(80,160,255,.85)] ${focusRing}`}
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
                  className={`group inline-flex h-12 items-center gap-2.5 rounded-full bg-white/8 px-8 text-sm font-semibold text-white ring-1 ring-white/15 backdrop-blur-xl transition-colors duration-300 hover:bg-white/16 ${focusRing}`}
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
                Built by <a href="https://zenallaham.com" className="text-[yellow] font-bold">Zen Allaham</a>, growing with the community.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}