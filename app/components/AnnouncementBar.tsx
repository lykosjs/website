"use client";

import Link from "next/link";
import { Inter } from "next/font/google";
import { FiArrowUpRight } from "react-icons/fi";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export default function AnnouncementBar() {
  return (
    <div
      className={`${inter.className} relative z-70 bg-[#040406] text-white antialiased`}
    >
      <Link
        href="/releases/2.0.0"
        className="group flex h-10 items-center justify-center gap-5 px-4 text-[13px] leading-none tracking-[-0.01em] transition-colors duration-300 hover:bg-white/4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#cc9166]"
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <span className="font-semibold text-white">LykosJS</span>
          <span className="text-white/60">v2.0.0</span>

          <span aria-hidden="true" className="text-white/25">
            ·
          </span>

          <span className="bg-linear-to-r from-[#bfe3ff] to-[#4fa0ff] bg-clip-text font-medium text-transparent">
            AI Friendly
          </span>

          <span className="hidden text-white/45 sm:inline">
            Coming <time dateTime="2027-02-02">February 02, 2027</time>
          </span>
        </span>

        <span className="inline-flex shrink-0 items-center gap-1 font-medium text-white/70 transition-colors duration-300 group-hover:text-white">
          Release notes
          <FiArrowUpRight
            size={14}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </Link>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-white/15 to-transparent"
      />
    </div>
  );
}