"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import Image from "next/image";
import { Sora } from "next/font/google";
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

/* ===========================================================
   RealWorldProof.tsx — LykosJS
   Cinematic black and blue, matching Welcome.tsx.
   =========================================================== */

const sora = Sora({ subsets: ["latin"], display: "swap" });

const LOGO = "/favicon.ico";
const ORVEXA_REPO =
  "https://github.com/ZenZN99/Orvexa-Digital-Services-Marketplace";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-main-color";

/* ---------- Data ---------- */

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
  { value: "16", label: "Backend modules" },
  { value: "540+", label: "Test cases" },
  { value: "28", label: "Test files" },
];

const cinematicCss = `
  @keyframes lykos-proof-flow {
    from { transform: translateY(-100%); }
    to   { transform: translateY(200%); }
  }
  .lykos-proof-flow { animation: lykos-proof-flow 1.2s linear infinite; }
  @media (prefers-reduced-motion: reduce) {
    .lykos-proof-flow { display: none; }
  }
`;

/* ---------- Helpers ---------- */

function useInView() {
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
      { threshold: 0.15 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const { ref, visible } = useInView();

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform,filter] duration-1000 ease-out motion-reduce:transition-none ${
        visible
          ? "translate-y-0 opacity-100 blur-none"
          : "translate-y-8 opacity-0 blur-md"
      } ${className}`}
    >
      {children}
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
          className={`text-xl font-semibold tracking-tight sm:text-2xl ${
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

/* The current that runs between the layers. */
function Join({ lit }: { lit: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative mx-auto my-4 block h-12 w-px overflow-hidden ${
        lit ? "bg-[#1677ff]/60" : "bg-white/10"
      }`}
    >
      {lit && (
        <span className="lykos-proof-flow absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent via-white to-transparent" />
      )}
    </span>
  );
}

function Journey() {
  const { ref, visible } = useInView();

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
            {/* Vertical line on mobile, horizontal on desktop */}
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 h-full w-px bg-gradient-to-b from-[#4fb4ff] to-transparent lg:h-px lg:w-full lg:bg-gradient-to-r lg:from-[#4fb4ff] lg:to-[#1677ff]/25"
            />
            <span
              aria-hidden="true"
              className="absolute top-0 -left-[3px] size-[7px] rounded-full bg-white shadow-[0_0_16px_5px_#1677ff] lg:-top-[3px] lg:left-0"
            />

            <span className="font-mono text-3xl font-light text-[#2f8cff]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <p className="mt-4 text-base font-semibold">{step.title}</p>
            <p className="mt-2 text-sm leading-7 text-white/50">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- Component ---------- */

export default function RealWorldProof() {
  const [active, setActive] = useState(0);
  const cap = capabilities[active];
  const on = (id: NodeId) => cap.nodes.includes(id);

  return (
    <section
      aria-labelledby="real-world-title"
      className={`${sora.className} relative isolate overflow-x-clip bg-black text-white antialiased selection:bg-[#1677ff]/40`}
    >
      <style>{cinematicCss}</style>

      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,82,255,.3),transparent_28%),radial-gradient(ellipse_at_100%_40%,rgba(0,50,170,.24),transparent_35%)]" />

      <div className="mx-auto max-w-[1240px] px-6 py-28 sm:py-40">
        {/* Heading */}
        <Reveal>
          <div className="mx-auto max-w-4xl text-center">
            <span className="text-lg font-medium text-main-color">
              Built for real engineering
            </span>
            <h2
              id="real-world-title"
              className="mt-6 bg-gradient-to-b from-white to-[#6f86ad] bg-clip-text pb-2 text-balance text-[clamp(40px,7vw,88px)] leading-[1.08] font-bold tracking-[-0.06em] text-transparent"
            >
              Not just a framework for Hello World.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/55 sm:text-lg">
              LykosJS has been used to build a real-world application with
              complex business logic, several infrastructure integrations and
              a modular backend.
            </p>
          </div>
        </Reveal>

        {/* Capabilities and system map */}
        <div className="mt-32 grid gap-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div className="min-w-0">
            <Reveal>
              <span className="text-lg font-medium text-main-color">
                Capabilities
              </span>
              <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
                See what each part does.
              </h3>
              <p className="mt-5 text-base leading-8 text-white/55">
                Select a capability to highlight where it lives in the system.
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
                      selected ? "opacity-100" : "opacity-35 hover:opacity-75"
                    } ${focusRing}`}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-px bg-white/10"
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute top-0 left-0 h-px bg-gradient-to-r from-[#bfe3ff] via-[#1677ff] to-transparent shadow-[0_0_14px_#1677ff] transition-[width] duration-700 ${
                        selected ? "w-full" : "w-0"
                      }`}
                    />

                    <item.icon
                      size={24}
                      aria-hidden="true"
                      className={`mt-0.5 shrink-0 ${
                        selected
                          ? "text-main-color drop-shadow-[0_0_12px_#1677ff]"
                          : ""
                      }`}
                    />

                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-semibold tracking-tight sm:text-xl">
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
                          <span className="block pt-3 text-sm leading-7 text-white/55">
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

          {/* System map */}
          <figure
            aria-label="Orvexa system architecture"
            className="m-0 min-w-0 lg:sticky lg:top-24 lg:self-start"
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

            <div className="grid gap-10 border-t border-[#1677ff]/30 pt-8 sm:grid-cols-2">
              {stores.map(([id, title, sub]) => (
                <SysNode key={id} lit={on(id)} title={title} sub={sub} />
              ))}
            </div>
          </figure>
        </div>

        {/* Case study */}
        <div className="mt-40 text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-lg font-medium text-main-color">
              <FiCheckCircle size={18} aria-hidden="true" />
              Real-world implementation
            </span>
            <h3 className="mt-4 bg-gradient-to-b from-[#bfe3ff] via-[#2f8cff] to-[#04123d] bg-clip-text pb-3 text-[clamp(72px,18vw,230px)] leading-none font-bold tracking-[-0.07em] text-transparent drop-shadow-[0_0_60px_rgba(22,119,255,.4)]">
              Orvexa
            </h3>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/60 sm:text-lg">
              A digital freelance marketplace where clients buy services,
              freelancers manage contracts, and payments are held in an
              escrow-style balance until the work is accepted.
            </p>
            <a
              href={ORVEXA_REPO}
              target="_blank"
              rel="noopener noreferrer"
              className={`group mt-10 inline-flex h-[52px] items-center gap-2 rounded-full bg-white px-8 text-sm font-semibold !text-black transition-shadow duration-500 hover:shadow-[0_0_48px_rgba(47,140,255,.85)] ${focusRing}`}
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

        {/* Escrow journey */}
        <div className="mt-28">
          <Journey />

          <p className="mx-auto mt-16 flex max-w-xl items-start justify-center gap-3 text-sm leading-7 text-white/55">
            <FiClock
              size={16}
              className="mt-1.5 shrink-0 text-main-color"
              aria-hidden="true"
            />
            If a contract expires, a delayed BullMQ job issues the refund
            automatically.
          </p>
        </div>

        {/* Statistics */}
        <Reveal>
          <dl className="m-0 mt-32 grid gap-16 text-center sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="mt-3 text-sm text-white/45">{stat.label}</dt>
                <dd className="m-0 bg-gradient-to-b from-white to-[#1d5fd6] bg-clip-text pb-2 text-7xl font-bold tracking-[-0.06em] text-transparent tabular-nums sm:text-8xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}