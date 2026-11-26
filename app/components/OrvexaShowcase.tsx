
"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import Image from "next/image";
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
   Unified section: capabilities, architecture and case study.
   =========================================================== */

const LOGO = "/favicon.ico";
const ORVEXA_REPO =
  "https://github.com/ZenZN99/Orvexa-Digital-Services-Marketplace";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-main-color";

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

/* ---------- Helpers ---------- */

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
        visible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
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
  className = "",
  children,
}: {
  lit: boolean;
  title: string;
  sub: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={`rounded-lg border px-4 py-3.5 transition-colors duration-300 ${
        lit
          ? "border-main-color bg-main-color/10"
          : "border-main-color/15 bg-white/[0.015]"
      } ${className}`}
    >
      <div className="flex items-center gap-3">
        {children}

        <div className="min-w-0">
          <p
            className={`text-sm font-semibold transition-colors duration-300 ${
              lit ? "text-white" : "text-white/55"
            }`}
          >
            {title}
          </p>

          <p
            className={`mt-0.5 text-xs leading-5 transition-colors duration-300 ${
              lit ? "text-main-color" : "text-white/35"
            }`}
          >
            {sub}
          </p>
        </div>
      </div>
    </div>
  );
}

function Join({ lit, className = "" }: { lit: boolean; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`mx-auto block h-5 w-px transition-colors duration-300 ${
        lit ? "bg-main-color" : "bg-main-color/20"
      } ${className}`}
    />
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
      className="relative overflow-x-clip bg-[#020817] font-sans text-white antialiased [&_a]:text-inherit [&_a]:no-underline"
    >
      <div className="mx-auto max-w-[1240px] px-6 py-20 sm:py-24 lg:py-28">
        {/* Heading */}

        <Reveal>
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-[0.18em] text-main-color uppercase">
              Built for real engineering
            </span>

            <h2
              id="real-world-title"
              className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              Not just a framework for Hello World.
            </h2>

            <p className="mt-3 text-sm leading-7 text-white/50">
              LykosJS has been used to build a real-world application with
              complex business logic, several infrastructure integrations and
              a modular backend.
            </p>
          </div>
        </Reveal>

        {/* Capabilities and system map */}

        <div className="mt-16 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Capability list */}

          <div className="min-w-0">
            <Reveal>
              <div className="mb-7">
                <span className="text-xs font-semibold tracking-[0.18em] text-main-color uppercase">
                  Capabilities
                </span>

                <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                  See what each part does.
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/50">
                  Select a capability to highlight where it lives in the
                  system.
                </p>
              </div>
            </Reveal>

            <div
              role="group"
              aria-label="Capabilities"
              className="border-y border-white/10"
            >
              {capabilities.map((item, index) => {
                const selected = index === active;

                return (
                  <button
                    key={item.title}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActive(index)}
                    className={`group relative flex w-full cursor-pointer items-start gap-4 border-b border-white/[0.07] px-3 py-4 text-left transition-colors duration-300 last:border-b-0 hover:bg-white/[0.025] ${focusRing}`}
                  >
                    <span
                      className={`mt-0.5 grid size-10 shrink-0 place-items-center rounded-lg border transition-colors duration-300 ${
                        selected
                          ? "border-main-color bg-main-color text-[#04122b]"
                          : "border-white/10 text-main-color group-hover:border-sky-300 group-hover:text-sky-300"
                      }`}
                    >
                      <item.icon size={18} aria-hidden="true" />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span
                        className={`block pt-2 text-base font-semibold transition-colors duration-300 ${
                          selected
                            ? "text-white"
                            : "text-white/65 group-hover:text-white"
                        }`}
                      >
                        {item.title}
                      </span>

                      <span
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ${
                          selected
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <span className="overflow-hidden">
                          <span className="block pt-2 text-sm leading-6 text-white/50">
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

          <div className="min-w-0">
            <Reveal>
              <figure
                aria-label="Orvexa system architecture"
                className="m-0 overflow-hidden rounded-xl border border-white/10 bg-white/[0.015]"
              >
                <figcaption className="flex min-h-14 items-center gap-2.5 border-b border-white/10 px-4 text-sm">
                  <span className="text-white/35">orvexa /</span>
                  <span className="font-mono font-medium text-white/85">
                    architecture
                  </span>
                </figcaption>

                <div className="p-5 sm:p-8">
                  <SysNode
                    lit={false}
                    title="Clients"
                    sub="HTTP and WebSocket"
                  />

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
                      className="size-7 shrink-0 object-contain"
                    />
                  </SysNode>

                  <Join
                    lit={
                      on("core") ||
                      on("db") ||
                      on("queue") ||
                      on("socket")
                    }
                  />

                  <div className="grid gap-3 sm:grid-cols-2">
                    {stores.map(([id, title, sub]) => (
                      <SysNode
                        key={id}
                        lit={on(id)}
                        title={title}
                        sub={sub}
                      />
                    ))}
                  </div>
                </div>
              </figure>
            </Reveal>
          </div>
        </div>

        {/* Case study */}

        <Reveal>
          <div className="mt-16 overflow-hidden rounded-xl border border-white/10 bg-white/[0.015]">
            <div className="flex flex-col justify-between gap-8 p-7 sm:p-10 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-main-color uppercase">
                  <FiCheckCircle size={14} aria-hidden="true" />
                  Real-world implementation
                </span>

                <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                  Orvexa
                </h3>

                <p className="mt-3 text-sm leading-7 text-white/50">
                  A digital freelance marketplace where clients buy services,
                  freelancers manage contracts, and payments are held in an
                  escrow-style balance until the work is accepted.
                </p>
              </div>

              <a
                href={ORVEXA_REPO}
                target="_blank"
                rel="noopener noreferrer"
                className={`group inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-main-color px-5 text-sm font-semibold !text-[#04122b] transition-colors duration-300 hover:bg-sky-200 ${focusRing}`}
              >
                Explore implementation

                <FiArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>

            {/* Escrow journey */}

            <div className="border-t border-white/10 px-7 py-8 sm:px-10">
              <ol className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-5">
                {journey.map((step, index) => (
                  <li key={step.title}>
                    <span className="grid size-8 place-items-center rounded-lg border border-white/10 font-mono text-[11px] text-main-color">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <p className="mt-4 text-sm font-semibold text-white/90">
                      {step.title}
                    </p>

                    <p className="mt-1.5 text-xs leading-6 text-white/50">
                      {step.text}
                    </p>
                  </li>
                ))}
              </ol>

              <p className="mt-8 flex items-start gap-3 rounded-lg border border-white/10 bg-white/[0.015] px-4 py-3 text-xs leading-6 text-white/50">
                <FiClock
                  size={14}
                  className="mt-1 shrink-0 text-main-color"
                  aria-hidden="true"
                />

                If a contract expires, a delayed BullMQ job issues the refund
                automatically.
              </p>
            </div>

            {/* Statistics */}

            <dl className="m-0 grid border-t border-white/10 sm:grid-cols-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="border-b border-white/10 px-7 py-6 last:border-b-0 sm:border-r sm:border-b-0 sm:px-10 sm:last:border-r-0"
                >
                  <dd className="m-0 text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">
                    {stat.value}
                  </dd>

                  <dt className="mt-1.5 font-mono text-xs text-white/40">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
