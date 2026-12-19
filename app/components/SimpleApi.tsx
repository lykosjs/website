"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode, RefObject } from "react";
import Link from "next/link";
import type { IconType } from "react-icons";
import { FiArrowRight, FiCheck, FiCopy } from "react-icons/fi";
import {
  LuFiles,
  LuFolder,
  LuGitBranch,
  LuLayers,
  LuPackage,
  LuRoute,
  LuSearch,
  LuServer,
} from "react-icons/lu";
import { SiTypescript } from "react-icons/si";
import { Inter, Manrope } from "next/font/google";
import Label from "./Label";

const inter = Inter({ subsets: ["latin"], display: "swap" });
const manrope = Manrope({ subsets: ["latin"], display: "swap" });

type Step = {
  id: string;
  file: string;
  title: string;
  text: string;
  note: string;
  icon: IconType;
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

const TOKEN =
  /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`)|\b(import|from|const|let|new|return|await|async|export|type|class|extends|implements|readonly|private|public|override|constructor|void|null|true|false)\b|\b(\d+)\b|\b([A-Za-z_$][\w$]*)(?=\()|\b([A-Z][A-Za-z0-9_$]*)\b/g;

const TOKEN_CLASS = [
  "",
  "text-slate-500 italic",
  "text-[#9fe0ff]",
  "text-[#4f9bff]",
  "text-white",
  "text-[#8fc2ff]",
  "text-[#d6e6ff]",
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

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#cc9166]";

const GRADIENT_TEXT =
  "bg-gradient-to-b from-white via-[#9fd0ff] to-[#3d8dff] bg-clip-text text-transparent";

const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E")`;

/* Shared easing for every part of the expand / collapse motion */
const EASE = "ease-[cubic-bezier(.22,1,.36,1)]";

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
  @keyframes lykos-api-halo {
    0%, 100% { opacity: .75; }
    50%      { opacity: 1; }
  }
  .lykos-api-wake { transform-origin: center; animation: lykos-api-wake 1.8s cubic-bezier(.7,0,.2,1) both; }
  .lykos-api-pulse { animation: lykos-api-pulse 1.4s linear infinite; }
  .lykos-api-scan { animation: lykos-api-scan .9s ease-out both; }
  .lykos-api-halo { animation: lykos-api-halo 6s ease-in-out infinite; }

  .lykos-api-shell { padding-left: 1.5rem; padding-right: 1.5rem; }
  @media (min-width: 1024px) {
    .lykos-api-shell {
      padding-left: max(2rem, calc((100vw - 1216px) / 2 + 2rem));
      padding-right: 0;
    }
    /* Expanded: the editor sits centered, with breathing room on both sides */
    .lykos-api-shell[data-expanded="true"] {
      padding-left: max(2rem, calc((100vw - 1180px) / 2));
      padding-right: max(2rem, calc((100vw - 1180px) / 2));
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .lykos-api-wake { animation: none; }
    .lykos-api-pulse, .lykos-api-scan { display: none; }
    .lykos-api-halo { animation: none; }
    .lykos-api-stage { --p: 1 !important; }
    .lykos-api-close { --p: 1 !important; }
  }
`;

function useScrollVar<T extends HTMLElement>(ref: RefObject<T | null>) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let frame = 0;

    const update = () => {
      const rect = element.getBoundingClientRect();
      const vh = window.innerHeight;
      const value = (vh - rect.top) / (vh + rect.height);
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
  }, [ref]);
}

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

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, visible } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-[opacity,transform,filter] duration-1000 ease-out motion-reduce:transition-none ${
        visible
          ? "translate-y-0 opacity-100 blur-none"
          : "translate-y-10 opacity-0 blur-md"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function SimpleApi() {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isEditorExpanded, setIsEditorExpanded] = useState(false);
  const uid = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stageRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  useScrollVar(stageRef);
  useScrollVar(closeRef);

  const step = steps[active];

  const rendered = useMemo(
    () => step.code.replace(/\n$/, "").split("\n").map(highlight),
    [step],
  );

  /* The hidden copy column must not be reachable by keyboard or screen reader */
  useEffect(() => {
    leftRef.current?.toggleAttribute("inert", isEditorExpanded);
  }, [isEditorExpanded]);

  /*
    When the editor opens, bring the whole window to the middle of the
    screen so its title bar and status bar are both visible. Escape closes it.
  */
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (!isEditorExpanded) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const center = (onlyIfOff: boolean) => {
      const element = editorRef.current;
      if (!element) return;

      const rect = element.getBoundingClientRect();
      const offset = rect.top + rect.height / 2 - window.innerHeight / 2;
      if (onlyIfOff && Math.abs(offset) < 24) return;

      window.scrollBy({ top: offset, behavior: reduce ? "auto" : "smooth" });
    };

    const first = window.setTimeout(() => center(false), 120);
    const settle = window.setTimeout(() => center(true), 820);

    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setIsEditorExpanded(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(first);
      window.clearTimeout(settle);
      window.removeEventListener("keydown", onKey);
    };
  }, [isEditorExpanded]);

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
    } catch {}
  };

  const enter = "clamp(0, calc(var(--p) * 2.2), 1)";

  return (
    <section
      aria-labelledby={`${uid}-title`}
      className={`${inter.className} ${manrope.className} relative isolate overflow-x-clip bg-[#040406] text-white antialiased selection:bg-[#1677ff]/40`}
    >
      <style>{cinematicCss}</style>

      <div
        ref={stageRef}
        className="lykos-api-stage relative isolate pt-28 pb-16 sm:pt-44 sm:pb-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[4%] left-[26%] -z-10 hidden h-[80%] w-[34%] rotate-28 bg-linear-to-t from-[#1659ff] via-[#0b3cc9]/60 to-transparent blur-[90px] lg:block"
          style={{ opacity: "clamp(.15, calc(var(--p) * 2), .85)" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[.12] mix-blend-overlay"
          style={{ backgroundImage: GRAIN }}
        />

        <div
          data-expanded={isEditorExpanded}
          className={`lykos-api-shell grid transition-[grid-template-columns,gap,padding-left,padding-right] duration-700 ${EASE} motion-reduce:transition-none lg:items-center ${
            isEditorExpanded
              ? "gap-0 lg:grid-cols-[0px_1fr] lg:gap-0"
              : "gap-16 lg:grid-cols-[500px_1fr] lg:gap-14"
          }`}
        >
          {/* Left: copy and file selection. It folds away smoothly while the editor is open. */}
          <div
            ref={leftRef}
            aria-hidden={isEditorExpanded}
            className={`grid min-w-0 transition-[grid-template-rows,opacity,transform,filter] duration-700 ${EASE} motion-reduce:transition-none ${
              isEditorExpanded
                ? "pointer-events-none grid-rows-[0fr] -translate-x-8 opacity-0 blur-sm"
                : "grid-rows-[1fr] translate-x-0 opacity-100 blur-0"
            }`}
          >
            <div className="min-h-0 overflow-hidden">
              <div className="lg:w-125">
                <Reveal className="min-w-0">
                  <Label>Module structure</Label>

                  <h3
                    id={`${uid}-title`}
                    className={`${manrope.className} mt-8 max-w-[12ch] text-balance pb-2 text-[clamp(40px,4.8vw,72px)] leading-[1.05] ${GRADIENT_TEXT}`}
                  >
                    Explore each file.
                  </h3>

                  <p className="mt-5 max-w-105 text-[18px] leading-snug tracking-[-0.02em] text-[#acafb9]">
                    Select a file to see how each part contributes to the module
                    architecture.
                  </p>

                  <div
                    role="tablist"
                    aria-label="LykosJS module files"
                    aria-orientation="vertical"
                    onKeyDown={onKeyDown}
                    className="mt-10"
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
                          className={`relative flex w-full cursor-pointer items-start gap-4 py-5 text-left transition-opacity duration-500 ${
                            selected ? "opacity-100" : "opacity-45 hover:opacity-80"
                          } ${focusRing}`}
                        >
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-0 top-0 h-px bg-[#1c1d22]"
                          />
                          <span
                            aria-hidden="true"
                            className={`absolute top-0 left-0 h-px bg-linear-to-r from-[#d4ecff] via-[#2f8cff] to-transparent transition-[width] duration-700 ${
                              selected ? "w-full" : "w-0"
                            }`}
                          />

                          <item.icon
                            size={24}
                            className={`mt-0.5 shrink-0 ${selected ? "text-[#7cc0ff]" : "text-[#9194a1]"}`}
                          />

                          <span className="min-w-0 flex-1">
                            <span className="block text-lg leading-snug font-medium tracking-[-0.02em] sm:text-[20px]">
                              {item.title}
                            </span>
                            <span className="mt-1 block font-mono text-xs text-[#7cc0ff]">
                              {item.file}
                            </span>
                            <span
                              className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                                selected
                                  ? "grid-rows-[1fr] opacity-100"
                                  : "grid-rows-[0fr] opacity-0"
                              }`}
                            >
                              <span className="overflow-hidden">
                                <span className="block pt-3 text-[15px] leading-6 tracking-[-0.01em] text-[#9194a1]">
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
                    className={`group relative isolate mt-8 inline-flex h-14 items-center gap-2 overflow-hidden rounded-[18px] border border-white bg-white px-6 text-[16px] font-semibold text-black transition-colors duration-500 hover:border-white hover:text-white ${focusRing}`}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 scale-x-0 rounded-[inherit] bg-black transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100"
                    />

                    <span className="relative">Explore the docs</span>

                    <FiArrowRight
                      size={16}
                      className="relative transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-1.5"
                    />

                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-y-full left-[-35%] w-[25%] rotate-25 bg-white/15 blur-md transition-transform duration-1000 ease-out group-hover:translate-x-[600%]"
                    />
                  </Link>
                </Reveal>
              </div>
            </div>
          </div>

          <div
            className={`min-w-0 transition-[width] duration-700 ${EASE} motion-reduce:transition-none lg:relative ${
              isEditorExpanded ? "lg:w-full" : "lg:w-[calc(100vw-50%)]"
            }`}
          >
            <div
              className={`relative w-full transition-[width] duration-700 ${EASE} motion-reduce:transition-none ${
                isEditorExpanded ? "lg:w-full" : "lg:w-310"
              } lg:max-w-none`}
              style={
                isEditorExpanded
                  ? { transform: "none", opacity: 1 }
                  : {
                      transform: `translateX(calc((1 - ${enter}) * 14%))`,
                      opacity: "clamp(0, calc(var(--p) * 3), 1)",
                    }
              }
            >
              <div
                ref={editorRef}
                className={`relative rounded-[28px] bg-[#0d0d0f] p-3 ring-1 ring-white/15 shadow-[0_50px_140px_-20px_rgba(0,0,0,.95),0_0_120px_-20px_rgba(22,119,255,.45)] transition-[border-radius,padding] duration-700 ${EASE} motion-reduce:transition-none lg:p-3.5 ${
                  isEditorExpanded
                    ? "lg:rounded-[44px]"
                    : "lg:rounded-l-[44px] lg:rounded-r-none lg:pr-0"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-16 top-0 h-px bg-linear-to-r from-transparent via-[#7cc0ff] to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-1/4 -top-px h-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(40,125,255,.35),transparent_70%)]"
                />

                <div
                  className={`flex flex-col overflow-hidden rounded-[18px] bg-[#141416] transition-[height,border-radius] duration-700 ${EASE} motion-reduce:transition-none ${
                    isEditorExpanded
                      ? "h-[min(780px,calc(100svh-6rem))] min-h-105 lg:rounded-4xl"
                      : "h-160 sm:h-180 lg:rounded-l-4xl lg:rounded-r-none"
                  }`}
                >
                  <div className="relative flex h-11 shrink-0 items-center border-b border-white/6 px-5">
                    <span
                      aria-hidden="true"
                      className="flex items-center gap-2"
                    >
                      <span className="size-3 rounded-full bg-[#FF5F57]" />
                      <span className="size-3 rounded-full bg-[#FEBC2E]" />
                      <span className="size-3 rounded-full bg-[#28C840]" />
                    </span>
                    <span className="pointer-events-none absolute inset-x-0 text-center font-mono text-xs text-white/40">
                      {step.file}
                    </span>
                  </div>

                  <div className="flex min-h-0 flex-1">
                    <div
                      aria-hidden="true"
                      className="hidden w-14 shrink-0 flex-col items-center gap-6 border-r border-white/6 bg-[#0f0f11] pt-5 text-white/35 sm:flex"
                    >
                      <LuFiles size={22} className="text-white" />
                      <LuSearch size={22} />
                      <LuGitBranch size={22} />
                    </div>

                    <div className="hidden w-57.5 shrink-0 flex-col border-r border-white/6 bg-[#111113] py-4 lg:flex">
                      <span className="flex items-center gap-2 px-5 pb-3 text-[13px] font-semibold text-white/70">
                        <LuFolder
                          size={15}
                          className="text-[#7cc0ff]"
                          aria-hidden="true"
                        />
                        users
                      </span>
                      {steps.map((item, index) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => select(index)}
                          aria-current={index === active}
                          className={`flex w-full cursor-pointer items-center gap-2.5 py-2 pr-4 pl-9 text-left font-mono text-[13px] transition-colors duration-200 ${focusRing} ${
                            index === active
                              ? "bg-white/[0.07] text-white"
                              : "text-white/45 hover:bg-white/4 hover:text-white/80"
                          }`}
                        >
                          <SiTypescript
                            size={13}
                            className="shrink-0 text-[#7cc0ff]"
                            aria-hidden="true"
                          />
                          <span className="truncate">{item.file}</span>
                        </button>
                      ))}
                    </div>

                    <div className="relative flex min-w-0 flex-1 flex-col">
                      <span
                        key={step.id}
                        aria-hidden="true"
                        className="lykos-api-scan pointer-events-none absolute inset-x-0 z-10 h-px bg-[#d4ecff] shadow-[0_0_28px_6px_#1677ff]"
                      />

                      <div className="flex h-12 shrink-0 items-stretch border-b border-white/6 pr-3">
                        <div className="flex min-w-0 flex-1 overflow-x-auto">
                          {steps.map((item, index) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => select(index)}
                              aria-current={index === active}
                              className={`relative flex shrink-0 cursor-pointer items-center gap-2 px-5 font-mono text-[13px] transition-colors duration-200 ${focusRing} ${
                                index === active
                                  ? "bg-[#18181b] text-white"
                                  : "text-white/40 hover:text-white/75"
                              }`}
                            >
                              <SiTypescript
                                size={12}
                                className="text-[#7cc0ff]"
                                aria-hidden="true"
                              />
                              {item.file}
                              {index === active && (
                                <span
                                  aria-hidden="true"
                                  className="absolute inset-x-0 bottom-0 h-px bg-[#4fa3ff] shadow-[0_0_10px_#1677ff]"
                                />
                              )}
                            </button>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={copy}
                          aria-label={copied ? "Copied" : "Copy code"}
                          className={`my-auto ml-3 inline-flex h-8 shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 text-xs font-semibold transition-colors duration-200 ${
                            copied
                              ? "bg-white text-black"
                              : "bg-white/8 text-white/75 hover:bg-white/16"
                          } ${focusRing}`}
                        >
                          {copied ? (
                            <FiCheck size={14} />
                          ) : (
                            <FiCopy size={13} />
                          )}
                          {copied ? "Copied" : "Copy"}
                        </button>
                      </div>

                      <div className="flex h-9 shrink-0 items-center gap-2 px-6 text-xs text-white/35">
                        <LuFolder size={13} aria-hidden="true" />
                        <span>users /</span>
                        <SiTypescript
                          size={12}
                          className="text-[#7cc0ff]"
                          aria-hidden="true"
                        />
                        <span className="truncate font-mono text-white/60">
                          {step.file}
                        </span>
                      </div>

                      <figure
                        role="tabpanel"
                        id={`${uid}-panel`}
                        aria-labelledby={`${uid}-tab-${step.id}`}
                        tabIndex={0}
                        onClick={(event) => {
                          if ((event.target as HTMLElement).closest("button"))
                            return;

                          setIsEditorExpanded((current) => !current);
                        }}
                        onKeyDown={(event) => {
                          if (
                            event.target === event.currentTarget &&
                            (event.key === "Enter" || event.key === " ")
                          ) {
                            event.preventDefault();
                            setIsEditorExpanded((current) => !current);
                          }
                        }}
                        aria-label={`Code editor. ${isEditorExpanded ? "Click to exit focus mode" : "Click to expand editor"}`}
                        className={`m-0 flex min-h-0 flex-1 ${
                          isEditorExpanded
                            ? "cursor-zoom-out"
                            : "cursor-zoom-in"
                        }`}
                      >
                        <pre
                          key={step.id}
                          tabIndex={0}
                          className={`m-0 min-h-0 flex-1 overflow-auto py-3 font-mono text-[13px] leading-6.5 sm:text-[15px] sm:leading-7.5 ${focusRing}`}
                        >
                          <code className="block min-w-max">
                            {rendered.map((nodes, index) => (
                              <span
                                key={`${step.id}-${index}`}
                                className="flex min-h-6.5 items-center pr-10 sm:min-h-7.5"
                              >
                                <span className="w-14 shrink-0 pr-5 text-right text-white/25 select-none sm:w-16 sm:pr-6">
                                  {index + 1}
                                </span>
                                <span className="whitespace-pre text-white/85">
                                  {nodes.length ? nodes : " "}
                                </span>
                              </span>
                            ))}
                          </code>
                        </pre>
                      </figure>
                    </div>
                  </div>

                  <div className="flex h-9 shrink-0 items-center gap-3 bg-[linear-gradient(90deg,#0a3bd0,#1659ff)] px-4 text-xs text-white/90">
                    <SiTypescript size={13} aria-hidden="true" />
                    <p className="m-0 truncate">{step.note}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-24 max-w-304 px-6 text-center sm:mt-32 sm:px-8">
          <Label>Request lifecycle</Label>

          <ol
            aria-label="Request flow"
            className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-4 sm:gap-x-6"
          >
            {flow.map((node, index) => (
              <li key={node} className="flex items-center gap-3 sm:gap-6">
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className={`relative h-px w-4 overflow-hidden sm:w-20 ${
                      step.lit[index] ? "bg-[#4fb4ff]/60" : "bg-white/15"
                    }`}
                  >
                    {step.lit[index] && (
                      <span className="lykos-api-pulse absolute inset-y-0 left-0 w-1/2 bg-linear-to-r from-transparent via-white to-transparent" />
                    )}
                  </span>
                )}
                <span
                  className={`${manrope.className} text-lg transition-[color,text-shadow] duration-700 sm:text-3xl ${
                    step.lit[index]
                      ? "text-white [text-shadow:0_0_18px_#1677ff,0_0_42px_#0047d6]"
                      : "text-white/25"
                  }`}
                >
                  {node}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}