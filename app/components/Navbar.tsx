"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Inter, Manrope } from "next/font/google";
import type { IconType } from "react-icons";
import { FaGithub } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import {
  FiAlertTriangle,
  FiArrowRight,
  FiArrowUpRight,
  FiChevronDown,
} from "react-icons/fi";
import {
  LuBadgeCheck,
  LuBookOpen,
  LuCloudUpload,
  LuDownload,
  LuFolderTree,
  LuLayers,
  LuNetwork,
  LuPackage,
  LuPuzzle,
  LuRadio,
  LuRoute,
  LuScale,
  LuShieldCheck,
  LuTerminal,
  LuWebhook,
} from "react-icons/lu";
import AnnouncementBar from "./AnnouncementBar";

const inter = Inter({ subsets: ["latin"], display: "swap" });
const manrope = Manrope({ subsets: ["latin"], display: "swap" });

export const images = {
  logo: "/logo.png",
  icon: "/favicon.ico",
  bun: "/images/bun.svg",
  typescript: "/images/typescript.svg",
  guide: "/images/guide.png",
} as const;

const REPO_URL = "https://github.com/lykosjs/lykos";
const X_URL = "https://x.com/lykosjs";
const DOCS_BASE = "/docs";

type NavLink = {
  label: string;
  href: string;
  badge?: string;
  menu?: boolean;
};

const links: NavLink[] = [
  { label: "Docs", href: "/docs", menu: true },
  { label: "Installation", href: "/docs/installation" },
  { label: "Benchmarks", href: "/benchmarks" },
  { label: "Releases", href: "/releases", badge: "New" },
];

type DocLink = { label: string; href: string; icon: IconType };

const docLinks: DocLink[] = [
  {
    label: "Introduction",
    href: `${DOCS_BASE}/introduction`,
    icon: LuBookOpen,
  },
  {
    label: "Installation",
    href: `${DOCS_BASE}/installation`,
    icon: LuDownload,
  },
  {
    label: "Project Structure",
    href: `${DOCS_BASE}/project-structure`,
    icon: LuFolderTree,
  },
  {
    label: "Dependency Injection",
    href: `${DOCS_BASE}/di`,
    icon: LuPuzzle,
  },
  { label: "Routing", href: `${DOCS_BASE}/routing`, icon: LuRoute },
  { label: "Middleware", href: `${DOCS_BASE}/middleware`, icon: LuLayers },
  { label: "Validation", href: `${DOCS_BASE}/validation`, icon: LuBadgeCheck },
  { label: "Errors", href: `${DOCS_BASE}/errors`, icon: FiAlertTriangle },
  {
    label: "Authentication",
    href: `${DOCS_BASE}/jwt`,
    icon: LuShieldCheck,
  },
  {
    label: "Modular Architecture",
    href: `${DOCS_BASE}/modular`,
    icon: LuPackage,
  },
  { label: "CLI", href: `${DOCS_BASE}/cli`, icon: LuTerminal },
  {
    label: "WebSockets",
    href: `${DOCS_BASE}/websocket`,
    icon: LuRadio,
  },
  {
    label: "Deployment",
    href: `${DOCS_BASE}/deployment`,
    icon: LuCloudUpload,
  },
  {
    label: "MIT License",
    href: `${DOCS_BASE}/mit-license`,
    icon: LuScale,
  },
  {
    label: "GraphQL",
    href: `${DOCS_BASE}/graphql`,
    icon: LuWebhook,
  },
  {
    label: "REST API",
    href: `${DOCS_BASE}/rest`,
    icon: LuNetwork,
  },
];

const socials = [
  { label: "GitHub", href: REPO_URL, icon: FaGithub },
  { label: "X", href: X_URL, icon: FaXTwitter },
] as const;

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#cc9166]";
const EASE = "ease-[cubic-bezier(.22,1,.36,1)]";

function Badge({
  children,
  floating = false,
}: {
  children: ReactNode;
  floating?: boolean;
}) {
  return (
    <span
      className={`pointer-events-none inline-flex items-center justify-center rounded-full border border-[#facc15]/25 bg-[yellow] px-2 py-0.75 text-[10px] leading-none font-bold tracking-[0.045em] text-black shadow-[0_2px_12px_rgba(234,179,8,.18)] ${
        floating ? "absolute -top-0.75 right-1/2 -translate-x-1/2" : ""
      }`}
    >
      {children}
    </span>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [docsOpen, setDocsOpen] = useState(false);
  const [mobileDocs, setMobileDocs] = useState(false);

  const openRef = useRef(false);
  const docsRef = useRef(false);
  const hiddenRef = useRef(false);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  useEffect(() => {
    docsRef.current = docsOpen;
  }, [docsOpen]);

  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;

    const update = () => {
      raf = 0;
      const y = window.scrollY;
      if (!openRef.current && !docsRef.current) {
        let next = hiddenRef.current;
        if (y > last + 4 && y > 160) next = true;
        else if (y < last - 4 || y <= 24) next = false;
        if (next !== hiddenRef.current) {
          hiddenRef.current = next;
          setHidden(next);
        }
      }
      last = y;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!open && !docsOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setDocsOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, docsOpen]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    setOpen(false);
    setDocsOpen(false);
  }, [pathname]);

  useEffect(
    () => () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    },
    [],
  );

  const close = () => {
    setOpen(false);
    setDocsOpen(false);
  };

  const openDocs = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setDocsOpen(true);
  };
  const closeDocsSoon = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setDocsOpen(false), 140);
  };

  const isActive = (link: NavLink) =>
    link.href === "/docs"
      ? pathname.startsWith("/docs") && !pathname.endsWith("/installation")
      : pathname === link.href;

  const hideAnnouncement =
    pathname === "/releases" || pathname.startsWith("/releases/");

  return (
    <>
      {!hideAnnouncement && (
        <div className="fixed inset-x-0 top-0 z-67">
          <AnnouncementBar />
        </div>
      )}
      <div
        onClick={close}
        aria-hidden="true"
        className={`fixed inset-0 z-65 bg-black/85 transition-[opacity,visibility] duration-500 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      />
      <header
        className={`${inter.className} fixed inset-x-0 ${
          hideAnnouncement ? "top-0" : "top-10"
        } z-66 antialiased transition-[transform,opacity,top] duration-700 ${EASE} starting:-translate-y-6 starting:opacity-0 motion-reduce:transition-none ${
          hidden && !open && !docsOpen ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="relative border-b border-[#16171b] bg-black">
          <nav
            aria-label="Main"
            className="relative mx-auto grid h-16 max-w-304 grid-cols-[1fr_auto] items-center px-4 sm:px-8 md:grid-cols-[1fr_auto_1fr]"
          >
            <Link
              href="/"
              onClick={close}
              aria-label="LykosJS home"
              className={`group relative flex w-fit items-center gap-2.5 justify-self-start rounded-xs ${focusRing}`}
            >
              <Image
                src={images.icon}
                alt=""
                width={64}
                height={64}
                unoptimized
                className="size-8 object-contain transition-transform duration-500 group-hover:scale-105"
              />
              <span
                className={`${manrope.className} text-[22px] leading-none font-semibold tracking-[-0.03em] text-white`}
              >
                Lykos<span className="text-[#4fa3ff]">JS</span>
              </span>
            </Link>

            <ul className="m-0 hidden list-none items-center gap-1 p-0 md:flex">
              {links.map((l) => {
                const active = isActive(l);

                return (
                  <li
                    key={l.label}
                    onMouseEnter={l.menu ? openDocs : undefined}
                    onMouseLeave={l.menu ? closeDocsSoon : undefined}
                    onFocus={l.menu ? openDocs : undefined}
                    onBlur={
                      l.menu
                        ? (e) => {
                            if (
                              !e.currentTarget.contains(
                                e.relatedTarget as Node | null,
                              )
                            )
                              setDocsOpen(false);
                          }
                        : undefined
                    }
                  >
                    <Link
                      href={l.href}
                      aria-haspopup={l.menu ? "true" : undefined}
                      aria-expanded={l.menu ? docsOpen : undefined}
                      aria-controls={l.menu ? "docs-menu" : undefined}
                      className={`group/link relative inline-flex h-9 items-center gap-1 rounded-full px-3.5 text-[14px] leading-none transition-colors duration-200 ${focusRing} ${
                        active || (l.menu && docsOpen)
                          ? "text-white"
                          : "text-[#acafb9] hover:text-white"
                      }`}
                    >
                      {l.badge && <Badge floating>{l.badge}</Badge>}
                      {l.label}
                      {l.menu && (
                        <FiChevronDown
                          size={14}
                          aria-hidden="true"
                          className={`text-[#777a88] transition-transform duration-300 ${
                            docsOpen ? "rotate-180 text-white" : ""
                          }`}
                        />
                      )}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-3.5 -bottom-3.5 h-px bg-linear-to-r from-transparent via-[#4fb4ff] to-transparent transition-opacity duration-300 ${
                          active
                            ? "opacity-100"
                            : "opacity-0 group-hover/link:opacity-60"
                        }`}
                      />
                    </Link>

                    {l.menu && (
                      <div
                        id="docs-menu"
                        className={`absolute top-full left-1/2 z-10 w-[min(880px,calc(100vw-4rem))] -translate-x-1/2 pt-3 transition duration-300 ${EASE} motion-reduce:transition-none ${
                          docsOpen
                            ? "visible translate-y-0 opacity-100"
                            : "pointer-events-none invisible translate-y-2 opacity-0"
                        }`}
                      >
                        <div className="relative overflow-hidden rounded-[20px] border border-[#1c1d22] bg-black p-3 shadow-[0_40px_100px_-20px_rgba(0,0,0,.95)]">
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-[12%] top-0 h-px bg-linear-to-r from-transparent via-white/30 to-transparent"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_130%,rgba(22,119,255,.16),transparent_60%)]"
                          />

                          <ul className="relative m-0 grid list-none grid-cols-4 gap-1 p-0">
                            {docLinks.map((item) => (
                              <li key={item.label}>
                                <Link
                                  href={item.href}
                                  onClick={close}
                                  tabIndex={docsOpen ? 0 : -1}
                                  className={`group/item flex h-full items-center gap-3 rounded-[14px] p-3 text-left transition-colors duration-200 hover:bg-white/5 ${focusRing}`}
                                >
                                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,.08),rgba(255,255,255,.01))] text-[#c9cbd2] transition-colors duration-200 group-hover/item:border-white/25 group-hover/item:text-white">
                                    <item.icon size={16} aria-hidden="true" />
                                  </span>
                                  <span className="min-w-0 text-[14px] leading-tight font-medium text-[#e2e3e9] transition-colors duration-200 group-hover/item:text-white">
                                    {item.label}
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="hidden items-center gap-2 justify-self-end md:flex">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className={`group relative grid size-9 place-items-center rounded-full text-[#9194a1] transition-colors duration-200 hover:bg-white/6 hover:text-white ${focusRing}`}
                >
                  <s.icon size={17} />
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute top-[calc(100%+14px)] left-1/2 -translate-x-1/2 group-focus-visible:translate-y-0 rounded-full bg-black px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-white opacity-0 shadow-[0_0_0_1px_rgba(255,255,255,.15)] transition duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    {s.label}
                  </span>
                </a>
              ))}

              <span aria-hidden="true" className="mx-2 h-5 w-px bg-[#1c1d22]" />

              <Link
                href="/docs/installation"
                className={`group inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-4 text-[14px] leading-none font-semibold text-[#1c1d22] transition-colors duration-200 hover:bg-[#e6e8ee] ${focusRing}`}
              >
                <span>Get Started</span>
                <FiArrowRight
                  size={14}
                  strokeWidth={2.6}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </Link>
            </div>

            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
              className={`relative grid size-10 place-items-center justify-self-end rounded-full border border-[#2e3038] md:hidden ${focusRing}`}
            >
              <span
                aria-hidden="true"
                className={`absolute h-px w-4 bg-white transition-transform duration-500 ${EASE} motion-reduce:transition-none ${
                  open ? "translate-y-0 rotate-45" : "-translate-y-0.75"
                }`}
              />
              <span
                aria-hidden="true"
                className={`absolute h-px w-4 bg-white transition-transform duration-500 ${EASE} motion-reduce:transition-none ${
                  open ? "translate-y-0 -rotate-45" : "translate-y-0.75"
                }`}
              />
            </button>
          </nav>

          <div
            id="mobile-menu"
            className={`absolute inset-x-0 top-full max-h-[calc(100svh-4rem)] origin-top overflow-y-auto border-b border-[#16171b] bg-black p-3 transition duration-500 ${EASE} motion-reduce:transition-none md:hidden ${
              open
                ? "visible translate-y-0 opacity-100"
                : "invisible -translate-y-3 opacity-0"
            }`}
          >
            <ul className="relative m-0 grid list-none gap-1.5 p-0">
              {links.map((l, i) => (
                <li
                  key={l.label}
                  className={`transition duration-700 ${EASE} motion-reduce:transition-none ${
                    open
                      ? "translate-y-0 opacity-100"
                      : "translate-y-3 opacity-0"
                  }`}
                  style={{
                    transitionDelay: open ? `${100 + i * 70}ms` : "0ms",
                  }}
                >
                  <div className="flex items-stretch gap-1.5">
                    <Link
                      href={l.href}
                      onClick={close}
                      tabIndex={open ? 0 : -1}
                      className={`group flex flex-1 items-center justify-between rounded-xl border border-[#1c1d22] bg-[#08080a] px-5 py-4 text-[20px] leading-none font-medium tracking-[-0.03em] transition-colors hover:border-white/25 ${focusRing} ${
                        isActive(l) ? "text-[#4fa3ff]" : "text-white"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        {l.label}
                        {l.badge && <Badge>{l.badge}</Badge>}
                      </span>
                      {!l.menu && (
                        <FiArrowRight
                          size={18}
                          className="text-[#4fa3ff] transition-transform duration-300 group-hover:translate-x-1"
                        />
                      )}
                    </Link>

                    {l.menu && (
                      <button
                        type="button"
                        aria-label={l.label}
                        aria-expanded={mobileDocs}
                        aria-controls="mobile-docs"
                        tabIndex={open ? 0 : -1}
                        onClick={() => setMobileDocs((v) => !v)}
                        className={`grid w-14 shrink-0 place-items-center rounded-xl border border-[#1c1d22] bg-[#08080a] text-[#4fa3ff] ${focusRing}`}
                      >
                        <FiChevronDown
                          size={20}
                          className={`transition-transform duration-300 ${
                            mobileDocs ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {l.menu && (
                    <div
                      id="mobile-docs"
                      className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                        mobileDocs
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <ul className="m-0 grid list-none grid-cols-2 gap-1.5 p-0 pt-1.5">
                          {docLinks.map((item) => (
                            <li key={item.label}>
                              <Link
                                href={item.href}
                                onClick={close}
                                tabIndex={open && mobileDocs ? 0 : -1}
                                className={`flex items-center gap-2.5 rounded-[10px] border border-[#16171b] bg-[#050506] px-3 py-3 text-[13px] leading-tight font-medium text-[#e2e3e9] transition-colors hover:border-white/25 hover:text-white ${focusRing}`}
                              >
                                <item.icon
                                  size={15}
                                  aria-hidden="true"
                                  className="shrink-0 text-[#7cc0ff]"
                                />
                                {item.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>

            <div
              className={`relative mt-3 grid gap-2.5 pt-3 transition duration-700 ${EASE} motion-reduce:transition-none ${
                open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
              style={{ transitionDelay: open ? "340ms" : "0ms" }}
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-[#1c1d22]"
              />

              <div className="grid grid-cols-2 gap-2.5">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={close}
                    tabIndex={open ? 0 : -1}
                    className={`group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#2e3038] text-[14px] font-semibold text-white transition-colors hover:border-[#9194a1] ${focusRing}`}
                  >
                    <s.icon size={16} />
                    {s.label}
                    <FiArrowUpRight
                      size={14}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                ))}
              </div>

              <Link
                href="/docs/installation"
                onClick={close}
                tabIndex={open ? 0 : -1}
                className={`inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-white text-[16px] font-semibold text-[#1c1d22]! ${focusRing}`}
              >
                Get Started
                <FiArrowRight size={17} strokeWidth={2.8} />
              </Link>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
