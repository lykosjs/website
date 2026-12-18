"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  BookOpen,
  Rocket,
  Settings2,
  ShieldCheck,
  Code2,
  Layers3,
  Plug,
  Terminal,
  Zap,
} from "lucide-react";
import { sectionsAr, LOCALE_COOKIE, type Locale } from "../lib/docs-content-ar";
import { sections as sectionsEn } from "../lib/docs-content";
import Footer from "./Footer";
import CopyPage from "./CopyPage";

const REPO = "https://github.com/lykosjs/lykos";
const LOGO = "/favicon.ico";

type Heading = { id: string; text: string };

const sectionIcons = [
  Rocket, // Getting Started
  BookOpen, // Guides
  Layers3, // Core
  ShieldCheck, // Security
  Settings2, // Configuration
  Code2, // API
  Plug, // Integrations
  Terminal, // CLI
  Zap, // Advanced
];

/* ---------- UI strings per locale ---------- */
const UI = {
  en: {
    skip: "Skip to content",
    search: "Search",
    searchDocs: "Search documentation",
    creator: "Creator",
    developer: "Developer",
    benchmarks: "Benchmarks",
    home: "home",
    getStarted: "Get started",
    previous: "PREVIOUS",
    next: "NEXT",
    onThisPage: "ON THIS PAGE",
    noResults: (q: string) => `No pages match “${q}”.`,
    footerLeft: "© 2026 LykosJS · MIT License",
    footerRight: "Bun · TypeScript",
    toggleLabel: "Switch to Arabic",
    toggleText: "AR",
    nav: "Documentation navigation",
    pagination: "Pagination",
    toggleNav: "Toggle navigation",
  },
  ar: {
    skip: "تخطَّ إلى المحتوى",
    search: "بحث",
    searchDocs: "ابحث في التوثيق",
    creator: "المطوّر",
    developer: "Developer",
    benchmarks: "الأداء",
    home: "الرئيسية",
    getStarted: "ابدأ الآن",
    previous: "السابق",
    next: "التالي",
    onThisPage: "في هذه الصفحة",
    noResults: (q: string) => `لا توجد صفحات مطابقة لـ “${q}”.`,
    footerLeft: "© 2026 LykosJS · رخصة MIT",
    footerRight: "Bun · TypeScript",
    toggleLabel: "Switch to English",
    toggleText: "EN",
    nav: "قائمة التوثيق",
    pagination: "التنقل بين الصفحات",
    toggleNav: "تبديل القائمة",
  },
} as const;

/* ---------- Icons (inline SVG, inherit currentColor) ---------- */

const svgProps = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.9,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  className: "docs-icon",
};

const SearchIcon = () => (
  <svg {...svgProps}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);
const ChevronIcon = () => (
  <svg {...svgProps} width={16} height={16}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);
const MenuIcon = () => (
  <svg {...svgProps} width={20} height={20}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);
const CloseIcon = () => (
  <svg {...svgProps} width={20} height={20}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
const ArrowLeftIcon = () => (
  <svg {...svgProps} width={13} height={13}>
    <path d="M19 12H5m6-6-6 6 6 6" />
  </svg>
);
const ArrowRightIcon = () => (
  <svg {...svgProps} width={13} height={13}>
    <path d="M5 12h14m-6-6 6 6-6 6" />
  </svg>
);
const GlobeIcon = () => (
  <svg {...svgProps} width={16} height={16}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
  </svg>
);
const XIcon = () => (
  <svg {...svgProps} width={20} height={20} fill="currentColor" stroke="none">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);
const GitHubIcon = () => (
  <svg {...svgProps} width={22} height={22} fill="currentColor" stroke="none">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06ff]+/g, "-")
    .replace(/^-+|-+$/g, "");

export default function DocsShell({
  children,
  initialLocale = "en",
}: {
  children: React.ReactNode;
  initialLocale?: Locale;
}) {
  const pathname = usePathname();
  const router = useRouter();

  /* ---- Locale lives in a cookie. The URL never changes. ---- */
  const [locale, setLocale] = useState<Locale>(initialLocale);
  useEffect(() => setLocale(initialLocale), [initialLocale]);

  const isAr = locale === "ar";
  const t = isAr ? UI.ar : UI.en;
  const sections = isAr ? sectionsAr : sectionsEn;
  const BASE = "/docs/v1.0.0";

  const toggleLocale = () => {
    const nextLocale: Locale = isAr ? "en" : "ar";
    document.cookie = `${LOCALE_COOKIE}=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
    setLocale(nextLocale);
    router.refresh(); // re-render server content with the new cookie
  };

  const activeSlug = pathname.split("/").pop() || "introduction";
  const activeSection = sections.find((s) =>
    s.items.some((i) => i.slug === activeSlug),
  )?.title;

  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      sections.map((s) => [s.title, s.title === activeSection]),
    ),
  );
  const [mod, setMod] = useState("CTRL");
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState("");

  const searchRef = useRef<HTMLInputElement>(null);
  const mainRef = useRef<HTMLElement>(null);

  const closeSearch = () => {
    setSearchOpen(false);
    setQuery("");
    setCursor(0);
  };

  /* Keyboard shortcuts + platform-aware modifier label */
  useEffect(() => {
    if (/Mac|iPhone|iPad/.test(navigator.platform)) setMod("⌘");
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === "Escape") {
        setSearchOpen(false);
        setQuery("");
        setCursor(0);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  /* Focus the search input when the modal opens */
  useEffect(() => {
    if (searchOpen) requestAnimationFrame(() => searchRef.current?.focus());
  }, [searchOpen]);

  /* Keep the active page's section expanded */
  useEffect(() => {
    if (activeSection) setOpen((v) => ({ ...v, [activeSection]: true }));
  }, [activeSection]);

  /* Build the "On this page" index from the rendered article */
  useEffect(() => {
    const root = mainRef.current;
    if (!root) return;
    const collect = () => {
      const els = Array.from(root.querySelectorAll<HTMLElement>(".docs-h2"));
      const used = new Set<string>();
      const next = els.map((el, i) => {
        const text = el.textContent?.trim() ?? "";
        if (!el.id) {
          let id = slugify(text) || `section-${i + 1}`;
          while (used.has(id)) id = `${id}-${i}`;
          el.id = id;
        }
        used.add(el.id);
        return { id: el.id, text };
      });
      setHeadings((prev) =>
        JSON.stringify(prev) === JSON.stringify(next) ? prev : next,
      );
    };
    collect();
    const mo = new MutationObserver(collect);
    mo.observe(root, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, [pathname]);

  /* Track which section is currently in view */
  useEffect(() => {
    if (!headings.length) {
      setActiveId("");
      return;
    }
    const els = headings
      .map((h) => document.getElementById(h.id))
      .filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-120px 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    setActiveId((prev) =>
      headings.some((h) => h.id === prev) ? prev : headings[0].id,
    );
    return () => io.disconnect();
  }, [headings]);

  /* Search results (flat list across all sections) */
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sections
      .flatMap((s) =>
        s.items
          .filter((i) =>
            `${i.title} ${i.slug} ${s.title}`.toLowerCase().includes(q),
          )
          .map((i) => ({ ...i, section: s.title })),
      )
      .slice(0, 30);
  }, [query, sections]);

  const flat = sections.flatMap((s) => s.items);
  const index = flat.findIndex((i) => i.slug === activeSlug);
  const prev = flat[index - 1];
  const next = flat[index + 1];

  const goTo = (slug: string) => {
    router.push(`${BASE}/${slug}`);
    closeSearch();
    setMobileOpen(false);
  };

  const onSearchKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((c) => Math.min(c + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((c) => Math.max(c - 1, 0));
    } else if (e.key === "Enter" && results[cursor]) {
      goTo(results[cursor].slug);
    }
  };

  return (
    <div
      className="lykos-docs"
      dir={isAr ? "rtl" : "ltr"}
      lang={isAr ? "ar" : "en"}
    >
      <a href="#docs-content" className="docs-skip">
        {t.skip}
      </a>

      {/* ===================== Navbar ===================== */}
      <header className="docs-topbar">
        <Link href={`${BASE}/introduction`} className="docs-brand">
          <img src={LOGO} alt="LykosJS" width={40} height={40} />
          <span className="docs-brand-text">
            LYKOS<span>JS</span>
          </span>
        </Link>

        <div className="docs-top-center">
          <button
            className="docs-nav-search"
            onClick={() => setSearchOpen(true)}
            aria-label={t.searchDocs}
          >
            <SearchIcon />
            <span className="docs-nav-search-label">{t.search}</span>
            <span className="docs-keys">
              <kbd>{mod}</kbd>
              <kbd>K</kbd>
            </span>
          </button>

          <a
            href="https://zenallaham.com"
            target="_blank"
            rel="noopener noreferrer"
            className="docs-nav-link"
          >
            <span className="docs-tag">{t.creator}</span>
            {t.developer}
          </a>

          <Link href="/benchmarks" className="docs-nav-link">
            {t.benchmarks}
          </Link>

          <Link href="/" className="docs-nav-link">
            {t.home}
          </Link>
          {/*
          <a
            href={`${REPO}/releases`}
            target="_blank"
            rel="noreferrer"
            className="docs-nav-link"
          >
            <span className="docs-tag">New</span>
            Releases
          </a>
         */}

          <Link href={`${BASE}/introduction`} className="docs-cta">
            {t.getStarted}
          </Link>
        </div>

        <div className="docs-top-icons">
          {/* Language toggle */}
          <button
            type="button"
            onClick={toggleLocale}
            className="docs-lang"
            aria-label={t.toggleLabel}
            title={t.toggleLabel}
          >
            <button className="language-toggle">
              <GlobeIcon />
              <span>{t.toggleText}</span>
            </button>
          </button>
          <a
            href="https://x.com/lykosjs"
            target="_blank"
            rel="noreferrer"
            aria-label="LykosJS on X"
          >
            <XIcon />
          </a>
          <a href={REPO} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GitHubIcon />
          </a>
          <span className="docs-divider" aria-hidden="true" />
          <span className="docs-version">v1.0.0</span>
          <button
            className="docs-mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={t.toggleNav}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div
          className="docs-backdrop"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* ===================== Search modal ===================== */}
      {searchOpen && (
        <div
          className="docs-modal-backdrop"
          onMouseDown={closeSearch}
          role="presentation"
        >
          <div
            className="docs-modal"
            role="dialog"
            aria-modal="true"
            aria-label={t.searchDocs}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="docs-modal-input">
              <SearchIcon />
              <input
                ref={searchRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setCursor(0);
                }}
                onKeyDown={onSearchKey}
                placeholder={t.searchDocs}
                aria-label={t.searchDocs}
              />
              <kbd className="inline-flex items-center justify-center rounded-md border border-main-color/25 bg-[#07152b] px-2 py-1 font-mono text-[11px] font-semibold text-white/70 shadow-[0_2px_0_rgba(7,139,250,0.2)]">
                ESC
              </kbd>
            </div>
            <div className="docs-modal-results">
              {results.map((r, i) => (
                <button
                  key={r.slug}
                  className={i === cursor ? "active" : ""}
                  onMouseEnter={() => setCursor(i)}
                  onClick={() => goTo(r.slug)}
                >
                  <b>{r.title}</b>
                  <small>{r.section}</small>
                </button>
              ))}
              {results.length === 0 && (
                <p className="docs-no-results">{t.noResults(query)}</p>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="docs-layout">
        {/* ===================== Sidebar ===================== */}

        <aside
          className={`docs-sidebar ${mobileOpen ? "is-open" : ""}`}
          aria-label={t.nav}
        >
          <nav className="docs-sidebar-scroll">
            {sections.map((section, index) => {
              const expanded = !!open[section.title];
              const Icon = sectionIcons[index] || BookOpen;

              return (
                <section className="docs-nav-section" key={section.title}>
                  <button
                    className={`docs-section-toggle ${
                      section.title === activeSection ? "has-active" : ""
                    }`}
                    aria-expanded={expanded}
                    onClick={() =>
                      setOpen((v) => ({
                        ...v,
                        [section.title]: !v[section.title],
                      }))
                    }
                  >
                    <span className="docs-section-icon">
                      <Icon size={15} strokeWidth={1.8} />
                    </span>

                    <span className="docs-section-label">{section.title}</span>

                    <b className={expanded ? "expanded" : ""}>
                      <ChevronIcon />
                    </b>
                  </button>

                  {expanded && (
                    <div className="docs-nav-items">
                      {section.items.map((item) => (
                        <Link
                          key={item.slug}
                          href={`${BASE}/${item.slug}`}
                          onClick={() => setMobileOpen(false)}
                          className={activeSlug === item.slug ? "active" : ""}
                          aria-current={
                            activeSlug === item.slug ? "page" : undefined
                          }
                        >
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </section>
              );
            })}
          </nav>
        </aside>

        {/* ===================== Article ===================== */}
        <main className="docs-main" id="docs-content" ref={mainRef}>
          <div className="docs-content-wrap">
            <div className="docs-page-actions">
              <CopyPage markdown={""} />
            </div>

            {children}

            <nav className="docs-page-nav" aria-label={t.pagination}>
              {prev ? (
                <Link href={`${BASE}/${prev.slug}`}>
                  <small>
                    <ArrowLeftIcon /> {t.previous}
                  </small>
                  <b>{prev.title}</b>
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link href={`${BASE}/${next.slug}`} className="next">
                  <small>
                    {t.next} <ArrowRightIcon />
                  </small>
                  <b>{next.title}</b>
                </Link>
              ) : (
                <span />
              )}
            </nav>

            <footer className="docs-footer">
              <span>{t.footerLeft}</span>
              <span>{t.footerRight}</span>
            </footer>
          </div>
        </main>

        {/* ===================== On this page ===================== */}
        <aside className="docs-right-rail" aria-label={t.onThisPage}>
          <div className="docs-on-this-page">
            {headings.length > 0 && (
              <>
                <small>{t.onThisPage}</small>
                <nav className="docs-toc">
                  {headings.map((h) => (
                    <a
                      key={h.id}
                      href={`#${h.id}`}
                      className={activeId === h.id ? "active" : ""}
                    >
                      {h.text}
                    </a>
                  ))}
                </nav>
              </>
            )}
          </div>
        </aside>
      </div>
      <Footer />
    </div>
  );
}
