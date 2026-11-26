"use client";

import {
  useEffect,
  useRef,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";

const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));

/** خط أصفر رفيع أعلى الصفحة يتبع تقدّم التمرير */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      el.style.transform = `scaleX(${max > 0 ? clamp(window.scrollY / max) : 0})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px]" aria-hidden="true">
      <div
        ref={ref}
        className="h-full origin-left bg-[#ffe600] shadow-[0_0_12px_#ffe600]"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}

type ScrollVarProps = {
  /**
   * sticky: يقيس التقدّم أثناء بقاء العنصر مثبّتاً (للمشاهد الطويلة)
   * pass:   يقيس التقدّم من دخول العنصر للشاشة حتى خروجه
   */
  mode?: "sticky" | "pass";
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  as?: ElementType;
};

/**
 * يكتب المتغيّر --p (من 0 إلى 1) على العنصر،
 * وكل الأبناء يستخدمونه في CSS مباشرة: calc(var(--p) * ...)
 */
export function ScrollVar({
  mode = "pass",
  className = "",
  style,
  children,
  as: Tag = "div",
}: ScrollVarProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      el.style.setProperty("--p", mode === "sticky" ? "0" : "1");
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p =
        mode === "sticky"
          ? clamp(-r.top / Math.max(1, r.height - vh))
          : clamp((vh - r.top) / (vh + r.height));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [mode]);

  return (
    <Tag ref={ref} className={className} style={{ ["--p" as string]: 0, ...style }}>
      {children}
    </Tag>
  );
}

/** نص تُضاء كلماته واحدة تلو الأخرى مع التمرير (يجب أن يكون داخل ScrollVar) */
export function WordReveal({
  text,
  className = "",
  from = 0.1,
  to = 0.7,
  highlight = [],
}: {
  text: string;
  className?: string;
  from?: number;
  to?: number;
  highlight?: string[];
}) {
  const words = text.split(/\s+/).filter(Boolean);
  const step = (to - from) / words.length;
  const inv = (1 / step).toFixed(2);

  return (
    <p className={className}>
      {words.map((w, i) => {
        const clean = w.replace(/[^\p{L}\p{N}]/gu, "");
        const hot = highlight.includes(clean);
        return (
          <span
            key={`${w}-${i}`}
            className={`mr-[0.26em] inline-block will-change-[opacity] ${hot ? "text-[#ffe600]" : ""}`}
            style={{
              opacity: `calc(0.16 + clamp(0, (var(--p) - ${(from + i * step).toFixed(4)}) * ${inv}, 1) * 0.84)`,
            }}
          >
            {w}
          </span>
        );
      })}
    </p>
  );
}