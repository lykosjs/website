"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaGithub } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";

/* ============================================================
   Navbar.tsx — LykosJS
   شريط عائم في المنتصف (Pill): يختفي عند التمرير للأسفل ويعود
   عند التمرير للأعلى، مع مؤشر hover ينزلق بين الروابط.
   الموبايل: الشريط يتحول إلى زر قائمة، وتنزل لوحة تحته.

   أسود سينمائي بحافة زرقاء متوهجة، مثل Welcome و Footer.
   Tailwind فقط: لا <style> ولا keyframes ولا CSS عام.
   بدون backdrop-blur (مكلف على عنصر ثابت أثناء التمرير).
   يصدّر images كما كان: import Navbar, { images } from "../Navbar"
   ============================================================ */

/** مسارات الصور المشتركة (ضمن public). */
export const images = {
  logo: "/logo.png",
  icon: "/favicon.ico",
  bun: "/images/bun.svg",
  typescript: "/images/typescript.svg",
  guide: "/images/guide.png",
} as const;

const REPO_URL = "https://github.com/lykosjs/lykos";
/** غيّر الرابط إلى حساب LykosJS على X */
const X_URL = "https://x.com/lykosjs";

type NavLink = { label: string; href: string };

const links: NavLink[] = [
  { label: "Docs", href: "/docs" },
  { label: "Installation", href: "/docs/v1.0.0/installation" },
  { label: "Benchmarks", href: "/benchmarks" },
  { label: "Releases", href: "/releases" },
];

const socials = [
  { label: "GitHub", href: REPO_URL, icon: FaGithub },
  { label: "X", href: X_URL, icon: FaXTwitter },
] as const;

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2f8cff]";
const EASE = "ease-[cubic-bezier(.22,1,.36,1)]";

/* حلقة زرقاء رفيعة وتوهج من تحت، بدون blur على الخلفية */
const RIM =
  "shadow-[0_0_0_1px_rgba(47,140,255,.22),0_12px_50px_-12px_rgba(0,82,255,.6)]";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [ind, setInd] = useState<{ x: number; w: number } | null>(null);

  const openRef = useRef(false);
  const hiddenRef = useRef(false);
  const listRef = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  /* إخفاء/إظهار حسب اتجاه التمرير (يغيّر الحالة فقط عند تغيّرها) */
  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;

    const update = () => {
      raf = 0;
      const y = window.scrollY;
      if (!openRef.current) {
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

  /* Escape يغلق القائمة */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  /* إغلاق القائمة عند الانتقال لشاشة كبيرة */
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const close = () => setOpen(false);

  /* ينقل مؤشر الـ hover تحت الرابط الحالي */
  const moveTo = (el: HTMLElement) => {
    const ul = listRef.current;
    if (!ul) return;
    const a = ul.getBoundingClientRect();
    const b = el.getBoundingClientRect();
    setInd({ x: b.left - a.left, w: b.width });
  };

  const isActive = (href: string) => pathname === href;

  return (
    <>
      {/* ستار خلفي للقائمة على الموبايل */}
      <div
        onClick={close}
        aria-hidden="true"
        className={`fixed inset-0 z-[65] bg-black/80 transition-[opacity,visibility] duration-500 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      />

      <header className="pointer-events-none fixed inset-x-0 top-0 z-[66] flex justify-center px-3 pt-3.5 md:pt-5">
        <div
          className={`pointer-events-auto relative w-full transition duration-[900ms] ${EASE} starting:-translate-y-6 starting:opacity-0 motion-reduce:transition-none md:w-auto`}
        >
          <div
            className={`transition-transform duration-700 ${EASE} motion-reduce:transition-none ${
              hidden && !open ? "-translate-y-[170%]" : "translate-y-0"
            }`}
          >
            <nav
              aria-label="Main"
              className={`relative flex items-center gap-1 rounded-full bg-black/95 py-1.5 pr-1.5 pl-2 md:gap-5 md:pl-2.5 ${RIM}`}
            >
              {/* Logo */}
              <Link
                href="/"
                onClick={close}
                aria-label="LykosJS home"
                className={`group flex items-center gap-2.5 rounded-full py-0.5 pr-3 ${focusRing}`}
              >
                <Image
                  src={images.icon}
                  alt=""
                  width={64}
                  height={64}
                  unoptimized
                  className="size-9 object-contain drop-shadow-[0_0_12px_#1677ff] transition-transform duration-500 group-hover:scale-110"
                />
                <span className="text-[16px] font-semibold tracking-[-0.03em] text-white">
                  Lykos<span className="text-main-color">JS</span>
                </span>
              </Link>

              {/* Links (desktop) */}
              <ul
                ref={listRef}
                onMouseLeave={() => setInd(null)}
                className="relative m-0 hidden list-none items-center p-0 md:flex"
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-0 my-auto h-9 rounded-full bg-gradient-to-b from-[#1677ff]/25 to-[#1677ff]/5 shadow-[0_0_24px_-4px_rgba(22,119,255,.8)] transition-[transform,width,opacity] duration-500 ${EASE} motion-reduce:transition-none`}
                  style={{
                    width: ind?.w ?? 0,
                    transform: `translateX(${ind?.x ?? 0}px)`,
                    opacity: ind ? 1 : 0,
                  }}
                />
                {links.map((l) => {
                  const active = isActive(l.href);
                  return (
                    <li key={l.label} className="relative">
                      <Link
                        href={l.href}
                        onMouseEnter={(e) => moveTo(e.currentTarget)}
                        onFocus={(e) => moveTo(e.currentTarget)}
                        onBlur={() => setInd(null)}
                        className={`relative inline-flex h-9 items-center rounded-full px-4 text-[14px] font-medium transition-[color,text-shadow] duration-300 ${focusRing} ${
                          active
                            ? "text-white [text-shadow:0_0_18px_#1677ff]"
                            : "text-white/55 hover:text-white"
                        }`}
                      >
                        {l.label}
                        {active && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-4 bottom-0.5 h-px bg-gradient-to-r from-transparent via-[#2f8cff] to-transparent shadow-[0_0_10px_1px_#1677ff]"
                          />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {/* Actions (desktop) */}
              <div className="hidden items-center gap-2 md:flex">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className={`group relative grid size-10 place-items-center rounded-full bg-white/[0.07] text-white/70 transition-[color,background-color,box-shadow] duration-300 hover:bg-white/[0.12] hover:text-white hover:shadow-[0_0_24px_-2px_rgba(22,119,255,.85)] ${focusRing}`}
                  >
                    <s.icon size={16} />
                    <span
                      role="tooltip"
                      className="pointer-events-none absolute top-[calc(100%+12px)] left-1/2 -translate-x-1/2 translate-y-1 rounded-full bg-black px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-white opacity-0 shadow-[0_0_0_1px_rgba(47,140,255,.3)] transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                    >
                      {s.label}
                    </span>
                  </a>
                ))}

                <Link
                  href="/docs/v1.0.0/installation"
                  className={`group ml-1 inline-flex h-10 items-center gap-2 rounded-full bg-white pr-4 pl-5 text-[14px] font-semibold !text-black transition-shadow duration-500 hover:shadow-[0_0_40px_rgba(47,140,255,.85)] ${focusRing}`}
                >
                  <span>Get Started</span>
                  <FiArrowRight
                    size={15}
                    strokeWidth={2.8}
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>

              {/* Mobile toggle */}
              <button
                type="button"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpen((o) => !o)}
                className={`relative ml-auto grid size-10 place-items-center rounded-full bg-white/[0.07] md:hidden ${focusRing}`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute h-px w-4 bg-white transition-transform duration-500 ${EASE} motion-reduce:transition-none ${
                    open ? "translate-y-0 rotate-45" : "-translate-y-[3px]"
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`absolute h-px w-4 bg-white transition-transform duration-500 ${EASE} motion-reduce:transition-none ${
                    open ? "translate-y-0 -rotate-45" : "translate-y-[3px]"
                  }`}
                />
              </button>
            </nav>

            {/* Mobile panel */}
            <div
              id="mobile-menu"
              className={`absolute inset-x-0 top-[calc(100%+10px)] origin-top rounded-[28px] bg-gradient-to-b from-[#061434] to-black p-3 transition duration-500 ${EASE} motion-reduce:transition-none md:hidden ${RIM} ${
                open
                  ? "visible translate-y-0 scale-100 opacity-100"
                  : "invisible -translate-y-3 scale-95 opacity-0"
              }`}
            >
              <ul className="m-0 grid list-none gap-0.5 p-0">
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
                    <Link
                      href={l.href}
                      onClick={close}
                      tabIndex={open ? 0 : -1}
                      className={`group flex items-center justify-between rounded-2xl px-4 py-3.5 text-[26px] leading-none font-semibold tracking-[-0.04em] transition-[color,background-color,text-shadow] hover:bg-[#1677ff]/10 ${focusRing} ${
                        isActive(l.href)
                          ? "text-main-color [text-shadow:0_0_22px_#1677ff]"
                          : "text-white"
                      }`}
                    >
                      {l.label}
                      <FiArrowRight
                        size={22}
                        className="text-main-color transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>
                  </li>
                ))}
              </ul>

              <div
                className={`relative mt-3 grid gap-2.5 pt-3 transition duration-700 ${EASE} motion-reduce:transition-none ${
                  open
                    ? "translate-y-0 opacity-100"
                    : "translate-y-3 opacity-0"
                }`}
                style={{ transitionDelay: open ? "340ms" : "0ms" }}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#1677ff] to-transparent"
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
                      className={`group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white/[0.07] text-[14px] font-semibold text-white transition-colors hover:bg-white/[0.14] ${focusRing}`}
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
                  className={`inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-white text-[15px] font-semibold !text-black shadow-[0_0_40px_-8px_rgba(47,140,255,.9)] ${focusRing}`}
                >
                  Get Started
                  <FiArrowRight size={17} strokeWidth={2.8} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}