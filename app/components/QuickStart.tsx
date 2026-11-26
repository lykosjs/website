import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

const images = {
  guide: "/favicon.ico",
};

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-brand";

export default function QuickStart() {
  return (
    <footer className="pointer-events-none relative -mt-24 h-24">
      {/* Yellow Wave */}
      <svg
        className="absolute inset-0 size-full"
        viewBox="0 0 1536 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 70C140 20 300 10 470 40s330 60 520 30 350-50 546-10v70H0Z"
          fill="#078bfa"
        />
      </svg>

      {/* Quick Start Card */}
      <div className="absolute inset-x-0 bottom-7">
        <div className="mx-auto flex max-w-290 justify-center px-6 sm:justify-end">
          <Link
            href="/docs/installation"
            className={`pointer-events-auto flex items-center gap-3 rounded-xl border border-line bg-[rgba(8,13,30,0.96)] py-2.5 pr-5 pl-3.5 transition duration-150 hover:-translate-y-0.5 hover:border-brand ${focusRing}`}
          >
            <Image
              src={images.guide}
              alt="LykosJS logo"
              width={32}
              height={32}
              className="rounded-lg object-cover"
            />

            <span className="grid gap-0.5">
              <strong className="text-[13px] font-semibold">
                New to LykosJS?
              </strong>

              <small className="inline-flex items-center gap-1.5 text-xs text-[#cfd5e6]">
                Start with our quick start guide
                <FiArrowRight
                  size={12}
                  strokeWidth={2.5}
                  className="text-brand"
                />
              </small>
            </span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
