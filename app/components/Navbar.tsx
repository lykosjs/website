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
];

const socials = [
  { label: "GitHub", href: REPO_URL, icon: FaGithub },
  { label: "X", href: X_URL, icon: FaXTwitter },
] as const;

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-sky-300";
const EASE = "ease-[cubic-bezier(.22,1,.36,1)]";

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
        className={`fixed inset-0 z-[65] bg-[#020817]/70 transition-[opacity,visibility] duration-500 md:hidden ${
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
              className="relative flex items-center gap-1 rounded-full border border-sky-200/15 bg-[#020817]/95 py-1.5 pr-1.5 pl-2 md:gap-5 md:pl-2.5"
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
                  className="size-9 object-contain transition-transform duration-500 group-hover:scale-110"
                />
                <span className="text-[16px] font-semibold tracking-[-0.03em] text-sky-50">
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
                  className={`pointer-events-none absolute inset-y-0 my-auto h-9 rounded-full border border-sky-200/10 bg-sky-200/[0.08] transition-[transform,width,opacity] duration-500 ${EASE} motion-reduce:transition-none`}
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
                        className={`inline-flex h-9 items-center gap-2 rounded-full px-4 text-[14px] font-medium transition-colors duration-300 ${focusRing} ${
                          active
                            ? "text-sky-50"
                            : "text-sky-100/60 hover:text-sky-50"
                        }`}
                      >
                        {active && (
                          <span
                            aria-hidden="true"
                            className="size-1.5 rounded-full bg-sky-300"
                          />
                        )}
                        {l.label}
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
                    className={`group relative grid size-10 place-items-center rounded-full border border-sky-200/15 text-sky-100/70 transition-colors duration-300 hover:border-sky-300 hover:text-sky-300 ${focusRing}`}
                  >
                    <s.icon size={16} />
                    <span
                      role="tooltip"
                      className="pointer-events-none absolute top-[calc(100%+12px)] left-1/2 -translate-x-1/2 translate-y-1 rounded-full border border-sky-200/15 bg-[#020817] px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-sky-50 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                    >
                      {s.label}
                    </span>
                  </a>
                ))}

                <Link
                  href="/docs/v1.0.0/installation"
                  className={`group ml-1 inline-flex h-10 items-center gap-2 rounded-full bg-main-color pr-4 pl-5 text-[14px] font-semibold !text-[#04122b] transition-colors duration-300 hover:bg-sky-200 ${focusRing}`}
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
                className={`relative ml-auto grid size-10 place-items-center rounded-full border border-sky-200/15 md:hidden ${focusRing}`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute h-px w-4 bg-sky-50 transition-transform duration-500 ${EASE} motion-reduce:transition-none ${
                    open ? "translate-y-0 rotate-45" : "-translate-y-[3px]"
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`absolute h-px w-4 bg-sky-50 transition-transform duration-500 ${EASE} motion-reduce:transition-none ${
                    open ? "translate-y-0 -rotate-45" : "translate-y-[3px]"
                  }`}
                />
              </button>
            </nav>

            {/* Mobile panel */}
            <div
              id="mobile-menu"
              className={`absolute inset-x-0 top-[calc(100%+10px)] origin-top rounded-[28px] border border-sky-200/15 bg-[#020817] p-3 transition duration-500 ${EASE} motion-reduce:transition-none md:hidden ${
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
                      className={`group flex items-center justify-between rounded-2xl px-4 py-3.5 text-[26px] leading-none font-semibold tracking-[-0.04em] transition-colors hover:bg-sky-200/[0.05] ${focusRing} ${
                        isActive(l.href) ? "text-sky-300" : "text-sky-50"
                      }`}
                    >
                      {l.label}
                      <FiArrowRight
                        size={22}
                        className="text-sky-300 transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>
                  </li>
                ))}
              </ul>

              <div
                className={`mt-3 grid gap-2.5 border-t border-sky-200/10 pt-3 transition duration-700 ${EASE} motion-reduce:transition-none ${
                  open
                    ? "translate-y-0 opacity-100"
                    : "translate-y-3 opacity-0"
                }`}
                style={{ transitionDelay: open ? "340ms" : "0ms" }}
              >
                <div className="grid grid-cols-2 gap-2.5">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={close}
                      tabIndex={open ? 0 : -1}
                      className={`group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-sky-200/15 text-[14px] font-semibold text-sky-50 transition-colors hover:border-sky-300 hover:text-sky-300 ${focusRing}`}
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
                  className={`inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-sky-300 text-[15px] font-semibold !text-[#04122b] ${focusRing}`}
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