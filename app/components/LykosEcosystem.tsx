"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode, RefObject } from "react";
import Link from "next/link";
import { Inter, Manrope } from "next/font/google";
import type { IconType } from "react-icons";
import { FaCookieBite } from "react-icons/fa6";
import {
  FiAlertTriangle,
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiImage,
  FiKey,
  FiPackage,
  FiX,
} from "react-icons/fi";
import {
  LuBookOpenCheck,
  LuFileJson,
  LuLock,
  LuScanSearch,
} from "react-icons/lu";
import { SiOpenapiinitiative, SiTypescript } from "react-icons/si";
import Label from "./Label";
import { Reveal } from "./welcome/Reveal";

const inter = Inter({ subsets: ["latin"], display: "swap" });
const manrope = Manrope({ subsets: ["latin"], display: "swap" });

type Range = [number, number];
type Highlight = {
  text: string;
  focus: Range[];
  detail?: string;
  icon?: IconType;
};

type Library = {
  id: string;
  name: string;
  packageName: string;
  description: string;
  icon: IconType;
  category?: string;
  installCommand: string;
  highlights: Highlight[];
  codeFile: string;
  code: string;
  kind?: "openapi";
  tagline?: [string, string];
  intro?: { label: string; title: string; text: string };
  guide?: string;
};

const LINE_HEIGHT = 22;

const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E")`;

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
  {
    id: "openapi",
    name: "OpenAPI",
    packageName: "@lykosjs/openapi",
    description:
      "Describe your API once. LykosJS compares every endpoint you documented with the routes you really registered, then serves the result as OpenAPI 3.1 with Swagger UI. If the docs drift from the code, your app tells you before your users do.",
    icon: SiOpenapiinitiative,
    installCommand: "bun add @lykosjs/openapi",
    kind: "openapi",
    tagline: ["OpenAPI.", "No lies. No drift."],
    intro: {
      label: "What it checks",
      title: "Docs that cannot lie.",
      text: "Four guarantees that keep your documentation honest.",
    },
    guide: "/docs/openapi",
    highlights: [
      {
        text: "Checked against real routes",
        detail: "Every documented endpoint must match a registered one.",
        icon: LuScanSearch,
        focus: [
          [9, 9],
          [14, 14],
        ],
      },
      {
        text: "OpenAPI 3.1",
        detail: "One config call. A clean, deterministic document.",
        icon: LuFileJson,
        focus: [[1, 2]],
      },
      {
        text: "Swagger UI, bundled",
        detail: "Served from your own server. No CDN, no inline scripts.",
        icon: LuBookOpenCheck,
        focus: [[21, 21]],
      },
      {
        text: "Strict by default",
        detail: "Typos and unknown rules fail loudly, never silently.",
        icon: LuLock,
        focus: [
          [3, 5],
          [15, 15],
        ],
      },
    ],
    codeFile: "openapi.ts",
    code: "",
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

type CodeLine = {
  text: string;
  squiggle?: string;
  note?: string;
};

const buildCode = (drifted: boolean): CodeLine[] => [
  { text: "const openapi = new OpenAPIManager({" },
  { text: "  info: { title: 'Orders API', version: '1.0.0' }," },
  { text: "  securitySchemes: {" },
  { text: "    BearerAuth: { type: 'http', scheme: 'bearer' }," },
  { text: "  }," },
  { text: "  routes: {" },
  { text: "    listOrders: {" },
  { text: "      method: 'GET'," },
  { text: "      path: '/orders'," },
  { text: "      response: { 200: { description: 'Orders list' } }," },
  { text: "    }," },
  { text: "    getOrder: {" },
  { text: "      method: 'GET'," },
  drifted
    ? {
        text: "      path: '/orders/:orderId',",
        squiggle: "'/orders/:orderId'",
        note: "not registered",
      }
    : { text: "      path: '/orders/:id'," },
  { text: "      security: ['BearerAuth']," },
  { text: "      response: { 200: { description: 'Order found' } }," },
  { text: "    }," },
  { text: "  }," },
  { text: "})" },
  { text: "" },
  { text: "openapi.setup(app)" },
];

const TOKEN =
  /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(import|from|const|new|return|await|async|export|type|true|false|null|undefined|this)\b|\b(\d+)\b|\b([A-Za-z_$][\w$]*)(?=\s*[(<])|\b([A-Z][A-Za-z0-9_$]*)\b/g;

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

function renderLine(line: CodeLine): ReactNode {
  if (!line.text) return " ";

  if (line.squiggle) {
    const at = line.text.indexOf(line.squiggle);

    if (at >= 0) {
      return (
        <>
          {highlight(line.text.slice(0, at))}
          <span className="text-rose-200 underline decoration-rose-500 decoration-wavy decoration-[1.5px] underline-offset-4">
            {line.squiggle}
          </span>
          {highlight(line.text.slice(at + line.squiggle.length))}
        </>
      );
    }
  }

  return highlight(line.text);
}

const rangeLabel = (ranges: Range[]) =>
  `Lines ${ranges
    .map(([start, end]) => (start === end ? `${start}` : `${start}–${end}`))
    .join(", ")}`;

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#cc9166]";

const gradientText =
  "bg-gradient-to-b from-white via-[#9fd0ff] to-[#3d8dff] bg-clip-text text-transparent";

const PANEL =
  "group relative isolate overflow-hidden rounded-[20px] border border-white/10 bg-[linear-gradient(145deg,#19191c_0%,#101013_48%,#08080a_100%)] shadow-[0_22px_55px_rgba(0,0,0,.7)] transition-[transform,border-color,box-shadow,opacity] duration-500 ease-out";

const cinematicCss = `
  @keyframes lykos-drift-a {
    0%, 100% { transform: translate3d(-6%, 0, 0) scale(1); }
    50%      { transform: translate3d(8%, -6%, 0) scale(1.18); }
  }
  @keyframes lykos-drift-b {
    0%, 100% { transform: translate3d(6%, 4%, 0) scale(1.1); }
    50%      { transform: translate3d(-8%, -4%, 0) scale(.92); }
  }
  @keyframes lykos-halo {
    0%, 100% { opacity: .75; }
    50%      { opacity: 1; }
  }
  @keyframes lykos-eco-strike {
    0%, 86%, 92%, 100% { opacity: .12; }
    88% { opacity: 1; }
    90% { opacity: .25; }
    94% { opacity: .8; }
  }
  @keyframes lykos-eco-shake {
    0%, 100% { transform: translateX(0); }
    20% { transform: translateX(-9px); }
    40% { transform: translateX(7px); }
    60% { transform: translateX(-4px); }
    80% { transform: translateX(2px); }
  }
  .lykos-drift-a { animation: lykos-drift-a 16s ease-in-out infinite; }
  .lykos-drift-b { animation: lykos-drift-b 19s ease-in-out infinite; }
  .lykos-halo { animation: lykos-halo 6s ease-in-out infinite; }
  .lykos-eco-strike { animation: lykos-eco-strike 5s linear infinite; }
  .lykos-eco-shake { animation: lykos-eco-shake .45s ease-out; }

  @media (prefers-reduced-motion: reduce) {
    .lykos-drift-a, .lykos-drift-b, .lykos-halo, .lykos-eco-shake { animation: none; }
    .lykos-eco-strike { animation: none; opacity: .2; }
    .lykos-pop, .lykos-horizon { --p: 1 !important; }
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
      sparks = Array.from({ length: width < 640 ? 30 : 60 }, () => spawn(true));
    };

    const makeArc = () => {
      let x = Math.random() < 0.5 ? width * 0.1 : width * 0.9;
      let y = height * (0.1 + Math.random() * 0.4);
      const points: [number, number][] = [[x, y]];
      for (let i = 0; i < 9; i++) {
        x += (Math.random() - 0.5) * 56;
        y += 10 + Math.random() * 24;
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

        const alpha = Math.max(0, spark.y / height) * 0.85;
        ctx.strokeStyle = `rgba(110, 185, 255, ${alpha})`;
        ctx.lineWidth = spark.size;
        ctx.beginPath();
        ctx.moveTo(spark.x, spark.y);
        ctx.lineTo(spark.x - spark.vx * 6, spark.y - spark.vy * 5);
        ctx.stroke();
      });

      if (!arc && Math.random() < 0.004) arc = makeArc();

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
      className="pointer-events-none absolute inset-0 -z-10 size-full opacity-70"
    />
  );
}

function Mesh() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-20 overflow-hidden bg-[#040406]"
    >
      <div className="lykos-drift-a absolute left-[-12%] top-[-25%] h-[85%] w-[70%] rounded-full bg-[#1659ff] opacity-60 blur-[110px]" />
      <div className="lykos-drift-b absolute right-[-10%] top-[8%] h-[75%] w-[60%] rounded-full bg-[#0b3cc9] opacity-50 blur-[120px]" />
      <div className="lykos-drift-a absolute bottom-[-30%] left-[18%] h-[70%] w-[60%] rounded-full bg-[#4aa3ff] opacity-30 blur-[130px]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_30%,rgba(0,0,0,.8)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/80 to-transparent" />
      <div
        className="absolute inset-0 opacity-[.26] mix-blend-overlay"
        style={{ backgroundImage: GRAIN }}
      />
    </div>
  );
}

function Shine() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-1/3 -top-1/3 -z-10 aspect-square w-[85%] rounded-full bg-[radial-gradient(circle,rgba(230,235,245,.13),transparent_70%)] opacity-60 blur-xl transition-opacity duration-500 group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(125deg,transparent_30%,rgba(255,255,255,.045)_48%,transparent_65%)] opacity-70 transition-opacity duration-500 group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[12%] top-0 h-px bg-linear-to-r from-transparent via-white/30 to-transparent"
      />
    </>
  );
}

function IconBadge({
  icon: Icon,
  size = 24,
  small = false,
}: {
  icon: IconType;
  size?: number;
  small?: boolean;
}) {
  return (
    <span
      className={`relative grid shrink-0 place-items-center rounded-full border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,.09),rgba(255,255,255,.015))] shadow-[inset_0_1px_1px_rgba(255,255,255,.1),0_8px_25px_rgba(0,0,0,.4)] transition-[border-color,box-shadow] duration-500 group-hover:border-white/25 group-hover:shadow-[0_0_25px_rgba(210,220,235,.1)] ${
        small ? "size-11" : "size-14"
      }`}
    >
      <Icon
        size={size}
        aria-hidden="true"
        className="text-[#c9cbd2] transition-colors duration-500 group-hover:text-white"
      />
    </span>
  );
}

export default function LykosEcosystem() {
  const [active, setActive] = useState(0);
  const [hl, setHl] = useState(0);
  const [copied, setCopied] = useState<"install" | "code" | null>(null);
  const [drifted, setDrifted] = useState(false);

  const uid = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const preRef = useRef<HTMLPreElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef<HTMLDivElement>(null);

  useScrollVar(introRef);
  useScrollVar(closingRef);

  const lib = libraries[active];
  const current = lib.highlights[hl];
  const isApi = lib.kind === "openapi";
  const FileIcon = SiTypescript;

  const codeLines = useMemo<CodeLine[]>(
    () =>
      lib.kind === "openapi"
        ? buildCode(drifted)
        : lib.code.split("\n").map((text) => ({ text })),
    [lib, drifted],
  );

  const isFocused = (line: number) =>
    current.focus.some(([start, end]) => line >= start && line <= end);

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
    setDrifted(false);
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
    } catch {}
  };

  const rows = [
    { method: "GET", documented: "/orders", registered: "/orders", ok: true },
    {
      method: "GET",
      documented: drifted ? "/orders/:orderId" : "/orders/:id",
      registered: "/orders/:id",
      ok: !drifted,
    },
  ];

  const result: [string, string, boolean][] = drifted
    ? [
        [
          "Why",
          "GET /orders/:orderId is documented, but only GET /orders/:id is registered.",
          false,
        ],
        [
          "Result",
          "Parameter names must match exactly. Nothing is served until you fix it.",
          false,
        ],
      ]
    : [
        ["Swagger UI", "GET /docs", true],
        ["Document", "GET /docs/json", true],
      ];

  const grow = "clamp(0, calc(var(--p) * 2.6), 1)";
  const alarm = isApi && drifted;

  return (
    <section
      id="ecosystem"
      aria-labelledby={`${uid}-title`}
      className={`${inter.className} relative isolate overflow-x-clip bg-[#040406] text-white antialiased selection:bg-[#1677ff]/40`}
    >
      <style>{cinematicCss}</style>

      <div ref={introRef} className="lykos-pop px-3 pt-3 sm:px-5 sm:pt-5">
        <div
          className="relative isolate flex min-h-[92svh] flex-col items-center justify-center overflow-hidden px-6 py-28 text-center ring-1 ring-white/10 sm:px-12"
          style={{
            transform: `scale(calc(.88 + .12 * ${grow}))`,
            borderRadius: `calc(72px - 52px * ${grow})`,
          }}
        >
          <Mesh />
          <Sparks />

          <Reveal className="flex w-full max-w-6xl flex-col items-center">
            <Label>The LykosJS ecosystem</Label>

            <h2
              id={`${uid}-title`}
              className={`${manrope.className} mt-10 max-w-[16ch] text-balance text-[clamp(40px,6.1vw,88px)] leading-none tracking-[-0.02em]`}
            >
              <span className="block text-white">More than a framework.</span>
              <span className={`block pr-[.12em] pb-2 italic ${gradientText}`}>
                An ecosystem.
              </span>
            </h2>

            <p className="mt-8 max-w-xl text-[18px] leading-snug tracking-[-0.02em] text-[#acafb9]">
              Independent packages. Powerful integrations. Everything you need
              to extend your LykosJS applications.
            </p>

            <ul className="mt-20 grid w-full max-w-3xl list-none gap-4 p-0 sm:grid-cols-2">
              {perks.map((perk) => (
                <li key={perk.title}>
                  <div
                    className={`${PANEL} h-full p-8 text-left hover:-translate-y-2 hover:border-white/25 hover:shadow-[0_25px_65px_rgba(190,200,220,.12)]`}
                  >
                    <Shine />

                    <IconBadge icon={perk.icon} />

                    <p className="relative mt-10 text-xl font-semibold tracking-[-0.02em] text-[#e7e7eb] sm:text-2xl">
                      {perk.title}
                    </p>
                    <p className="relative mt-3 text-[15px] leading-7 font-light text-[#9194a1]">
                      {perk.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <div className="relative isolate">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_8%,rgba(0,82,255,.2),transparent_45%),radial-gradient(ellipse_at_0%_60%,rgba(0,50,170,.16),transparent_42%)]" />

        <div className="mx-auto max-w-310 px-6 py-28 sm:py-40">
          <Reveal className="text-center">
            <Label>Packages</Label>
            <h3
              className={`${manrope.className} mt-8 text-balance pb-2 text-[clamp(36px,5.6vw,80px)] leading-none tracking-[-0.02em] ${gradientText}`}
            >
              Pick a package.
            </h3>
            <p className="mx-auto mt-6 max-w-xl text-[18px] leading-snug tracking-[-0.02em] text-[#acafb9]">
              Select a package, then a feature, to see exactly where it lives in
              the code.
            </p>
          </Reveal>

          <div
            role="tablist"
            aria-label="LykosJS packages"
            onKeyDown={onKeyDown}
            className="mx-auto mt-14 flex w-fit max-w-full flex-wrap justify-center gap-2 rounded-4xl border border-white/10 bg-white/4 p-2 sm:rounded-full"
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
                  className={`inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-full px-6 text-sm font-semibold transition-[background-color,color] duration-300 sm:h-14 sm:px-8 sm:text-base ${
                    selected
                      ? "bg-white text-[#1c1d22]"
                      : "text-white/55 hover:bg-white/8 hover:text-white"
                  } ${focusRing}`}
                >
                  <item.icon size={18} aria-hidden="true" />
                  {item.name}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`${uid}-panel`}
            aria-labelledby={`${uid}-tab-${lib.id}`}
            className="mt-16 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"
          >
            <div className="min-w-0">
              <p className="font-mono text-sm text-[#7cc0ff]">
                {lib.packageName}
              </p>

              {lib.tagline && (
                <p
                  className={`${manrope.className} mt-4 text-balance text-[clamp(30px,3.4vw,48px)] leading-[1.05] tracking-[-0.02em]`}
                >
                  <span className="block text-white">{lib.tagline[0]}</span>
                  <span
                    className={`block pr-[.12em] pb-2 italic ${gradientText}`}
                  >
                    {lib.tagline[1]}
                  </span>
                </p>
              )}

              <p className="mt-4 text-[18px] leading-normal tracking-[-0.02em] text-[#acafb9]">
                {lib.description}
              </p>

              {lib.intro && (
                <div className="mt-10">
                  <Label>{lib.intro.label}</Label>
                  <p
                    className={`${manrope.className} mt-5 pb-1 text-[clamp(24px,2.6vw,34px)] leading-[1.1] tracking-[-0.02em] ${gradientText}`}
                  >
                    {lib.intro.title}
                  </p>
                  <p className="mt-3 text-[15px] leading-7 text-[#9194a1]">
                    {lib.intro.text}
                  </p>
                </div>
              )}

              <ul
                className={`m-0 flex list-none flex-col gap-3 p-0 ${
                  lib.intro ? "mt-6" : "mt-10"
                }`}
              >
                {lib.highlights.map((item, index) => {
                  const selected = index === hl;

                  return (
                    <li key={item.text}>
                      <button
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setHl(index)}
                        className={`${PANEL} flex w-full cursor-pointer items-start gap-4 p-6 text-left ${
                          selected
                            ? "border-[#3d8dff]/60 opacity-100 shadow-[0_0_60px_-10px_rgba(22,119,255,.55)]"
                            : "opacity-55 hover:-translate-y-0.5 hover:opacity-95"
                        } ${focusRing}`}
                      >
                        <Shine />
                        <span
                          aria-hidden="true"
                          className={`absolute top-0 left-0 h-px bg-linear-to-r from-[#bfe3ff] via-[#1677ff] to-transparent transition-[width] duration-700 ${
                            selected ? "w-full" : "w-0"
                          }`}
                        />
                        {item.icon && (
                          <IconBadge icon={item.icon} size={20} small />
                        )}
                        <span className="relative min-w-0">
                          <span className="block text-base font-semibold tracking-[-0.02em] text-[#e7e7eb]">
                            {item.text}
                          </span>
                          {item.detail && (
                            <span className="mt-1.5 block text-[14px] leading-6 font-light text-[#9194a1]">
                              {item.detail}
                            </span>
                          )}
                          <span className="mt-2 block font-mono text-xs text-[#7cc0ff]">
                            {rangeLabel(item.focus)}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                {lib.guide && (
                  <Link
                    href={lib.guide}
                    className={`group inline-flex h-12 items-center gap-2 rounded-full bg-white px-8 text-base font-semibold text-[#1c1d22] transition-colors duration-200 hover:bg-[#e6e8ee] ${focusRing}`}
                  >
                    Read the guide
                    <FiArrowRight
                      size={16}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                )}

                <a
                  href={`https://www.npmjs.com/package/${lib.packageName}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group inline-flex h-12 items-center gap-2 rounded-full border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,.08),rgba(255,255,255,.02))] px-6 text-sm font-semibold text-white transition-colors duration-300 hover:border-white/25 ${focusRing}`}
                >
                  Explore {lib.name} package
                  <FiArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="text-[#7cc0ff] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </div>

            <div className="relative isolate min-w-0 self-start">
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -inset-8 -z-10 rounded-[56px] blur-3xl transition-colors duration-700 ${
                  alarm ? "bg-rose-600/30" : "bg-[#1659ff]/20"
                }`}
              />

              <figure
                key={alarm ? "alarm" : "calm"}
                className={`relative m-0 min-w-0 overflow-hidden rounded-[20px] border bg-[#07080b] transition-[box-shadow,border-color] duration-500 sm:rounded-[26px] ${
                  alarm
                    ? "lykos-eco-shake border-rose-500/50 shadow-[0_40px_120px_-20px_rgba(225,29,72,.6)]"
                    : "border-white/10 shadow-[0_40px_120px_-20px_rgba(0,82,255,.5)]"
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 ${
                    alarm
                      ? "bg-[radial-gradient(ellipse_at_50%_0%,rgba(225,29,72,.28),transparent_60%)]"
                      : "bg-[radial-gradient(ellipse_at_50%_0%,rgba(22,89,255,.22),transparent_60%)]"
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[.14] mix-blend-overlay"
                  style={{ backgroundImage: GRAIN }}
                />

                <figcaption className="relative flex min-h-16 flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3">
                  <span className="flex min-w-0 items-center gap-2.5 text-sm">
                    <FileIcon
                      size={14}
                      className="shrink-0 text-[#7cc0ff]"
                      aria-hidden="true"
                    />
                    <span className="truncate font-mono font-medium text-white/85">
                      {lib.codeFile}
                    </span>
                  </span>

                  {isApi ? (
                    <div className="flex items-center gap-3">
                      <span className="hidden text-xs text-white/40 sm:inline">
                        Try changing the docs:
                      </span>

                      <div
                        role="group"
                        aria-label="Documentation state"
                        className="flex gap-1 rounded-full border border-white/10 bg-white/6 p-1"
                      >
                        {[
                          { label: "In sync", value: false },
                          { label: "Drifted", value: true },
                        ].map((option) => {
                          const selected = drifted === option.value;

                          return (
                            <button
                              key={option.label}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => setDrifted(option.value)}
                              className={`h-8 cursor-pointer rounded-full px-4 text-xs font-semibold transition-[background-color,color,box-shadow] duration-300 ${focusRing} ${
                                selected
                                  ? option.value
                                    ? "bg-rose-500 text-white shadow-[0_0_28px_rgba(244,63,94,.8)]"
                                    : "bg-white text-[#1c1d22]"
                                  : "text-white/60 hover:text-white"
                              }`}
                            >
                              {option.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => copy(lib.code, "code")}
                      aria-label={copied === "code" ? "Copied" : "Copy code"}
                      className={`inline-flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 text-xs font-semibold transition-colors duration-300 ${
                        copied === "code"
                          ? "bg-white text-black"
                          : "bg-white/8 text-white/75 hover:bg-white/16"
                      } ${focusRing}`}
                    >
                      {copied === "code" ? (
                        <FiCheck size={14} />
                      ) : (
                        <FiCopy size={13} />
                      )}
                      {copied === "code" ? "Copied" : "Copy"}
                    </button>
                  )}
                </figcaption>

                <pre
                  ref={preRef}
                  tabIndex={0}
                  className={`relative m-0 h-110 overflow-auto py-4 font-mono text-[12px] leading-5.5 sm:text-[13px] ${focusRing}`}
                >
                  <code key={lib.id} className="block min-w-max">
                    {codeLines.map((line, index) => (
                      <span
                        key={index}
                        className={`flex min-h-5.5 items-center whitespace-pre pr-6 transition-opacity duration-500 ${
                          line.note
                            ? "bg-linear-to-r from-rose-500/30 to-transparent shadow-[inset_2px_0_0_#fb7185]"
                            : isFocused(index + 1)
                              ? "bg-linear-to-r from-[#1677ff]/30 to-transparent shadow-[inset_2px_0_0_#4fb4ff]"
                              : "opacity-30"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="w-12 shrink-0 pr-4 text-right text-white/30 select-none"
                        >
                          {index + 1}
                        </span>
                        <span className="text-white/80">
                          {renderLine(line)}
                        </span>
                        {line.note && (
                          <span className="pl-5 text-rose-400 italic select-none">
                            {"// "}
                            {line.note}
                          </span>
                        )}
                      </span>
                    ))}
                  </code>
                </pre>

                {isApi && (
                  <>
                    <div
                      aria-hidden="true"
                      className="relative flex items-center gap-4 border-t border-white/10 bg-black/30 px-5 py-3 font-mono text-xs"
                    >
                      <span
                        className={drifted ? "text-rose-400" : "text-[#7cc0ff]"}
                      >
                        {drifted ? "1 problem" : "0 problems"}
                      </span>
                      <span className="text-white/40">TypeScript</span>
                    </div>

                    <div
                      role="status"
                      aria-live="polite"
                      className="relative border-t border-white/10 bg-black/20 px-5 py-8"
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={`grid size-14 shrink-0 place-items-center rounded-2xl bg-linear-to-b ${
                            drifted
                              ? "from-rose-500 to-rose-900 shadow-[0_0_40px_rgba(225,29,72,.6)]"
                              : "from-[#3d8dff] to-[#0a2f8f] shadow-[0_0_40px_rgba(22,119,255,.55)]"
                          }`}
                        >
                          {drifted ? (
                            <FiAlertTriangle
                              size={26}
                              aria-hidden="true"
                              className="text-white"
                            />
                          ) : (
                            <FiCheck
                              size={26}
                              aria-hidden="true"
                              className="text-white"
                            />
                          )}
                        </span>
                        <div className="min-w-0">
                          <p className="font-mono text-xs text-white/40">
                            openapi.setup(app)
                          </p>
                          <p
                            className={`mt-1 text-2xl font-semibold tracking-[-0.03em] text-white ${
                              drifted
                                ? "[text-shadow:0_0_24px_#e11d48]"
                                : "[text-shadow:0_0_24px_#1677ff]"
                            }`}
                          >
                            {drifted
                              ? "Strict validation failed"
                              : "Docs match the code"}
                          </p>
                        </div>
                      </div>

                      <div className="mt-7 overflow-hidden rounded-2xl border border-white/10 bg-white/3 px-4 pt-3">
                        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_20px] gap-3 pb-2 text-xs text-white/40">
                          <span>Documented</span>
                          <span>Registered</span>
                          <span className="sr-only">Match</span>
                        </div>

                        {rows.map((row, index) => (
                          <div
                            key={index}
                            className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_20px] items-center gap-3 border-t border-white/10 py-3 font-mono text-xs"
                          >
                            <span
                              className={`truncate ${
                                row.ok ? "text-white/85" : "text-rose-400"
                              }`}
                            >
                              <span className="mr-2 font-bold text-[#7cc0ff]">
                                {row.method}
                              </span>
                              {row.documented}
                            </span>
                            <span className="truncate text-white/85">
                              <span className="mr-2 font-bold text-[#7cc0ff]">
                                {row.method}
                              </span>
                              {row.registered}
                            </span>
                            <span
                              role="img"
                              aria-label={row.ok ? "Match" : "Mismatch"}
                              className={
                                row.ok ? "text-[#7cc0ff]" : "text-rose-500"
                              }
                            >
                              {row.ok ? (
                                <FiCheck size={16} />
                              ) : (
                                <FiX size={16} />
                              )}
                            </span>
                          </div>
                        ))}
                      </div>

                      <dl className="m-0 mt-6 grid gap-3 text-sm leading-6">
                        {result.map(([label, value, mono]) => (
                          <div
                            key={label}
                            className="grid grid-cols-[88px_1fr] gap-4"
                          >
                            <dt className="text-white/40">{label}</dt>
                            <dd
                              className={`m-0 ${
                                mono
                                  ? "font-mono text-xs leading-6 text-white/85"
                                  : "text-white/65"
                              }`}
                            >
                              {value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </>
                )}

                <div className="relative flex items-center justify-between gap-4 border-t border-white/10 bg-black/30 px-5 py-4">
                  <code className="min-w-0 truncate font-mono text-xs text-white/80">
                    <span className="mr-2 text-[#7cc0ff]" aria-hidden="true">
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
                    className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-xs font-semibold text-white/60 transition-colors hover:text-white ${focusRing}`}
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
        </div>
      </div>
    </section>
  );
}
