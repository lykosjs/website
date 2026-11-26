"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import type { IconType } from "react-icons";
import { FaCookieBite } from "react-icons/fa6";
import {
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiImage,
  FiKey,
  FiPackage,
} from "react-icons/fi";
import { SiTypescript } from "react-icons/si";

/* ===========================================================
   Ecosystem.tsx
   Same visual language as SimpleApiSection: packages on the
   left, a code window on the right. Pick a feature to light up
   its lines. No scroll tracking or complex animations.
   =========================================================== */

type Range = [number, number];
type Highlight = { text: string; focus: Range[] };

type Library = {
  id: string;
  name: string;
  packageName: string;
  description: string;
  icon: IconType;
  category: string;
  installCommand: string;
  highlights: Highlight[];
  codeFile: string;
  code: string;
};

const GITHUB = "https://github.com/lykosjs/lykos";
const LINE_HEIGHT = 22;

const libraries: Library[] = [
  {
    id: "jwt",
    name: "JWT",
    packageName: "@lykosjs/jwt",
    description:
      "A lightweight JWT integration for token signing, verification and secure authentication in LykosJS applications.",
    icon: FiKey,
    category: "Authentication",
    installCommand: "bun add @lykosjs/jwt",
    highlights: [
      {
        text: "Separate access and refresh tokens",
        focus: [
          [4, 5],
          [10, 10],
        ],
      },
      { text: "Refresh token rotation in one call", focus: [[16, 17]] },
      {
        text: "Algorithm pinning, issuer and audience checks",
        focus: [
          [6, 6],
          [12, 14],
        ],
      },
    ],
    codeFile: "token.ts",
    code: `import { JwtManager, extractBearerToken } from "@lykosjs/jwt";

const jwt = new JwtManager<{ id: number }>({
  accessToken: { secret: process.env.ACCESS_SECRET!, expiresIn: "15m" },
  refreshToken: { secret: process.env.REFRESH_SECRET!, expiresIn: "30d" },
  issuer: "my-app",
});

// Login: issue a token pair
const { accessToken, refreshToken } = jwt.signPair({ id: 1 });

// Protect a route: returns the payload or throws HttpError(401)
const token = extractBearerToken(ctx.request.headers.get("authorization"));
const user = jwt.assertAccessToken(token);

// Refresh: returns a brand new pair
const next = jwt.refresh(refreshToken);`,
  },
  {
    id: "cookie",
    name: "Cookie",
    packageName: "@lykosjs/cookie",
    description:
      "A simple cookie utility for parsing, setting and managing HTTP cookies with a developer-friendly API.",
    icon: FaCookieBite,
    category: "HTTP Utilities",
    installCommand: "bun add @lykosjs/cookie",
    highlights: [
      {
        text: "Secure defaults: HttpOnly, Secure, SameSite=Lax",
        focus: [[10, 11]],
      },
      {
        text: "Signed cookies with HMAC-SHA256",
        focus: [
          [3, 5],
          [13, 15],
        ],
      },
      {
        text: "Applies Set-Cookie headers to any Response",
        focus: [[17, 18]],
      },
    ],
    codeFile: "cookies.ts",
    code: `import { CookieManager } from "@lykosjs/cookie";

const cookies = CookieManager.fromRequest(ctx.request, {
  secrets: [process.env.COOKIE_SECRET!],
});

// Read
const theme = cookies.get("theme");

// Write a plain cookie
cookies.set("theme", "dark", { maxAge: 3600 });

// Write a signed cookie, then verify it later
cookies.setSigned("session", "session-id", { path: "/" });
const sessionId = cookies.getSigned("session");

// Attach the Set-Cookie headers to the response
return cookies.applyTo(reply.send({ ok: true }));`,
  },
  {
    id: "cloudinary",
    name: "Cloudinary",
    packageName: "@lykosjs/cloudinary",
    description:
      "A type-safe Cloudinary integration for uploading, managing and deleting images, files and videos.",
    icon: FiImage,
    category: "Media Management",
    installCommand: "bun add @lykosjs/cloudinary",
    highlights: [
      {
        text: "Type detected from the file's real bytes",
        focus: [
          [6, 7],
          [9, 9],
        ],
      },
      { text: "Size limits checked before any upload starts", focus: [[8, 8]] },
      {
        text: "Batch uploads with automatic cleanup on failure",
        focus: [[20, 21]],
      },
    ],
    codeFile: "cloudinary.ts",
    code: `import { CloudinaryManager } from "@lykosjs/cloudinary";

// Reads CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET
const cloudinary = CloudinaryManager.fromEnv();

// Upload an image (validated by size and real content type)
const image = await cloudinary.images.uploadImage(file, "avatars", {
  maxFileSize: 2 * 1024 * 1024,
  allowedTypes: ["image/jpeg", "image/png", "image/webp"],
});

// Build a resized delivery URL
const thumb = cloudinary.images.url(image.publicId, {
  width: 200,
  height: 200,
  crop: "fill",
  format: "auto",
});

// Delete it
await cloudinary.images.destroyImage(image.publicId);`,
  },
];

const perks = [
  {
    icon: FiPackage,
    title: "Built to work together",
    text: "Focused tools with a consistent developer experience.",
  },
  {
    icon: FiCheck,
    title: "Type-safe by design",
    text: "Practical APIs designed for real backend applications.",
  },
];

/* ---------- Syntax highlighting ---------- */

const TOKEN =
  /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(import|from|const|new|return|await|async|export|type|true|false|null|undefined|this)\b|\b(\d+)\b|\b([A-Za-z_$][\w$]*)(?=\s*[(<])|\b([A-Z][A-Za-z0-9_$]*)\b/g;

const TOKEN_CLASS = [
  "",
  "text-slate-500 italic",
  "text-main-color",
  "text-main-color",
  "text-main-color",
  "text-main-color/80",
  "text-main-color",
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

export default function LykosEcosystem() {
  const [active, setActive] = useState(0);
  const [hl, setHl] = useState(0);
  const [copied, setCopied] = useState<"install" | "code" | null>(null);

  const uid = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const preRef = useRef<HTMLPreElement>(null);

  const lib = libraries[active];
  const current = lib.highlights[hl];

  const rendered = useMemo(() => lib.code.split("\n").map(highlight), [lib]);

  const focusSet = useMemo(() => {
    const lines = new Set<number>();
    current.focus.forEach(([start, end]) => {
      for (let line = start; line <= end; line++) lines.add(line);
    });
    return lines;
  }, [current]);

  /* Scroll the code to the highlighted lines */
  useEffect(() => {
    const pre = preRef.current;
    if (!pre) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    pre.scrollTo({
      top: Math.max(0, (current.focus[0][0] - 3) * LINE_HEIGHT),
      behavior: reduce ? "auto" : "smooth",
    });
  }, [current]);

  const select = (index: number) => {
    setActive(index);
    setHl(0);
    setCopied(null);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"];
    if (!keys.includes(event.key)) return;

    event.preventDefault();
    const direction =
      event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1;
    const next = (active + direction + libraries.length) % libraries.length;

    select(next);
    tabRefs.current[next]?.focus();
  };

  const copy = async (text: string, kind: "install" | "code") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 1600);
    } catch {
      // Clipboard unavailable.
    }
  };

  return (
    <section
      id="ecosystem"
      aria-labelledby={`${uid}-title`}
      className="overflow-x-clip bg-[#03020c] font-sans text-white antialiased [&_a]:text-inherit [&_a]:no-underline"
    >
      {/* Heading */}
      <div className="mx-auto max-w-[1240px] px-6 pt-20 pb-10 sm:pt-24 sm:pb-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold tracking-[0.18em] text-main-color uppercase">
                The LykosJS ecosystem
              </span>

              <h2
                id={`${uid}-title`}
                className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl"
              >
                More than a framework. An ecosystem.
              </h2>

              <p className="mt-3 text-sm leading-7 text-white/50">
                Independent packages. Powerful integrations. Everything you need
                to extend your LykosJS applications.
              </p>
            </div>

            <ul className="m-0 w-full list-none border-y border-main-color/15 p-0 lg:max-w-[400px]">
              {perks.map((perk) => (
                <li
                  key={perk.title}
                  className="flex items-center gap-4 border-b border-main-color/10 py-4 last:border-b-0"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-main-color/20 text-main-color">
                    <perk.icon size={18} aria-hidden="true" />
                  </span>

                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white/90">
                      {perk.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-5 text-white/50">
                      {perk.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      {/* Explorer */}
      <div>
        <div className="mx-auto max-w-[1240px] px-6 py-12 sm:py-16">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            {/* Package navigation */}
            <div>
              <Reveal>
                <div className="mb-8">
                  <span className="text-xs font-semibold tracking-[0.18em] text-main-color uppercase">
                    Packages
                  </span>

                  <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                    Pick a package.
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-white/50">
                    Select a package, then a feature, to see exactly where it
                    lives in the code.
                  </p>
                </div>
              </Reveal>

              <div
                role="tablist"
                aria-label="LykosJS packages"
                aria-orientation="vertical"
                onKeyDown={onKeyDown}
                className="border-y border-main-color/15"
              >
                {libraries.map((item, index) => {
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
                        <item.icon size={20} aria-hidden="true" />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span
                          className={`block text-base font-semibold transition-colors duration-300 ${
                            selected
                              ? "text-white"
                              : "text-white/65 group-hover:text-white"
                          }`}
                        >
                          {item.name}
                        </span>

                        <span
                          className={`mt-1 block truncate font-mono text-xs ${
                            selected ? "text-main-color" : "text-white/35"
                          }`}
                        >
                          {item.packageName}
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
                              {item.description}
                            </span>
                          </span>
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <Reveal>
                <div className="mt-8">
                  <a
                    href={`https://www.npmjs.com/package/${lib.packageName}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group inline-flex h-11 items-center gap-2 rounded-lg border border-main-color/25 px-5 text-sm font-semibold text-white transition-colors duration-300 hover:border-sky-300 hover:text-sky-300 ${focusRing}`}
                  >
                    Explore {lib.name} package
                    <FiArrowUpRight
                      size={15}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Code window */}
            <div className="min-w-0">
              <Reveal>
                <figure
                  role="tabpanel"
                  id={`${uid}-panel`}
                  aria-labelledby={`${uid}-tab-${lib.id}`}
                  className="m-0 flex min-w-0 flex-col overflow-hidden rounded-xl border border-main-color/20 bg-[#020817]"
                >
                  <figcaption className="flex min-h-14 items-center justify-between gap-3 border-b border-main-color/15 bg-white/[0.025] px-4">
                    <span className="flex min-w-0 items-center gap-2.5 text-sm">
                      <SiTypescript
                        size={14}
                        className="shrink-0 text-main-color"
                        aria-hidden="true"
                      />

                      <span className="truncate font-mono font-medium text-white/85">
                        {lib.codeFile}
                      </span>
                    </span>

                    <button
                      type="button"
                      onClick={() => copy(lib.code, "code")}
                      aria-label={copied === "code" ? "Copied" : "Copy code"}
                      className={`inline-flex h-8 shrink-0 cursor-pointer items-center gap-2 rounded-md border px-3 text-xs font-semibold transition-colors duration-200 ${
                        copied === "code"
                          ? "border-main-color bg-main-color text-[#04122b]"
                          : "border-main-color/20 text-white/65 hover:border-sky-300 hover:bg-sky-300 hover:text-[#04122b]"
                      } ${focusRing}`}
                    >
                      {copied === "code" ? (
                        <FiCheck size={14} />
                      ) : (
                        <FiCopy size={13} />
                      )}
                      {copied === "code" ? "Copied" : "Copy"}
                    </button>
                  </figcaption>

                  <pre
                    ref={preRef}
                    tabIndex={0}
                    className={`m-0 h-[380px] overflow-auto py-4 font-mono text-[12px] leading-[22px] sm:text-[13px] ${focusRing}`}
                  >
                    <code key={lib.id} className="block min-w-max">
                      {rendered.map((nodes, index) => (
                        <span
                          key={index}
                          className={`flex min-h-[22px] items-center pr-6 transition-[opacity,background-color] duration-300 motion-reduce:transition-none ${
                            focusSet.has(index + 1)
                              ? "bg-main-color/[0.09] shadow-[inset_2px_0_0_var(--color-main-color)]"
                              : "opacity-45"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className="w-12 shrink-0 pr-4 text-right text-white/25 select-none"
                          >
                            {index + 1}
                          </span>

                          <span className="whitespace-pre text-white/80">
                            {nodes.length ? nodes : " "}
                          </span>
                        </span>
                      ))}
                    </code>
                  </pre>

                  {/* Feature picker */}
                  <ul className="m-0 list-none border-t border-main-color/15 bg-white/[0.02] p-0">
                    {lib.highlights.map((item, index) => {
                      const selected = index === hl;

                      return (
                        <li
                          key={item.text}
                          className="border-b border-main-color/10 last:border-b-0"
                        >
                          <button
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setHl(index)}
                            className={`group flex w-full cursor-pointer flex-wrap items-center gap-x-3 gap-y-1 px-4 py-3 text-left transition-colors duration-300 hover:bg-white/[0.025] sm:px-5 ${focusRing}`}
                          >
                            <span
                              className={`shrink-0 rounded-md px-2.5 py-1 font-mono text-xs transition-colors duration-300 ${
                                selected
                                  ? "bg-main-color text-[#04122b]"
                                  : "bg-main-color/10 text-main-color"
                              }`}
                            >
                              {rangeLabel(item.focus)}
                            </span>

                            <span
                              className={`text-xs leading-6 transition-colors duration-300 ${
                                selected
                                  ? "text-white"
                                  : "text-white/50 group-hover:text-white/80"
                              }`}
                            >
                              {item.text}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Install line */}
                  <div className="flex items-center justify-between gap-4 border-t border-main-color/15 px-4 py-3 sm:px-5">
                    <code className="min-w-0 truncate font-mono text-xs text-white/80">
                      <span className="mr-2 text-main-color" aria-hidden="true">
                        $
                      </span>
                      {lib.installCommand}
                    </code>

                    <button
                      type="button"
                      onClick={() => copy(lib.installCommand, "install")}
                      aria-label={
                        copied === "install" ? "Copied" : "Copy install command"
                      }
                      className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-xs font-semibold transition-colors ${
                        copied === "install"
                          ? "text-main-color"
                          : "text-white/45 hover:text-sky-300"
                      } ${focusRing}`}
                    >
                      {copied === "install" ? (
                        <FiCheck size={13} />
                      ) : (
                        <FiCopy size={13} />
                      )}
                      {copied === "install" ? "Copied" : "Install"}
                    </button>
                  </div>
                </figure>
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      {/* Closing note */}
      <div className="mx-auto max-w-[1240px] px-6 pt-10 pb-20 sm:pt-12 sm:pb-24">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 rounded-xl border border-main-color/15 bg-white/[0.02] p-7 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold tracking-[0.18em] text-main-color uppercase">
                More on the way
              </span>

              <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                The ecosystem is growing.
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/50">
                More packages and integrations are on their way. Built to make
                backend development with LykosJS even better.
              </p>
            </div>

            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className={`group inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-main-color/25 px-5 text-sm font-semibold text-white transition-colors duration-300 hover:border-sky-300 hover:text-sky-300 ${focusRing}`}
            >
              Explore on GitHub
              <FiArrowUpRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
