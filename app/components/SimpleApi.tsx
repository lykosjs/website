"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import Link from "next/link";
import type { IconType } from "react-icons";
import { FiArrowRight, FiCheck, FiCopy } from "react-icons/fi";
import {
  LuFolder,
  LuLayers,
  LuPackage,
  LuRoute,
  LuServer,
} from "react-icons/lu";
import { SiTypescript } from "react-icons/si";
import { Sora } from "next/font/google";

const sora = Sora({ subsets: ["latin"], display: "swap" });

/* ===========================================================
   SimpleApiSection.tsx
   Simple API, Powerful Structure

   Cinematic black and blue, matching Welcome.tsx.
   =========================================================== */

type Range = [number, number];

type Step = {
  id: string;
  file: string;
  title: string;
  text: string;
  note: string;
  icon: IconType;
  focus: Range[];
  lit: boolean[];
  code: string;
};

const flow = ["Request", "Router", "Auth", "Controller", "Service"];

const steps: Step[] = [
  {
    id: "module",
    file: "users.module.ts",
    title: "The module wires the feature together",
    text: "A DIModule declares the service, controller, router and auth once. Dependencies are bound and injected for you, with no manual wiring.",
    note: "Providers, controllers, routers and auth are declared in one place.",
    icon: LuPackage,
    focus: [[7, 11]],
    lit: [false, true, true, true, true],
    code: `import { AuthMiddleware, bind, defineAuth, Lykos, DIModule } from 'lykosjs'
import { UsersService } from './users.service'
import { UsersController } from './users.controller'
import { UsersRouter } from './users.route'

export class UsersModule extends DIModule {
  override imports = []
  override providers = [UsersService]
  override controllers = [bind(UsersController, UsersService)]
  override routers = [bind(UsersRouter, Lykos, UsersController, AuthMiddleware)]
  override auth = defineAuth({ verifier: UsersController, mode: 'bearer' })
}
`,
  },
  {
    id: "route",
    file: "users.route.ts",
    title: "The router maps paths to handlers",
    text: "Public routes live in one group. Protected routes sit in another group that takes the auth middleware once, for every route inside it.",
    note: "Open routes first, then protected ones behind the auth middleware.",
    icon: LuRoute,
    focus: [[13, 28]],
    lit: [false, true, true, false, false],
    code: `import type { Lykos } from 'lykosjs'
import { AuthMiddleware } from 'lykosjs'
import { UsersController } from './users.controller'

export class UsersRouter {
  constructor(
    private readonly app: Lykos,
    private readonly controller: UsersController,
    private readonly authMiddleware: AuthMiddleware,
  ) {}

  register(): void {
    // Public routes
    this.app.group('/api/users', (guest) => {
      guest.GET('/', this.controller.findAll)
      guest.GET('/:id', this.controller.findOne)
    })

    // Protected routes
    this.app.group(
      '/api/users',
      (auth) => {
        auth.POST('/', this.controller.create)
        auth.PUT('/:id', this.controller.update)
        auth.DELETE('/:id', this.controller.delete)
      },
      this.authMiddleware.middleware,
    )
  }
}
`,
  },
  {
    id: "controller",
    file: "users.controller.ts",
    title: "The controller handles the request",
    text: "Each handler receives the context and reply, then hands the real work to the service. It stays thin and focused on HTTP.",
    note: "The service is injected once; verifyToken backs the bearer auth.",
    icon: LuLayers,
    focus: [[5, 5], [7, 10], [32, 35]],
    lit: [false, false, false, true, false],
    code: `import type { ContextHandler } from 'lykosjs'
import type { UsersService } from './users.service'

export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  readonly create: ContextHandler = async (ctx, reply) => {
    // TODO: Implement creation logic.
    const result = await this.usersService.create()
  }

  readonly findAll: ContextHandler = async (ctx, reply) => {
    // TODO: Implement fetching all records.
    const result = await this.usersService.findAll()
  }

  readonly findOne: ContextHandler = async (ctx, reply) => {
    // TODO: Implement fetching a record by ID.
    const result = await this.usersService.findOne()
  }

  readonly update: ContextHandler = async (ctx, reply) => {
    // TODO: Implement updating a record.
    const result = await this.usersService.update()
  }

  readonly delete: ContextHandler = async (ctx, reply) => {
    // TODO: Implement deleting a record.
    const result = await this.usersService.delete()
  }

  verifyToken(token: string) {
    // TODO: Implement token verification.
    return null
  }
}
`,
  },
  {
    id: "service",
    file: "users.service.ts",
    title: "The service holds the business logic",
    text: "Create, read, update and delete live here, away from paths and HTTP details, so your logic is easy to test and reuse.",
    note: "Plain methods with no HTTP concerns, ready to be tested on their own.",
    icon: LuServer,
    focus: [[3, 21]],
    lit: [false, false, false, false, true],
    code: `export class UsersService {
  constructor() {}
  async create() {
    // TODO: Implement creation logic.
  }

  async findAll() {
    // TODO: Implement fetching all records.
  }

  async findOne() {
    // TODO: Implement fetching a record by ID.
  }

  async update() {
    // TODO: Implement updating a record.
  }

  async delete() {
    // TODO: Implement deleting a record.
  }
}
`,
  },
];

/* ---------- Syntax highlighting ---------- */

const TOKEN =
  /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`)|\b(import|from|const|let|new|return|await|async|export|type|class|extends|implements|readonly|private|public|override|constructor|void|null|true|false)\b|\b(\d+)\b|\b([A-Za-z_$][\w$]*)(?=\()|\b([A-Z][A-Za-z0-9_$]*)\b/g;

const TOKEN_CLASS = [
  "",
  "text-slate-500 italic",
  "text-[#9fe0ff]",
  "text-[#3d94ff]",
  "text-white",
  "text-white",
  "text-[#8fa8ff]",
];

function highlight(line: string): ReactNode[] {
  const output: ReactNode[] = [];
  let last = 0;

  for (const match of line.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    if (index > last) output.push(line.slice(last, index));

    const group = match.findIndex((value, i) => i > 0 && value !== undefined);

    output.push(
      <span key={index} className={TOKEN_CLASS[group]}>
        {match[0]}
      </span>,
    );
    last = index + match[0].length;
  }

  if (last < line.length) output.push(line.slice(last));
  return output;
}

const rangeLabel = (ranges: Range[]) =>
  `Lines ${ranges
    .map(([start, end]) => (start === end ? `${start}` : `${start}–${end}`))
    .join(", ")}`;

/* ---------- Helpers ---------- */

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-main-color";

const cinematicCss = `
  @keyframes lykos-api-wake {
    0%   { opacity: 0; transform: scaleY(.02); }
    40%  { opacity: 1; transform: scaleY(.08); }
    58%  { transform: scaleY(.6); }
    66%  { transform: scaleY(.1); }
    100% { opacity: 1; transform: scaleY(1); }
  }
  @keyframes lykos-api-pulse {
    from { transform: translateX(-100%); }
    to   { transform: translateX(250%); }
  }
  @keyframes lykos-api-scan {
    from { top: 0; opacity: 1; }
    to   { top: 100%; opacity: 0; }
  }
  .lykos-api-wake { transform-origin: center; animation: lykos-api-wake 1.8s cubic-bezier(.7,0,.2,1) both; }
  .lykos-api-pulse { animation: lykos-api-pulse 1.4s linear infinite; }
  .lykos-api-scan { animation: lykos-api-scan .9s ease-out both; }
  @media (prefers-reduced-motion: reduce) {
    .lykos-api-wake { animation: none; }
    .lykos-api-pulse, .lykos-api-scan { display: none; }
  }
`;

function useInView<T extends Element>(threshold = 0.15) {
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

function Reveal({ children }: { children: ReactNode }) {
  const { ref, visible } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform,filter] duration-1000 ease-out motion-reduce:transition-none ${
        visible
          ? "translate-y-0 opacity-100 blur-none"
          : "translate-y-8 opacity-0 blur-md"
      }`}
    >
      {children}
    </div>
  );
}

/* The same wolf eyes as the hero, watching the end of the section. */
function WolfEyes() {
  const { ref, visible } = useInView<HTMLDivElement>(0.8);
  const eye =
    "M62 58 C100 52 185 54 222 94 L250 124 C222 122 172 134 135 118 C100 104 76 82 62 58 Z";

  return (
    <div ref={ref} aria-hidden="true" className="mx-auto h-24 w-[min(400px,80vw)]">
      {visible && (
        <svg viewBox="40 40 520 110" className="lykos-api-wake size-full overflow-visible">
          <defs>
            <radialGradient id="lykos-api-iris">
              <stop offset="0.25" stopColor="#e8f6ff" />
              <stop offset="0.45" stopColor="#4fb4ff" />
              <stop offset="0.8" stopColor="#0a55e8" />
              <stop offset="1" stopColor="#01102e" />
            </radialGradient>
            <clipPath id="lykos-api-eye">
              <path d={eye} />
            </clipPath>
          </defs>

          {[undefined, "translate(600 0) scale(-1 1)"].map((transform, i) => (
            <g key={i} transform={transform} style={{ filter: "drop-shadow(0 0 14px #1677ff)" }}>
              <g clipPath="url(#lykos-api-eye)">
                <path d={eye} fill="#031a4d" />
                <circle cx="162" cy="92" r="40" fill="url(#lykos-api-iris)" />
                <circle cx="162" cy="92" r="12.5" fill="#000" />
                <circle cx="152" cy="81" r="4.5" fill="#fff" />
              </g>
              <path d={eye} fill="none" stroke="#010309" strokeWidth="6" strokeLinejoin="round" />
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}

/* ---------- Component ---------- */

export default function SimpleApi() {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);

  const uid = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const step = steps[active];

  const rendered = useMemo(
    () => step.code.replace(/\n$/, "").split("\n").map(highlight),
    [step],
  );

  const isFocused = (line: number) =>
    step.focus.some(([start, end]) => line >= start && line <= end);

  const select = (index: number) => {
    setActive(index);
    setCopied(false);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();

    const direction =
      event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1;
    const next = (active + direction + steps.length) % steps.length;

    select(next);
    tabRefs.current[next]?.focus();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(step.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard unavailable.
    }
  };

  return (
    <section
      aria-labelledby={`${uid}-title`}
      className={`${sora.className} relative isolate overflow-x-clip bg-black text-white antialiased selection:bg-[#1677ff]/40`}
    >
      <style>{cinematicCss}</style>

      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_18%,rgba(0,82,255,.28),transparent_45%),radial-gradient(ellipse_at_0%_60%,rgba(0,50,170,.22),transparent_45%)]" />

      <div className="mx-auto max-w-[1240px] px-6 py-28 sm:py-40">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-lg font-medium text-main-color">
              Module structure
            </span>
            <h3
              id={`${uid}-title`}
              className="mt-5 bg-gradient-to-b from-white to-[#6f86ad] bg-clip-text pb-2 text-[clamp(40px,7vw,84px)] leading-[1.08] font-bold tracking-[-0.06em] text-transparent"
            >
              Explore each file.
            </h3>
            <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-white/55 sm:text-lg">
              Select a file to see how each part contributes to the module
              architecture.
            </p>
          </div>
        </Reveal>

        {/* Request flow: the current runs through the active layers */}
        <div className="mt-20 text-center">
          <span className="text-sm text-white/45">Request lifecycle</span>

          <ol aria-label="Request flow" className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-4 sm:gap-x-5">
            {flow.map((node, index) => (
              <li key={node} className="flex items-center gap-3 sm:gap-5">
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className={`relative h-px w-4 overflow-hidden sm:w-16 ${
                      step.lit[index] ? "bg-[#1677ff]/50" : "bg-white/10"
                    }`}
                  >
                    {step.lit[index] && (
                      <span className="lykos-api-pulse absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white to-transparent" />
                    )}
                  </span>
                )}
                <span
                  className={`text-sm font-semibold transition-[color,text-shadow] duration-700 sm:text-xl ${
                    step.lit[index]
                      ? "text-white [text-shadow:0_0_18px_#1677ff,0_0_42px_#0047d6]"
                      : "text-white/20"
                  }`}
                >
                  {node}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-20 grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* File navigation */}
          <div>
            <div
              role="tablist"
              aria-label="LykosJS module files"
              aria-orientation="vertical"
              onKeyDown={onKeyDown}
            >
              {steps.map((item, index) => {
                const selected = index === active;

                return (
                  <button
                    key={item.id}
                    ref={(element) => {
                      tabRefs.current[index] = element;
                    }}
                    id={`${uid}-tab-${item.id}`}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    aria-controls={`${uid}-panel`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => select(index)}
                    className={`relative flex w-full cursor-pointer items-start gap-5 py-7 text-left transition-opacity duration-500 ${
                      selected ? "opacity-100" : "opacity-35 hover:opacity-75"
                    } ${focusRing}`}
                  >
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-white/10" />
                    <span
                      aria-hidden="true"
                      className={`absolute top-0 left-0 h-px bg-gradient-to-r from-[#bfe3ff] via-[#1677ff] to-transparent shadow-[0_0_14px_#1677ff] transition-[width] duration-700 ${
                        selected ? "w-full" : "w-0"
                      }`}
                    />

                    <item.icon
                      size={26}
                      className={`mt-0.5 shrink-0 ${
                        selected ? "text-main-color drop-shadow-[0_0_12px_#1677ff]" : ""
                      }`}
                    />

                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-semibold tracking-tight sm:text-xl">
                        {item.title}
                      </span>
                      <span className="mt-1.5 block font-mono text-xs text-main-color">
                        {item.file}
                      </span>
                      <span
                        className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                          selected ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <span className="overflow-hidden">
                          <span className="block pt-4 text-sm leading-7 text-white/55">
                            {item.text}
                          </span>
                        </span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <Link
              href="/docs"
              className={`group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-main-color hover:text-white ${focusRing}`}
            >
              Explore the docs
              <FiArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Code preview */}
          <div className="min-w-0">
            <figure
              role="tabpanel"
              id={`${uid}-panel`}
              aria-labelledby={`${uid}-tab-${step.id}`}
              className="relative m-0 min-w-0 overflow-hidden rounded-2xl bg-gradient-to-b from-[#061434] to-[#01040d] shadow-[0_0_0_1px_rgba(47,140,255,.22),0_30px_120px_-20px_rgba(0,82,255,.55)]"
            >
              <span
                key={step.id}
                aria-hidden="true"
                className="lykos-api-scan pointer-events-none absolute inset-x-0 z-10 h-px bg-[#bfe3ff] shadow-[0_0_28px_6px_#1677ff]"
              />

              <figcaption className="flex min-h-16 items-center justify-between gap-3 px-5">
                <span className="flex min-w-0 items-center gap-2.5 text-sm">
                  <LuFolder size={16} className="shrink-0 text-main-color" aria-hidden="true" />
                  <span className="hidden text-white/35 sm:inline">users /</span>
                  <SiTypescript size={14} className="shrink-0 text-main-color" aria-hidden="true" />
                  <span className="truncate font-mono font-medium text-white/85">
                    {step.file}
                  </span>
                </span>

                <button
                  type="button"
                  onClick={copy}
                  aria-label={copied ? "Copied" : "Copy code"}
                  className={`inline-flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 text-xs font-semibold transition-colors duration-300 ${
                    copied ? "bg-white text-black" : "bg-white/[0.07] text-white/70 hover:bg-white/[0.15]"
                  } ${focusRing}`}
                >
                  {copied ? <FiCheck size={14} /> : <FiCopy size={13} />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </figcaption>

              <pre
                tabIndex={0}
                className={`m-0 max-h-[540px] min-h-[420px] overflow-auto py-4 font-mono text-[12px] leading-[23px] sm:text-[13px] ${focusRing}`}
              >
                <code className="block min-w-max">
                  {rendered.map((nodes, index) => (
                    <span
                      key={`${step.id}-${index}`}
                      className={`flex min-h-[23px] items-center pr-6 transition-opacity duration-500 ${
                        isFocused(index + 1)
                          ? "bg-gradient-to-r from-[#1677ff]/25 to-transparent shadow-[inset_2px_0_0_#4fb4ff]"
                          : "opacity-30"
                      }`}
                    >
                      <span className="w-12 shrink-0 pr-4 text-right text-white/30 select-none">
                        {index + 1}
                      </span>
                      <span className="whitespace-pre text-white/80">
                        {nodes.length ? nodes : " "}
                      </span>
                    </span>
                  ))}
                </code>
              </pre>

              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-white/10 px-5 py-5">
                <span className="font-mono text-xs text-main-color">
                  {rangeLabel(step.focus)}
                </span>
                <p className="m-0 text-xs leading-6 text-white/55">{step.note}</p>
              </div>
            </figure>
          </div>
        </div>
      </div>

      {/* Closing note */}
      <div className="relative px-6 pt-10 pb-36 text-center">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_100%,rgba(0,82,255,.4),transparent_65%)]" />

        <WolfEyes />

        <Reveal>
          <div className="mx-auto max-w-4xl">
            <span className="mt-10 block text-lg font-medium text-main-color">
              Built around clear responsibilities
            </span>
            <h3 className="mt-5 text-balance text-[clamp(38px,6vw,76px)] leading-[1.1] font-bold tracking-[-0.055em]">
              One module. Four focused files.
            </h3>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/55 sm:text-lg">
              Keep routing, request handling, business logic and dependency
              wiring separate, while bringing them together through a
              consistent module structure.
            </p>
            <Link
              href="/docs"
              className={`group mt-10 inline-flex h-[52px] items-center gap-2 rounded-full bg-white px-8 text-sm font-semibold text-black transition-shadow duration-500 hover:shadow-[0_0_48px_rgba(47,140,255,.85)] ${focusRing}`}
            >
              Read the documentation
              <FiArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}