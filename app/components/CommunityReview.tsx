import type { CSSProperties } from "react";
import { FiHeart, FiMessageCircle } from "react-icons/fi";
import { Reveal } from "./welcome/Reveal";
import { ScrollVar, WordReveal } from "./welcome/Cinematic";

/* ============================================================
   CommunityReviews.tsx
   ثلاثة صفوف من البطاقات تمرّ عبر الشاشة بسرعات واتجاهات مختلفة:
   تختفي البطاقة من جهة وتظهر الأخرى من الجهة المقابلة.
   - يتوقف الصف عند مرور الماوس عليه.
   - الصفوف تنزاح أيضاً مع التمرير (Parallax أفقي).
   - لمن يفضّل تقليل الحركة: لا حركة، والصف قابل للتمرير يدوياً.

   ⚠️ البيانات والأسماء والصور أدناه وهمية (Placeholders) للعرض فقط.
   الصور من randomuser.me. استبدلها بآراء ومنشورات حقيقية قبل النشر.
   ============================================================ */

type Review = {
  name: string;
  handle: string;
  role: string;
  avatar: string;
  /** استخدم **نص** لإبراز عبارة بالأصفر */
  text: string;
  likes: number;
  replies: number;
  time: string;
};

const portrait = (gender: "men" | "women", n: number) =>
  `https://randomuser.me/api/portraits/${gender}/${n}.jpg`;

const reviews: Review[] = [
  {
    name: "Lena Markovic",
    handle: "@lenamarkovic",
    role: "Backend Engineer",
    avatar: portrait("women", 44),
    text: "Moved a small internal API over in an afternoon. **The module structure just makes sense**, and the Sponge errors made our standups way more fun.",
    likes: 248,
    replies: 18,
    time: "2d",
  },
  {
    name: "Omar Haddad",
    handle: "@omarbuilds",
    role: "Indie Hacker",
    avatar: portrait("men", 75),
    text: "Bun plus TypeScript with **almost zero setup**. `bun create riser-bob` and I was shipping routes in minutes.",
    likes: 192,
    replies: 11,
    time: "3d",
  },
  {
    name: "Priya Raman",
    handle: "@priyaraman_dev",
    role: "Full-stack Developer",
    avatar: portrait("women", 68),
    text: "Built-in validation is **refreshingly simple**. No more gluing three libraries together just to check a request body.",
    likes: 311,
    replies: 24,
    time: "4d",
  },
  {
    name: "Diego Alvarez",
    handle: "@diegoalvarez",
    role: "Tech Lead",
    avatar: portrait("men", 32),
    text: "The CLI generators are a **huge time saver**. New module, controller and router in a single command, and the structure stays consistent.",
    likes: 156,
    replies: 9,
    time: "5d",
  },
  {
    name: "Sofia Lindqvist",
    handle: "@sofialind",
    role: "Software Engineer",
    avatar: portrait("women", 12),
    text: "Honest benchmarks with the errors included? **That alone earned my trust.** The repo made it easy to reproduce everything.",
    likes: 427,
    replies: 36,
    time: "1w",
  },
  {
    name: "Kenji Watanabe",
    handle: "@kenji_w",
    role: "Platform Engineer",
    avatar: portrait("men", 52),
    text: "Chained routes with middleware sitting **right next to the handler**. Reads like plain English, and onboarding new teammates got easier.",
    likes: 134,
    replies: 7,
    time: "1w",
  },
  {
    name: "Amara Okafor",
    handle: "@amaraokafor",
    role: "Freelance Developer",
    avatar: portrait("women", 65),
    text: "Used it for a client project with auth, uploads and a few background jobs. **Stable, fast and genuinely fun** to work with.",
    likes: 289,
    replies: 21,
    time: "1w",
  },
  {
    name: "Tomás Ribeiro",
    handle: "@tomasribeiro",
    role: "Backend Developer",
    avatar: portrait("men", 85),
    text: "The docs are **short and to the point**. I read the quick start once and never had to go back.",
    likes: 98,
    replies: 5,
    time: "2w",
  },
  {
    name: "Yara Khalil",
    handle: "@yarakhalil",
    role: "CS Student",
    avatar: portrait("women", 32),
    text: "Perfect for learning backend. **Small enough to read the source**, structured enough to learn real architecture from.",
    likes: 367,
    replies: 29,
    time: "2w",
  },
  {
    name: "Noah Bennett",
    handle: "@noahbennett",
    role: "Startup CTO",
    avatar: portrait("men", 11),
    text: "We prototyped our MVP backend in a weekend. **Speed was never the bottleneck**, which is exactly what I want from a framework.",
    likes: 215,
    replies: 14,
    time: "2w",
  },
  {
    name: "Mei Lin Zhou",
    handle: "@meilinzhou",
    role: "Senior Engineer",
    avatar: portrait("women", 26),
    text: "Typed handlers, typed middleware, **no surprises at runtime**. This is how a TypeScript-first framework should feel.",
    likes: 174,
    replies: 12,
    time: "3w",
  },
  {
    name: "Lucas Moreau",
    handle: "@lucasmoreau",
    role: "DevOps Engineer",
    avatar: portrait("men", 46),
    text: "Tiny footprint and fast cold starts. **Deployment was painless**, and the 500 responses never leak internals. Nice touch.",
    likes: 142,
    replies: 8,
    time: "3w",
  },
  {
    name: "Hana Sato",
    handle: "@hana_codes",
    role: "Mobile & API Developer",
    avatar: portrait("women", 90),
    text: "I came for the SpongeBob jokes and stayed for the **clean modular design**. Rare combo.",
    likes: 403,
    replies: 33,
    time: "3w",
  },
  {
    name: "Ibrahim Yilmaz",
    handle: "@ibrahimyilmaz",
    role: "Backend Engineer",
    avatar: portrait("men", 22),
    text: "Coming from Express, the jump was **tiny**. Same mental model for routes, but with structure and types built in.",
    likes: 186,
    replies: 16,
    time: "1mo",
  },
  {
    name: "Chloe Dubois",
    handle: "@chloedubois",
    role: "Product Engineer",
    avatar: portrait("women", 21),
    text: "Our team finally has **one way to structure every feature**. Controller, router, module. Reviews got so much faster.",
    likes: 257,
    replies: 19,
    time: "1mo",
  },
  {
    name: "Rafael Costa",
    handle: "@rafacosta",
    role: "Open-source Contributor",
    avatar: portrait("men", 64),
    text: "Opened an issue on a Sunday night and **got a thoughtful reply the next morning**. The community around this is great.",
    likes: 321,
    replies: 27,
    time: "1mo",
  },
  {
    name: "Aisha Rahman",
    handle: "@aisharahman",
    role: "Data Platform Engineer",
    avatar: portrait("women", 55),
    text: "Wrapped a few internal data services with it. **Predictable error responses** made monitoring dead simple.",
    likes: 129,
    replies: 6,
    time: "1mo",
  },
  {
    name: "Viktor Novak",
    handle: "@viktornovak",
    role: "Staff Engineer",
    avatar: portrait("men", 36),
    text: "Opinionated where it matters, **flexible where it counts**. Exactly the balance I look for in a new framework.",
    likes: 233,
    replies: 17,
    time: "2mo",
  },
];

/** إعدادات الصفوف الثلاثة: السرعة (ثوانٍ لدورة كاملة)، الاتجاه، وإزاحة التمرير */
const rows: {
  items: Review[];
  dur: number;
  reverse: boolean;
  shift: number;
}[] = [
  { items: reviews.slice(0, 6), dur: 70, reverse: false, shift: -1 },
  { items: reviews.slice(6, 12), dur: 88, reverse: true, shift: 1 },
  { items: reviews.slice(12, 18), dur: 76, reverse: false, shift: -1 },
];

const css = `
@keyframes rv-marquee{from{transform:translate3d(0,0,0)}to{transform:translate3d(-50%,0,0)}}
.rv-track{animation:rv-marquee var(--dur,70s) linear infinite;will-change:transform}
.rv-rev{animation-direction:reverse}
.rv-row:hover .rv-track,.rv-row:focus-within .rv-track{animation-play-state:paused}
@media (prefers-reduced-motion:reduce){
  .rv-track{animation:none}
  .rv-row{overflow-x:auto!important}
}
`;

/** يحوّل **نص** إلى عبارة مميّزة و`كود` إلى وسم كود */
function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, i) =>
        i % 2 ? (
          <strong key={i} className="font-semibold text-[#ffe600]">
            {part}
          </strong>
        ) : (
          <span key={i}>
            {part.split("`").map((p, j) =>
              j % 2 ? (
                <code
                  key={j}
                  className="rounded-md border border-white/15 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[0.86em] text-white"
                >
                  {p}
                </code>
              ) : (
                <span key={j}>{p}</span>
              ),
            )}
          </span>
        ),
      )}
    </>
  );
}

function ReviewCard({ r }: { r: Review }) {
  return (
    <article className="group w-[320px] shrink-0 pr-5 sm:w-[400px]">
      <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#050505] p-6 transition duration-500 group-hover:border-[#ffe600]/60 group-hover:shadow-[0_0_70px_-20px_rgba(255,230,0,0.45)]">
        <span
          className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-[#ffe600] shadow-[0_0_14px_#ffe600] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
          aria-hidden="true"
        />

        <header className="flex items-center gap-3.5">
          <img
            src={r.avatar}
            alt={`${r.name} avatar`}
            width={44}
            height={44}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="size-11 shrink-0 rounded-full border border-white/20 object-cover grayscale transition duration-500 group-hover:border-[#ffe600] group-hover:grayscale-0"
          />
          <div className="min-w-0">
            <p className="m-0 truncate text-[15px] font-semibold tracking-[-0.02em] text-white">
              {r.name}
            </p>
            <p className="m-0 truncate text-[12px] text-white/45">
              {r.handle} <span className="text-white/25">·</span> {r.role}
            </p>
          </div>
        </header>

        <blockquote className="m-0 mt-5 text-[15px] leading-[1.65] text-white/70">
          <RichText text={r.text} />
        </blockquote>

        <footer className="mt-6 flex items-center gap-5 text-[12px] text-white/40">
          <span className="inline-flex items-center gap-1.5 transition-colors duration-300 group-hover:text-[#ffe600]">
            <FiHeart size={14} aria-hidden="true" />
            {r.likes}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <FiMessageCircle size={14} aria-hidden="true" />
            {r.replies}
          </span>
          <span className="ml-auto tracking-[0.2em] uppercase">{r.time}</span>
        </footer>
      </div>
    </article>
  );
}

export default function CommunityReviews() {
  return (
    <section
      aria-labelledby="reviews-title"
      className="relative overflow-x-clip bg-black text-white antialiased"
    >
      <style>{css}</style>

      {/* مخروط ضوء علوي */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[55%]"
        style={{
          background:
            "conic-gradient(from 180deg at 50% -10%, transparent 158deg, rgba(255,230,0,0.14) 180deg, transparent 202deg)",
          WebkitMaskImage:
            "linear-gradient(to bottom, #000 0%, transparent 85%)",
          maskImage: "linear-gradient(to bottom, #000 0%, transparent 85%)",
        }}
        aria-hidden="true"
      />

      <div className="relative py-[14vh]">
        {/* ---------------- Heading ---------------- */}
        <div className="mx-auto max-w-[1240px] px-6">
          <ScrollVar mode="pass" className="max-w-[980px]">
            <Reveal>
              <span className="inline-flex items-center gap-4 text-[12px] font-semibold tracking-[0.32em] text-[#ffe600] uppercase">
                <span className="h-px w-10 bg-[#ffe600]" aria-hidden="true" />
                Community reviews
              </span>
            </Reveal>

            <h2>
              <WordReveal
                text="What the community is saying."
                from={0.14}
                to={0.46}
                highlight={["community"]}
                className="mt-7 text-[clamp(44px,8.4vw,136px)] leading-[0.95] font-semibold tracking-[-0.05em]"
              />
            </h2>
            <span id="reviews-title" className="sr-only">
              What the community is saying.
            </span>

            <Reveal delay={150}>
              <p className="mt-9 max-w-[560px] text-[clamp(16px,1.5vw,20px)] leading-[1.65] text-white/60">
                Notes, posts and honest feedback from developers building with
                RiserBob.
              </p>
            </Reveal>
          </ScrollVar>
        </div>

        {/* ---------------- Rows ---------------- */}
        <ScrollVar mode="pass" className="mt-[10vh] grid gap-5">
          {rows.map((row, i) => (
            <div
              key={i}
              className="rv-row relative overflow-hidden"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0, #000 12%, #000 88%, transparent 100%)",
                maskImage:
                  "linear-gradient(to right, transparent 0, #000 12%, #000 88%, transparent 100%)",
              }}
            >
              {/* إزاحة أفقية مرتبطة بالتمرير */}
              <div
                className="will-change-transform"
                style={{
                  transform: `translateX(calc((var(--p) - 0.5) * ${row.shift * 220}px))`,
                }}
              >
                <div
                  className={`rv-track flex w-max ${row.reverse ? "rv-rev" : ""}`}
                  style={
                    { ["--dur" as string]: `${row.dur}s` } as CSSProperties
                  }
                >
                  <div className="flex shrink-0">
                    {row.items.map((r) => (
                      <ReviewCard key={r.handle} r={r} />
                    ))}
                  </div>
                  {/* نسخة ثانية لتكرار سلس بلا فراغ */}
                  <div className="flex shrink-0" aria-hidden="true">
                    {row.items.map((r) => (
                      <ReviewCard key={r.handle} r={r} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </ScrollVar>
      </div>
    </section>
  );
}
