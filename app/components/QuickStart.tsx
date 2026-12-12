import Image from "next/image";
import Link from "next/link";
import { Sora } from "next/font/google";
import { FiArrowRight } from "react-icons/fi";

/* ===========================================================
   QuickStart.tsx — LykosJS
   A black wave with a live blue edge, matching Welcome / Footer.
   =========================================================== */

const sora = Sora({ subsets: ["latin"], display: "swap" });

const images = {
  guide: "/favicon.ico",
};

const WAVE_TOP = "M0 70C140 20 300 10 470 40s330 60 520 30 350-50 546-10";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1677ff]";

export default function QuickStart() {
  return (
    <footer
      className={`${sora.className} pointer-events-none relative -mt-24 h-24 antialiased`}
    >
      {/* Blue light rising behind the crest */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-full bg-[radial-gradient(ellipse_at_50%_100%,rgba(0,82,255,.32),transparent_70%)]"
      />

      {/* Black wave with an electric edge */}
      <svg
        className="absolute inset-0 size-full overflow-visible"
        viewBox="0 0 1536 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="qs-edge" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#1677ff" stopOpacity="0" />
            <stop offset="0.3" stopColor="#2f8cff" />
            <stop offset="0.55" stopColor="#bfe3ff" />
            <stop offset="0.8" stopColor="#2f8cff" />
            <stop offset="1" stopColor="#1677ff" stopOpacity="0" />
          </linearGradient>
          <filter id="qs-glow" x="-5%" y="-80%" width="110%" height="260%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>

        <path d={`${WAVE_TOP}v70H0Z`} fill="#000" />

        <path
          d={WAVE_TOP}
          stroke="url(#qs-edge)"
          strokeWidth="5"
          fill="none"
          filter="url(#qs-glow)"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={WAVE_TOP}
          stroke="url(#qs-edge)"
          strokeWidth="1.5"
          fill="none"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Quick Start link */}
      <div className="absolute inset-x-0 bottom-7">
        <div className="mx-auto flex max-w-290 justify-center px-6 sm:justify-end">
          <Link
            href="/docs/installation"
            className={`group pointer-events-auto flex items-center gap-3.5 rounded-2xl bg-gradient-to-b from-[#061434]/95 to-[#01040d]/95 py-3 pr-6 pl-4 text-white shadow-[0_0_0_1px_rgba(47,140,255,.22),0_20px_60px_-15px_rgba(0,82,255,.55)] backdrop-blur-xl transition-[transform,box-shadow] duration-500 hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_rgba(91,176,255,.55),0_20px_80px_-10px_rgba(22,119,255,.85)] ${focusRing}`}
          >
            <Image
              src={images.guide}
              alt="LykosJS logo"
              width={32}
              height={32}
              unoptimized
              className="size-8 object-contain drop-shadow-[0_0_12px_#1677ff]"
            />

            <span className="grid gap-0.5">
              <strong className="text-[13px] font-semibold tracking-[-0.01em]">
                New to LykosJS?
              </strong>

              <small className="inline-flex items-center gap-1.5 text-xs text-white/55 transition-colors duration-500 group-hover:text-white/85">
                Start with our quick start guide
                <FiArrowRight
                  size={12}
                  strokeWidth={2.5}
                  aria-hidden="true"
                  className="text-[#2f8cff] transition-transform duration-300 group-hover:translate-x-1"
                />
              </small>
            </span>
          </Link>
        </div>
      </div>
    </footer>
  );
}