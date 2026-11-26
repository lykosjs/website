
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

/* ===========================================================
   SimpleApiSection.tsx
   Simple API, Powerful Structure

   Natural scrolling, simple file tabs and a clean code preview.
   No sticky scenes, scroll tracking or complex animations.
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
  "text-main-color",
  "text-main-color",
  "text-main-color/80",
  "text-main-color",
  "text-main-color",
];

function highlight(line: string): ReactNode[] {
  const output: ReactNode[] = [];
  let last = 0;

  for (const match of line.matchAll(TOKEN)) {
    const index = match.index ?? 0;

    if (index > last) {
      output.push(line.slice(last, index));
    }

    const group = match.findIndex(
      (value, i) => i > 0 && value !== undefined,
    );

    output.push(
      <span key={index} className={TOKEN_CLASS[group]}>
        {match[0]}
      </span>,
    );

    last = index + match[0].length;
  }

  if (last < line.length) {
    output.push(line.slice(last));
  }

  return output;
}

const rangeLabel = (ranges: Range[]) =>
  `Lines ${ranges
    .map(([start, end]) =>
      start === end ? `${start}` : `${start}–${end}`,
    )
    .join(", ")}`;

/* ---------- Helpers ---------- */

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-main-color";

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

  const focusSet = useMemo(() => {
    const lines = new Set<number>();

    step.focus.forEach(([start, end]) => {
      for (let line = start; line <= end; line++) {
        lines.add(line);
      }
    });

    return lines;
  }, [step]);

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
      className="overflow-x-clip border-t border-main-color/15 bg-[#020817] font-sans text-white antialiased [&_a]:text-inherit [&_a]:no-underline"
    >
    
      {/* Architecture section */}
      <div className="border-y border-main-color/15 bg-[#030b1b]">
        <div className="mx-auto max-w-[1240px] px-6 py-20 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            {/* File navigation */}
            <div>
              <Reveal>
                <div className="mb-8">
                  <span className="text-xs font-semibold tracking-[0.18em] text-main-color uppercase">
                    Module structure
                  </span>

                  <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                    Explore each file.
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-white/50">
                    Select a file to see how each part contributes to the
                    module architecture.
                  </p>
                </div>
              </Reveal>

              <div
                role="tablist"
                aria-label="LykosJS module files"
                aria-orientation="vertical"
                onKeyDown={onKeyDown}
                className="border-y border-main-color/15"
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
                      className={`group relative flex w-full cursor-pointer items-start gap-4 border-b border-main-color/10 px-3 py-5 text-left transition-colors duration-300 last:border-b-0 hover:bg-white/[0.025] ${focusRing}`}
                    >
                      <span
                        className={`mt-0.5 grid size-11 shrink-0 place-items-center rounded-lg border transition-colors duration-300 ${
                          selected
                            ? "border-main-color bg-main-color text-[#04122b]"
                            : "border-main-color/20 text-main-color group-hover:border-sky-300 group-hover:text-sky-300"
                        }`}
                      >
                        <item.icon size={20} />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span
                          className={`block text-base font-semibold transition-colors duration-300 ${
                            selected
                              ? "text-white"
                              : "text-white/65 group-hover:text-white"
                          }`}
                        >
                          {item.title}
                        </span>

                        <span
                          className={`mt-1 block font-mono text-xs ${
                            selected ? "text-main-color" : "text-white/35"
                          }`}
                        >
                          {item.file}
                        </span>

                        <span
                          className={`grid transition-[grid-template-rows,opacity] duration-300 ${
                            selected
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <span className="overflow-hidden">
                            <span className="block pt-3 text-sm leading-6 text-white/50">
                              {item.text}
                            </span>
                          </span>
                        </span>
                      </span>

                      <FiArrowRight
                        size={16}
                        className={`mt-2 shrink-0 transition-all duration-300 ${
                          selected
                            ? "translate-x-0 text-main-color opacity-100"
                            : "-translate-x-1 text-white/25 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <Reveal>
                <div className="mt-8">
                  <Link
                    href="/docs"
                    className={`group inline-flex h-11 items-center gap-2 rounded-lg border border-main-color/25 px-5 text-sm font-semibold text-white transition-colors duration-300 hover:border-sky-300 hover:text-sky-300 ${focusRing}`}
                  >
                    Explore the docs
                    <FiArrowRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Code preview */}
            <div className="min-w-0">
              <Reveal>
                {/* Request flow */}
                <div className="mb-5">
                  <span className="mb-3 block text-xs font-semibold tracking-[0.15em] text-white/40 uppercase">
                    Request lifecycle
                  </span>

                  <ol
                    aria-label="Request flow"
                    className="m-0 flex list-none flex-wrap items-center gap-2 p-0"
                  >
                    {flow.map((node, index) => (
                      <li
                        key={node}
                        className="flex items-center gap-2"
                      >
                        {index > 0 && (
                          <span
                            className={`h-px w-3 sm:w-5 ${
                              step.lit[index]
                                ? "bg-main-color"
                                : "bg-main-color/20"
                            }`}
                            aria-hidden="true"
                          />
                        )}

                        <span
                          className={`rounded-md border px-2.5 py-1.5 text-[11px] font-medium transition-colors duration-300 sm:px-3 sm:text-xs ${
                            step.lit[index]
                              ? "border-main-color/40 bg-main-color/10 text-main-color"
                              : "border-main-color/15 text-white/40"
                          }`}
                        >
                          {node}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Code window */}
                <figure
                  role="tabpanel"
                  id={`${uid}-panel`}
                  aria-labelledby={`${uid}-tab-${step.id}`}
                  className="m-0 flex min-w-0 flex-col overflow-hidden rounded-xl border border-main-color/20 bg-[#020817]"
                >
                  <figcaption className="flex min-h-14 items-center justify-between gap-3 border-b border-main-color/15 bg-white/[0.025] px-4">
                    <span className="flex min-w-0 items-center gap-2.5 text-sm">
                      <LuFolder
                        size={16}
                        className="shrink-0 text-main-color"
                        aria-hidden="true"
                      />

                      <span className="hidden text-white/35 sm:inline">
                        users /
                      </span>

                      <SiTypescript
                        size={14}
                        className="shrink-0 text-main-color"
                        aria-hidden="true"
                      />

                      <span className="truncate font-mono font-medium text-white/85">
                        {step.file}
                      </span>
                    </span>

                    <button
                      type="button"
                      onClick={copy}
                      aria-label={copied ? "Copied" : "Copy code"}
                      className={`inline-flex h-8 shrink-0 cursor-pointer items-center gap-2 rounded-md border px-3 text-xs font-semibold transition-colors duration-200 ${
                        copied
                          ? "border-main-color bg-main-color text-[#04122b]"
                          : "border-main-color/20 text-white/65 hover:border-sky-300 hover:bg-sky-300 hover:text-[#04122b]"
                      } ${focusRing}`}
                    >
                      {copied ? <FiCheck size={14} /> : <FiCopy size={13} />}
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </figcaption>

                  <pre
                    tabIndex={0}
                    className={`m-0 max-h-[520px] min-h-[380px] overflow-auto py-4 font-mono text-[12px] leading-[22px] sm:text-[13px] ${focusRing}`}
                  >
                    <code className="block min-w-max">
                      {rendered.map((nodes, index) => (
                        <span
                          key={`${step.id}-${index}`}
                          className={`flex min-h-[22px] items-center pr-6 ${
                            focusSet.has(index + 1)
                              ? "bg-main-color/[0.09] shadow-[inset_2px_0_0_var(--color-main-color)]"
                              : "opacity-45"
                          }`}
                        >
                          <span className="w-12 shrink-0 pr-4 text-right text-white/25 select-none">
                            {index + 1}
                          </span>

                          <span className="whitespace-pre text-white/80">
                            {nodes.length ? nodes : " "}
                          </span>
                        </span>
                      ))}
                    </code>
                  </pre>

                  <div className="flex flex-wrap items-start gap-3 border-t border-main-color/15 bg-white/[0.02] px-4 py-4 sm:px-5">
                    <span className="shrink-0 rounded-md bg-main-color/10 px-2.5 py-1 font-mono text-xs text-main-color">
                      {rangeLabel(step.focus)}
                    </span>

                    <p className="m-0 text-xs leading-6 text-white/50">
                      {step.note}
                    </p>
                  </div>
                </figure>
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      {/* Closing note */}
      <div className="mx-auto max-w-[1240px] px-6 py-20 sm:py-24">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 rounded-xl border border-main-color/15 bg-white/[0.02] p-7 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold tracking-[0.18em] text-main-color uppercase">
                Built around clear responsibilities
              </span>

              <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                One module. Four focused files.
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/50">
                Keep routing, request handling, business logic and dependency
                wiring separate, while bringing them together through a
                consistent module structure.
              </p>
            </div>

            <Link
              href="/docs"
              className={`group inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-main-color px-5 text-sm font-semibold text-[#04122b] transition-colors duration-300 hover:bg-sky-200 ${focusRing}`}
            >
              Read the documentation
              <FiArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
