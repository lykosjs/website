import Link from "next/link";

const links = [
  { label: "Docs", href: "/docs/v1.0.0/introduction", external: false },
  { label: "GitHub", href: "https://github.com/lykosjs/lykos", external: true },
  { label: "X", href: "https://x.com/lykosjs", external: true },
];

const linkClass =
  "text-white/55 transition-colors hover:text-main-color focus-visible:text-main-color focus-visible:outline-none";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#020817] px-6 py-8 text-sm text-white/55">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="leading-relaxed">
          © 2026{" "}
          <Link href="/" className="font-semibold text-white hover:text-main-color">
            LykosJS
          </Link>
          . Released under the MIT License.
          <br className="hidden sm:block" />
          <span className="sm:ml-0">
            Built by{" "}
            <a
              href="https://zenallaham.com"
              target="_blank"
              rel="noopener noreferrer"
              title="Zen Allaham — Backend Engineer & Framework Builder"
              className="font-semibold text-white transition-colors hover:text-main-color"
            >
              Zen Allaham
            </a>
            .
          </span>
        </p>

        <nav aria-label="Footer" className="flex items-center gap-6">
          {links.map((l) =>
            l.external ? (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                {l.label}
              </a>
            ) : (
              <Link key={l.label} href={l.href} className={linkClass}>
                {l.label}
              </Link>
            ),
          )}
        </nav>
      </div>
    </footer>
  );
};

export default Footer;