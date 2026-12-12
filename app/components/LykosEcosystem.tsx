"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import { Sora } from "next/font/google";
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
   Cinematic black and blue, matching Welcome.tsx.
   =========================================================== */

const sora = Sora({ subsets: ["latin"], display: "swap" });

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
  @keyframes lykos-eco-strike {
    0%, 86%, 92%, 100% { opacity: .12; }
    88% { opacity: 1; }
    90% { opacity: .25; }
    94% { opacity: .8; }
  }
  .lykos-eco-strike { animation: lykos-eco-strike 5s linear infinite; }
  @media (prefers-reduced-motion: reduce) {
    .lykos-eco-strike { animation: none; opacity: .2; }
  }
`;

function Reveal({ children }: { children: ReactNode }) {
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

  const isFocused = (line: number) =>
    current.focus.some(([start, end]) => line >= start && line <= end);

  /* Scroll the code to the highlighted lines */
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    preRef.current?.scrollTo({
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
      className={`${sora.className} relative isolate overflow-x-clip bg-black text-white antialiased selection:bg-[#1677ff]/40`}
    >
      <style>{cinematicCss}</style>

      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,82,255,.32),transparent_30%),radial-gradient(ellipse_at_0%_55%,rgba(0,50,170,.24),transparent_40%)]" />

      <div className="mx-auto max-w-[1240px] px-6 py-28 sm:py-40">
        {/* Heading */}
        <Reveal>
          <div className="mx-auto max-w-4xl text-center">
            <span className="text-lg font-medium text-main-color">
              The LykosJS ecosystem
            </span>
            <h2
              id={`${uid}-title`}
              className="mt-6 bg-gradient-to-b from-white to-[#6f86ad] bg-clip-text pb-2 text-balance text-[clamp(40px,7vw,88px)] leading-[1.08] font-bold tracking-[-0.06em] text-transparent"
            >
              More than a framework. An ecosystem.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/55 sm:text-lg">
              Independent packages. Powerful integrations. Everything you need
              to extend your LykosJS applications.
            </p>
          </div>

          <ul className="mx-auto mt-20 grid max-w-3xl list-none gap-12 p-0 text-center sm:grid-cols-2">
            {perks.map((perk) => (
              <li key={perk.title}>
                <perk.icon
                  size={36}
                  aria-hidden="true"
                  className="mx-auto text-main-color drop-shadow-[0_0_16px_#1677ff]"
                />
                <p className="mt-5 text-xl font-semibold tracking-tight">
                  {perk.title}
                </p>
                <p className="mt-2 text-sm leading-7 text-white/50">
                  {perk.text}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Package picker */}
        <div className="mt-36 text-center">
          <Reveal>
            <span className="text-lg font-medium text-main-color">
              Packages
            </span>
            <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Pick a package.
            </h3>
            <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-white/55">
              Select a package, then a feature, to see exactly where it lives in
              the code.
            </p>
          </Reveal>

          <div
            role="tablist"
            aria-label="LykosJS packages"
            onKeyDown={onKeyDown}
            className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-4 sm:gap-x-20"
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
                  className={`relative flex cursor-pointer items-center gap-3 pb-4 text-2xl font-semibold tracking-tight transition-[color,text-shadow] duration-500 sm:text-4xl ${
                    selected
                      ? "text-white [text-shadow:0_0_20px_#1677ff,0_0_48px_#0047d6]"
                      : "text-white/25 hover:text-white/70"
                  } ${focusRing}`}
                >
                  <item.icon size={26} aria-hidden="true" />
                  {item.name}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#bfe3ff] to-transparent shadow-[0_0_18px_3px_#1677ff] transition-transform duration-700 ${
                      selected ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          id={`${uid}-panel`}
          aria-labelledby={`${uid}-tab-${lib.id}`}
          className="mt-16 grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20"
        >
          {/* Package details and features */}
          <div className="min-w-0">
            <p className="font-mono text-sm text-main-color">
              {lib.packageName}
            </p>
            <p className="mt-4 text-lg leading-8 text-white/70">
              {lib.description}
            </p>

            <ul className="m-0 mt-10 list-none p-0">
              {lib.highlights.map((item, index) => {
                const selected = index === hl;

                return (
                  <li key={item.text}>
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setHl(index)}
                      className={`relative block w-full cursor-pointer py-5 text-left transition-opacity duration-500 ${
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
                      <span className="block text-base font-semibold">
                        {item.text}
                      </span>
                      <span className="mt-1.5 block font-mono text-xs text-main-color">
                        {rangeLabel(item.focus)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <a
              href={`https://www.npmjs.com/package/${lib.packageName}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-8 inline-flex items-center gap-2 text-sm font-semibold text-main-color hover:text-white ${focusRing}`}
            >
              Explore {lib.name} package
              <FiArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          {/* Code window */}
          <figure className="m-0 min-w-0 self-start overflow-hidden rounded-2xl bg-gradient-to-b from-[#061434] to-[#01040d] shadow-[0_0_0_1px_rgba(47,140,255,.22),0_30px_120px_-20px_rgba(0,82,255,.55)]">
            <figcaption className="flex min-h-16 items-center justify-between gap-3 px-5">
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
                className={`inline-flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 text-xs font-semibold transition-colors duration-300 ${
                  copied === "code"
                    ? "bg-white text-black"
                    : "bg-white/[0.07] text-white/70 hover:bg-white/[0.15]"
                } ${focusRing}`}
              >
                {copied === "code" ? <FiCheck size={14} /> : <FiCopy size={13} />}
                {copied === "code" ? "Copied" : "Copy"}
              </button>
            </figcaption>

            <pre
              ref={preRef}
              tabIndex={0}
              className={`m-0 h-[440px] overflow-auto py-4 font-mono text-[12px] leading-[22px] sm:text-[13px] ${focusRing}`}
            >
              <code key={lib.id} className="block min-w-max">
                {rendered.map((nodes, index) => (
                  <span
                    key={index}
                    className={`flex min-h-[22px] items-center pr-6 transition-opacity duration-500 ${
                      isFocused(index + 1)
                        ? "bg-gradient-to-r from-[#1677ff]/25 to-transparent shadow-[inset_2px_0_0_#4fb4ff]"
                        : "opacity-30"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="w-12 shrink-0 pr-4 text-right text-white/30 select-none"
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

            <div className="flex items-center justify-between gap-4 border-t border-white/10 px-5 py-4">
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
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-xs font-semibold text-white/60 hover:text-white ${focusRing}`}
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
        </div>
      </div>

      {/* Closing note */}
      <div className="relative isolate overflow-hidden px-6 py-40 text-center">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_100%,rgba(0,82,255,.45),transparent_65%)]" />
        <svg
          viewBox="0 0 800 400"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          className="lykos-eco-strike pointer-events-none absolute inset-0 -z-10 size-full fill-none stroke-[#8fcaff] drop-shadow-[0_0_10px_#1677ff]"
        >
          <path d="M120 0 L150 70 L118 96 L170 170 L140 196 L188 300 M150 120 L96 176 L108 214 M680 0 L648 84 L690 108 L636 196 L668 222 L610 340 M652 140 L712 188 L700 236" />
        </svg>

        <Reveal>
          <div className="mx-auto max-w-4xl">
            <span className="text-lg font-medium text-main-color">
              More on the way
            </span>
            <h3 className="mt-5 text-balance text-[clamp(38px,6vw,76px)] leading-[1.1] font-bold tracking-[-0.055em]">
              The ecosystem is growing.
            </h3>
            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-white/60 sm:text-lg">
              More packages and integrations are on their way. Built to make
              backend development with LykosJS even better.
            </p>
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className={`group mt-10 inline-flex h-[52px] items-center gap-2 rounded-full bg-white px-8 text-sm font-semibold !text-black transition-shadow duration-500 hover:shadow-[0_0_48px_rgba(47,140,255,.85)] ${focusRing}`}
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