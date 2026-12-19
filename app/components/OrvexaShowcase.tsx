"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode, RefObject } from "react";
import Image from "next/image";
import { Inter, Manrope } from "next/font/google";
import type { IconType } from "react-icons";
import {
  FiArrowUpRight,
  FiCheckCircle,
  FiClock,
  FiDatabase,
  FiGitBranch,
  FiLayers,
  FiRadio,
  FiShield,
} from "react-icons/fi";
import Label from "./Label";
import { Reveal } from "./welcome/Reveal";


const inter = Inter({ subsets: ["latin"], display: "swap" });
const manrope = Manrope({ subsets: ["latin"], display: "swap" });

const LOGO = "/favicon.ico";
const ORVEXA_REPO =
  "https://github.com/ZenZN99/Orvexa-Digital-Services-Marketplace";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-main-color";

const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E")`;


type NodeId = "security" | "core" | "db" | "queue" | "socket" | "media";

type Capability = {
  icon: IconType;
  title: string;
  description: string;
  nodes: NodeId[];
};

const capabilities: Capability[] = [
  {
    icon: FiLayers,
    title: "Modular Architecture",
    description:
      "Independent feature modules with clear responsibilities and maintainable code.",
    nodes: ["core"],
  },
  {
    icon: FiDatabase,
    title: "Database Integrity",
    description:
      "PostgreSQL, Sequelize, transactions and row locking for reliable financial operations.",
    nodes: ["db"],
  },
  {
    icon: FiClock,
    title: "Background Jobs",
    description:
      "BullMQ delayed jobs for contract expiration, automated refunds and scheduled work.",
    nodes: ["queue"],
  },
  {
    icon: FiRadio,
    title: "Real-time Systems",
    description:
      "Socket.IO for live notifications, messaging and online user presence.",
    nodes: ["socket"],
  },
  {
    icon: FiShield,
    title: "Security & Access Control",
    description:
      "JWT, secure cookies, role-based permissions, middleware and request validation.",
    nodes: ["security"],
  },
  {
    icon: FiGitBranch,
    title: "Complex Business Logic",
    description:
      "Escrow-style payments, contract lifecycles and commission distribution.",
    nodes: ["core", "db"],
  },
];

const stores: [NodeId, string, string][] = [
  ["db", "PostgreSQL", "Sequelize, transactions, row locking"],
  ["queue", "Redis", "BullMQ delayed jobs"],
  ["socket", "Socket.IO", "Live notifications and presence"],
  ["media", "Cloudinary", "Media storage"],
];

const journey = [
  {
    title: "Service purchased",
    text: "A client buys a freelancer's service and a contract begins.",
  },
  {
    title: "Funds held in escrow",
    text: "The payment waits in an escrow-style balance, protected by transactions and row locking.",
  },
  {
    title: "Work delivered",
    text: "The freelancer completes the contract and delivers the result.",
  },
  {
    title: "Work accepted",
    text: "The client reviews the delivery and accepts it.",
  },
  {
    title: "Payout and commission",
    text: "Funds are released and the commission is distributed.",
  },
];

const stats = [
  { value: 16, suffix: "", label: "Backend modules" },
  { value: 540, suffix: "+", label: "Test cases" },
  { value: 28, suffix: "", label: "Test files" },
];

const HEADLINE = "Not just a framework for Hello World.";

const cinematicCss = `
  @keyframes lykos-proof-flow {
    from { transform: translateY(-100%); }
    to   { transform: translateY(200%); }
  }
  @keyframes lykos-proof-drift-a {
    0%, 100% { transform: translate3d(-6%, 0, 0) scale(1); }
    50%      { transform: translate3d(8%, -6%, 0) scale(1.18); }
  }
  @keyframes lykos-proof-drift-b {
    0%, 100% { transform: translate3d(6%, 4%, 0) scale(1.1); }
    50%      { transform: translate3d(-8%, -4%, 0) scale(.92); }
  }
  .lykos-proof-flow { animation: lykos-proof-flow 1.2s linear infinite; }
  .lykos-proof-drift-a { animation: lykos-proof-drift-a 16s ease-in-out infinite; }
  .lykos-proof-drift-b { animation: lykos-proof-drift-b 19s ease-in-out infinite; }
  @media (prefers-reduced-motion: reduce) {
    .lykos-proof-flow { display: none; }
    .lykos-proof-drift-a, .lykos-proof-drift-b { animation: none; }
    .lykos-proof-pop, .lykos-proof-words { --p: 1 !important; }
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

function useInView<T extends Element = HTMLDivElement>(threshold = 0.15) {
  const ref = useRef<T>(null);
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
      { threshold },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

function CountUp({
  value,
  suffix = "",
  duration = 2400,
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  const { ref, visible } = useInView<HTMLSpanElement>(0.4);
  const [current, setCurrent] = useState(1);

  useEffect(() => {
    if (!visible) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCurrent(value);
      return;
    }

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      setCurrent(Math.round(1 + (value - 1) * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, value, duration]);

  return (
    <span ref={ref}>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
      <span aria-hidden="true">
        {current}
        {suffix}
      </span>
    </span>
  );
}


function Mesh() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-20 overflow-hidden bg-[#020716]"
    >
      <div className="lykos-proof-drift-a absolute left-[-12%] top-[-25%] h-[75%] w-[65%] rounded-full bg-[#1659ff] opacity-70 blur-[120px]" />
      <div className="lykos-proof-drift-b absolute right-[-10%] top-[10%] h-[70%] w-[55%] rounded-full bg-[#0b3cc9] opacity-60 blur-[130px]" />
      <div className="lykos-proof-drift-a absolute bottom-[-30%] left-[20%] h-[60%] w-[55%] rounded-full bg-[#4aa3ff] opacity-35 blur-[140px]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_25%,rgba(0,0,0,.8)_100%)]" />
      <div
        className="absolute inset-0 opacity-[.28] mix-blend-overlay"
        style={{ backgroundImage: GRAIN }}
      />
    </div>
  );
}

function GrowCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollVar(ref);

  const grow = "clamp(0, calc(var(--p) * 2.6), 1)";

  return (
    <div ref={ref} className="lykos-proof-pop px-3 sm:px-5">
      <div
        className={`relative isolate overflow-clip ring-1 ring-white/10 ${className}`}
        style={{
          transform: `scale(calc(.88 + .12 * ${grow}))`,
          borderRadius: `calc(72px - 40px * ${grow})`,
        }}
      >
        <Mesh />
        {children}
      </div>
    </div>
  );
}

function SysNode({
  lit,
  title,
  sub,
  children,
}: {
  lit: boolean;
  title: string;
  sub: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={`text-center transition-opacity duration-700 ${
        lit ? "opacity-100" : "opacity-30"
      }`}
    >
      <div className="flex items-center justify-center gap-3">
        {children}
        <p
          className={`${manrope.className} text-xl font-medium tracking-[-0.03em] sm:text-3xl ${
            lit ? "[text-shadow:0_0_18px_#1677ff,0_0_44px_#0047d6]" : ""
          }`}
        >
          {title}
        </p>
      </div>
      <p
        className={`mx-auto mt-1.5 max-w-xs text-xs leading-5 ${
          lit ? "text-[#9fd8ff]" : "text-white/70"
        }`}
      >
        {sub}
      </p>
    </div>
  );
}

function Join({ lit }: { lit: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative mx-auto my-4 block h-12 w-px overflow-hidden ${
        lit ? "bg-[#4fb4ff]/60" : "bg-white/15"
      }`}
    >
      {lit && (
        <span className="lykos-proof-flow absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-transparent via-white to-transparent" />
      )}
    </span>
  );
}

function Journey() {
  const { ref, visible } = useInView<HTMLDivElement>();

  return (
    <div ref={ref}>
      <ol className="m-0 grid list-none gap-12 p-0 lg:grid-cols-5 lg:gap-0">
        {journey.map((step, index) => (
          <li
            key={step.title}
            className={`relative pl-8 transition-opacity duration-1000 motion-reduce:transition-none lg:pt-10 lg:pr-6 lg:pl-0 ${
              visible ? "opacity-100" : "opacity-10"
            }`}
            style={{ transitionDelay: `${index * 350}ms` }}
          >
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 h-full w-px bg-linear-to-b from-[#7cc0ff] to-transparent lg:h-px lg:w-full lg:bg-linear-to-r lg:from-[#7cc0ff] lg:to-[#1677ff]/25"
            />
            <span
              aria-hidden="true"
              className="absolute top-0 -left-0.75 size-1.75 rounded-full bg-white shadow-[0_0_16px_5px_#1677ff] lg:-top-0.75 lg:left-0"
            />

            <span className="font-mono text-3xl font-light text-[#4fa0ff]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <p
              className={`${manrope.className} mt-4 text-lg font-medium tracking-[-0.02em]`}
            >
              {step.title}
            </p>
            <p className="mt-2 text-sm leading-7 text-white/55">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ProjectName() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollVar(ref);

  const rise = "clamp(0, calc(var(--p) * 2.4), 1)";

  return (
    <div ref={ref} className="lykos-proof-pop">
    <h3
  className={`${manrope.className} bg-linear-to-b from-white via-[#8cc8ff] to-[#0a2f8f] bg-clip-text pb-4 text-[clamp(64px,15vw,220px)] leading-[.95] font-medium tracking-[-0.08em] text-transparent drop-shadow-[0_0_70px_rgba(22,119,255,.45)]`}
  style={{
    opacity: rise,
    transform: `scale(calc(.8 + .2 * ${rise}))`,
    filter: `blur(calc((1 - ${rise}) * 16px))`,
  }}
>
  Orvexa
</h3>
    </div>
  );
}

function Intro() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollVar(ref, "sticky");

  const words = HEADLINE.split(" ");
  const speed = (words.length * 1.1).toFixed(2);

  return (
    <div ref={ref} className="lykos-proof-words relative h-[300vh]">
      <div className="sticky top-0 flex h-svh items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_60%,rgba(0,82,255,.2),transparent_60%)]"
          style={{ opacity: "clamp(0, calc(var(--p) * 2), 1)" }}
        />

        <div className="mx-auto w-full max-w-375 px-6 sm:px-12 lg:px-20">
          <div className="grid gap-10 lg:grid-cols-[1.5fr_.5fr] lg:items-end">
            <div>
              <Label>Built for real engineering</Label>
              <h2
                id="real-world-title"
                className={`${manrope.className} mt-8 max-w-[16ch] text-balance text-[clamp(44px,7.6vw,124px)] leading-[1.03] font-medium tracking-[-0.055em]`}
              >
                {words.map((word, i) => {
                  const w = `clamp(0, calc(var(--p) * ${speed} - ${i}), 1)`;

                  return (
                    <span
                      key={`${word}-${i}`}
                      className="mr-[.22em] inline-block bg-linear-to-b from-white via-white to-[#7f93b8] bg-clip-text pb-2 text-transparent will-change-[opacity,transform,filter]"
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
            </div>

            <p
              className="max-w-sm text-sm leading-7 text-white/55 sm:text-base"
              style={{
                opacity: "clamp(0, calc((var(--p) - .6) * 4), 1)",
                transform:
                  "translateY(calc((1 - clamp(0, (var(--p) - .6) * 4, 1)) * 40px))",
              }}
            >
              LykosJS has been used to build a real-world application with
              complex business logic, several infrastructure integrations and
              a modular backend.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}


export default function RealWorldProof() {
  const [active, setActive] = useState(0);
  const cap = capabilities[active];
  const on = (id: NodeId) => cap.nodes.includes(id);

  return (
    <section
      aria-labelledby="real-world-title"
      className={`${inter.className} relative isolate overflow-x-clip bg-black text-white antialiased selection:bg-[#1677ff]/40`}
    >
      <style>{cinematicCss}</style>

      <Intro />

      <div className="pt-8 sm:pt-16">
        <GrowCard className="px-5 py-16 sm:px-12 sm:py-24 lg:px-20">
          <div className="mx-auto grid max-w-310 gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div className="min-w-0">
              <Reveal>
                <Label>Capabilities</Label>
                <h3
                  className={`${manrope.className} mt-6 text-balance text-4xl leading-[1.05] font-medium tracking-tighter sm:text-6xl`}
                >
                  See what each part does.
                </h3>
                <p className="mt-5 max-w-md text-sm leading-7 text-white/65 sm:text-base">
                  Select a capability to highlight where it lives in the
                  system.
                </p>
              </Reveal>

              <div role="group" aria-label="Capabilities" className="mt-10">
                {capabilities.map((item, index) => {
                  const selected = index === active;

                  return (
                    <button
                      key={item.title}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setActive(index)}
                      className={`relative flex w-full cursor-pointer items-start gap-5 py-5 text-left transition-opacity duration-500 ${
                        selected ? "opacity-100" : "opacity-40 hover:opacity-80"
                      } ${focusRing}`}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-px bg-white/15"
                      />
                      <span
                        aria-hidden="true"
                        className={`absolute top-0 left-0 h-px bg-linear-to-r from-[#d4ecff] via-[#2f8cff] to-transparent shadow-[0_0_14px_#1677ff] transition-[width] duration-700 ${
                          selected ? "w-full" : "w-0"
                        }`}
                      />

                      <item.icon
                        size={24}
                        aria-hidden="true"
                        className={`mt-0.5 shrink-0 ${
                          selected
                            ? "text-[#7cc0ff] drop-shadow-[0_0_12px_#1677ff]"
                            : ""
                        }`}
                      />

                      <span className="min-w-0 flex-1">
                        <span
                          className={`${manrope.className} block text-lg font-medium tracking-[-0.03em] sm:text-2xl`}
                        >
                          {item.title}
                        </span>
                        <span
                          className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                            selected
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <span className="overflow-hidden">
                            <span className="block pt-3 text-sm leading-7 text-white/65">
                              {item.description}
                            </span>
                          </span>
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <figure
              aria-label="Orvexa system architecture"
              className="m-0 min-w-0 self-start rounded-[28px] bg-black/60 p-8 shadow-[0_40px_120px_-20px_rgba(0,0,0,.9),0_0_80px_-10px_rgba(22,119,255,.4)] ring-1 ring-white/15 backdrop-blur-2xl sm:p-12 lg:sticky lg:top-24"
            >
              <figcaption className="mb-10 text-center font-mono text-sm">
                <span className="text-white/35">orvexa / </span>
                <span className="text-white/85">architecture</span>
              </figcaption>

              <SysNode lit={false} title="Clients" sub="HTTP and WebSocket" />
              <Join lit={on("security")} />
              <SysNode
                lit={on("security")}
                title="Security layer"
                sub="JWT, secure cookies, role-based permissions, request validation"
              />
              <Join lit={on("security") || on("core")} />
              <SysNode
                lit={on("core")}
                title="LykosJS"
                sub="Bun and TypeScript, modular backend"
              >
                <Image
                  src={LOGO}
                  alt=""
                  width={56}
                  height={56}
                  unoptimized
                  className="size-10 shrink-0 object-contain drop-shadow-[0_0_14px_#1677ff]"
                />
              </SysNode>
              <Join
                lit={on("core") || on("db") || on("queue") || on("socket")}
              />

              <div className="grid gap-10 border-t border-[#4fb4ff]/30 pt-8 sm:grid-cols-2">
                {stores.map(([id, title, sub]) => (
                  <SysNode key={id} lit={on(id)} title={title} sub={sub} />
                ))}
              </div>
            </figure>
          </div>
        </GrowCard>
      </div>

      <div className="relative isolate overflow-hidden px-6 pt-40 text-center sm:pt-56">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_35%,rgba(0,71,214,.28),transparent_60%)]" />

        <Reveal>
          <span className="inline-flex items-center gap-2 text-[#9fd0ff]">
            <FiCheckCircle size={16} aria-hidden="true" />
            <Label>Real-world implementation</Label>
          </span>
        </Reveal>

        <div className="mt-6">
          <ProjectName />
        </div>

        <Reveal>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/60 sm:text-lg sm:leading-8">
            A digital freelance marketplace where clients buy services,
            freelancers manage contracts, and payments are held in an
            escrow-style balance until the work is accepted.
          </p>
          <a
            href={ORVEXA_REPO}
            target="_blank"
            rel="noopener noreferrer"
            className={`group mt-10 inline-flex h-12 items-center gap-2 rounded-full bg-white px-8 text-sm font-semibold text-black! transition-shadow duration-500 hover:shadow-[0_0_56px_rgba(80,160,255,.85)] ${focusRing}`}
          >
            Explore implementation
            <FiArrowUpRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </Reveal>
      </div>

      <div className="mx-auto mt-32 max-w-310 px-6 sm:mt-44">
        <Journey />

        <p className="mx-auto mt-16 flex max-w-xl items-start justify-center gap-3 text-sm leading-7 text-white/55">
          <FiClock
            size={16}
            className="mt-1.5 shrink-0 text-[#7cc0ff]"
            aria-hidden="true"
          />
          If a contract expires, a delayed BullMQ job issues the refund
          automatically.
        </p>
      </div>

      <div className="pt-32 pb-24 sm:pt-44 sm:pb-36">
        <GrowCard className="px-6 py-24 sm:px-12 sm:py-32 lg:px-20">
          <dl className="m-0 mx-auto grid max-w-310 gap-16 text-center sm:grid-cols-3">
            {stats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 150}>
                <div className="flex flex-col-reverse">
                  <dt className="mt-4 text-sm text-white/65 sm:text-base">
                    {stat.label}
                  </dt>
                  <dd
                    className={`${manrope.className} m-0 bg-linear-to-b from-white to-[#9fd0ff] bg-clip-text pb-2 text-[clamp(72px,11vw,170px)] leading-none font-medium tracking-[-0.07em] text-transparent tabular-nums`}
                  >
                    <CountUp value={stat.value} suffix={stat.suffix} />
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </GrowCard>
      </div>
    </section>
  );
}