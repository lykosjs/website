"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Inter } from "next/font/google";
import Navbar from "../components/Navbar";
import ButtonTheme from "./components/ButtonTheme";

const inter = Inter({ subsets: ["latin"], display: "swap" });

/* -------------------------------------------------------------------------- */
/*  RELEASES                                                                  */
/*                                                                            */
/*  To add a new version, add ONE object to this array. That's all.           */
/*  - slug:        used for the link → /releases/{slug}                          */
/*  - image:       path inside /public (a gray block shows if it's missing)   */
/*  - date:        shown in the meta row (omit it for unreleased versions)    */
/*  - comingSoon:  shows "Coming soon" instead of the date                    */
/*  Cards are sorted by `order` (highest first).                              */
/* -------------------------------------------------------------------------- */

type Release = {
  version: string;
  slug: string;
  order: number;
  title: string;
  summary: string;
  image: string;
  readTime: string;
  date?: string;
  comingSoon?: boolean;
};

const releases: Release[] = [
  {
    version: "2.0.0",
    slug: "2.0.0",
    order: 3,
    title: "LykosJS 2.0.0: AI Friendly",
    summary:
      "A restructured framework with @lykosjs/ai, @lykosjs/mcp, AI skills for project templates and a redesigned validation system.",
    image: "/images/blog/2.0.0.png",
    readTime: "4 min read",
    comingSoon: true,
  },
  {
    version: "1.0.5",
    slug: "1.0.5",
    order: 2,
    title: "LykosJS 1.0.5: Client errors are no longer 500s",
    summary:
      "Fixed: LykosJS was converting 4xx client errors into 500 responses. The error handler now fully supports HTTP exceptions.",
    image: "/images/blog/1.0.5.png",
    readTime: "3 min read",
    date: "December 2026",
  },
  {
    version: "1.0.0",
    slug: "1.0.0",
    order: 1,
    title: "LykosJS 1.0.0: The first stable release",
    summary:
      "A lightweight HTTP core, modular architecture, validation, dependency injection and a CLI for Bun and TypeScript.",
    image: "/images/blog/1.0.0.webp",
    readTime: "4 min read",
    date: "2026",
  },
];

function Cover({
  src,
  alt,
  muted,
}: {
  src: string;
  alt: string;
  muted: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-[10/7] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900">
      {!failed && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          onError={() => setFailed(true)}
          className={`object-cover ${muted ? "opacity-60 saturate-50" : ""}`}
        />
      )}
    </div>
  );
}

function ReleaseCard({ release }: { release: Release }) {
  return (
    <Link
      href={`/releases/${release.slug}`}
      className="group flex h-full flex-col border border-neutral-200 bg-white transition-colors duration-200 hover:border-neutral-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black dark:border-neutral-800 dark:bg-neutral-950 dark:hover:border-neutral-600 dark:focus-visible:outline-white"
    >
      <Cover
        src={release.image}
        alt={`${release.title} cover`}
        muted={!!release.comingSoon}
      />

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center gap-3 text-[11px] text-neutral-500 dark:text-neutral-400">
          {release.comingSoon ? (
            <span className="inline-flex items-center gap-2 bg-[#F7DF1E] px-2.5 py-1.5 font-bold uppercase tracking-wide text-black shadow-[2px_2px_0px_#000]">
              Coming Soon
            </span>
          ) : (
            <span>{release.date}</span>
          )}

          <span className="h-3 w-px bg-neutral-300 dark:bg-neutral-700" />
          <span>{release.readTime}</span>
        </div>

        <h3 className="mt-3 text-base leading-snug font-semibold tracking-[-0.01em] text-neutral-950">
          {release.title}
        </h3>

        <p className="mt-2 text-[13px] leading-6 text-neutral-500">
          {release.summary}
        </p>
      </div>
    </Link>
  );
}

export default function ReleasesPage() {
  const sorted = [...releases].sort((a, b) => b.order - a.order);
  const oldest = sorted[sorted.length - 1];
  const newest = sorted[0];

  return (
    <main
      className={`${inter.className} min-h-screen bg-white text-neutral-950 antialiased selection:bg-neutral-900 selection:text-white dark:bg-neutral-950 dark:text-neutral-50 dark:selection:bg-white dark:selection:text-neutral-950`}
    >
      <Navbar />
      <div className="fixed right-6 top-24 z-50">
        <ButtonTheme />
      </div>
      <div className="mx-auto max-w-6xl px-6 pt-36 pb-32 sm:pt-44">
        <h1 className="text-center text-[clamp(64px,14vw,190px)] leading-[0.9] font-semibold tracking-[-0.07em]">
          Releases
        </h1>

        <div className="mt-14 border-t border-neutral-200 pt-3">
          <div className="flex items-center justify-between text-[11px] text-neutral-500">
            <span>v{oldest.version}</span>
            <span>v{newest.version}</span>
          </div>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map((release) => (
            <ReleaseCard key={release.slug} release={release} />
          ))}
        </div>
      </div>
    </main>
  );
}
