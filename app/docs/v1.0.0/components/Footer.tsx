
import Link from "next/link";
import { BookOpen, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const links = [
  {
    label: "Documentation",
    href: "/docs/v1.0.0/introduction",
    external: false,
    icon: BookOpen,
  },
  {
    label: "GitHub",
    href: "https://github.com/lykosjs/lykos",
    external: true,
    icon: FaGithub,
  },
  {
    label: "X",
    href: "https://x.com/lykosjs",
    external: true,
    icon: ({ size }: { size?: number }) => (
      <svg
        width={size ?? 15}
        height={size ?? 15}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.4l7.3-8.4L1.9 2h6.5l4.5 6.8L18.9 2Zm-1.1 18h1.7L7.4 3.9H5.6L17.8 20Z" />
      </svg>
    ),
  },
];

const Footer = () => {
  return (
    <footer className="relative isolate overflow-hidden border-t border-white/[0.07] bg-[#15171c] px-6 py-14 text-center text-sm">

      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {/* Blue ambient light */}
        <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/[0.07] blur-[110px]" />

        {/* Wolf watermark */}
        <div className="absolute inset-0 flex items-center justify-center">
          <img
            src="/favicon.ico"
            alt=""
            aria-hidden="true"
            className="h-[240px] w-[240px] scale-[1.8] object-contain opacity-[0.035] grayscale"
          />
        </div>

        {/* Subtle top fade */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#15171c] to-transparent" />
      </div>

      <div className="relative mx-auto flex max-w-[1240px] flex-col items-center gap-6">

        {/* Brand */}
        <Link
          href="/"
          className="text-base font-bold tracking-[0.2em] text-white transition-colors duration-200 hover:text-main-color"
        >
          LYKOS<span className="text-main-color">JS</span>
        </Link>

        {/* Navigation */}
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4"
        >
          {links.map((item) => {
            const Icon = item.icon;

            const content = (
              <>
                <Icon size={15} />
                <span>{item.label}</span>
                {item.external && (
                  <ArrowUpRight size={11} className="opacity-40" />
                )}
              </>
            );

            const className =
              "inline-flex items-center gap-2 text-[13px] text-white/45 transition-colors duration-200 hover:text-main-color focus-visible:text-main-color focus-visible:outline-none";

            return item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
              >
                {content}
              </a>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className={className}
              >
                {content}
              </Link>
            );
          })}
        </nav>

        {/* Copyright */}
        <div className="flex flex-col items-center gap-2 pt-1">
          <p className="text-[13px] text-white/40">
            © 2026 LykosJS. Released under the MIT License.
          </p>

          <p className="text-[13px] text-white/40">
            Built with care by{" "}
            <a
              href="https://zenallaham.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white/70 transition-colors hover:text-main-color"
            >
              Zen Allaham
              <ArrowUpRight size={12} className="ml-1 inline-block" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
