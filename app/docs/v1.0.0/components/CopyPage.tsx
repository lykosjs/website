"use client";

import { useEffect, useRef, useState } from "react";
import { BsClaude, BsOpenai } from "react-icons/bs";

type Locale = "en" | "ar";
type Provider = "chatgpt" | "claude";
type Status = "idle" | "copied" | "paste";

interface CopyPageProps {
  /** Optional: pass your own Markdown. If empty, it is built from the rendered page. */
  markdown?: string;
  locale?: Locale;
}

/* ===========================================================
   Texts
   =========================================================== */

const T = {
  en: {
    copyPage: "Copy page",
    copied: "Copied!",
    paste: "Copied, paste it in the chat",
    copyMd: "Copy Markdown",
    chatgpt: "Open in ChatGPT",
    claude: "Open in Claude",
    close: "Close menu",
  },
  ar: {
    copyPage: "نسخ الصفحة",
    copied: "تم النسخ!",
    paste: "تم النسخ، الصقه في المحادثة",
    copyMd: "نسخ Markdown",
    chatgpt: "فتح في ChatGPT",
    claude: "فتح في Claude",
    close: "إغلاق القائمة",
  },
} as const;

/* ===========================================================
   AI prompt
   The prompt carries the link of the docs page, so the AI can
   open it. The page content is added as a fallback when it fits.
   =========================================================== */

const PROMPT_TEXT = {
  en: {
    open: (url: string) =>
      `Please open and read this LykosJS documentation page:\n${url}`,
    read: "Please read the following LykosJS documentation page.",
    task: "Explain it to me clearly: what it covers, the key concepts, and how I would use it in practice. Add short code examples where they help.",
    fallback:
      "If you cannot open the link, use the page content below instead.",
    paste: "I am pasting the page content right below.",
  },
  ar: {
    open: (url: string) => `افتح واقرأ صفحة توثيق LykosJS هذه:\n${url}`,
    read: "اقرأ صفحة توثيق LykosJS التالية.",
    task: "اشرحها لي بوضوح: ما الذي تغطيه، وما أهم المفاهيم فيها، وكيف أستخدمها عملياً. أضف أمثلة كود قصيرة عند الحاجة.",
    fallback: "إذا لم تستطع فتح الرابط، استخدم محتوى الصفحة التالي:",
    paste: "سألصق محتوى الصفحة أدناه مباشرة.",
  },
} as const;

/**
 * @param url  Public link of the page, or null when the AI cannot reach it (localhost).
 * @param md   Page content to include, or null to send the link only.
 */
function buildPrompt(locale: Locale, url: string | null, md: string | null) {
  const s = PROMPT_TEXT[locale];
  const head = [url ? s.open(url) : s.read, s.task].join("\n\n");

  if (!md) return head;

  return `${head}\n\n${url ? `${s.fallback}\n\n` : ""}---\n\n${md}`;
}

/** Link-less, content-less prompt: the user pastes the page after it. */
function buildPastePrompt(locale: Locale) {
  const s = PROMPT_TEXT[locale];
  return `${[s.read, s.task, s.paste].join("\n\n")}\n\n`;
}

/** Longest URL we are willing to open. Longer prompts drop the page content. */
const MAX_URL_LENGTH = 6000;

/** The current docs page, without query string or hash. */
function getPageUrl() {
  return `${location.origin}${location.pathname}`;
}

/** localhost / LAN hosts cannot be opened by ChatGPT or Claude. */
function isPublicHost() {
  const h = location.hostname;
  if (h === "localhost" || h === "127.0.0.1" || h === "0.0.0.0") return false;
  if (h === "[::1]" || h.endsWith(".local")) return false;
  if (/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(h)) return false;
  return true;
}

/* ===========================================================
   DOM → Markdown
   =========================================================== */

const SKIP_SELECTORS = [
  ".docs-breadcrumb",
  ".docs-eyebrow",
  ".docs-rule",
  ".docs-page-actions",
  ".docs-page-nav",
  ".docs-footer",
  ".docs-code-copy",
];
const SKIP_TAGS = new Set([
  "script",
  "style",
  "button",
  "svg",
  "nav",
  "noscript",
]);
const BLOCK_TAGS = new Set([
  "p",
  "ul",
  "ol",
  "pre",
  "table",
  "blockquote",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "div",
  "section",
  "article",
  "figure",
  "hr",
]);

const clean = (s: string) =>
  s
    .replace(/[ \t]+/g, " ")
    .replace(/ *\n */g, "\n")
    .trim();

function inline(node: Node): string {
  if (node.nodeType === Node.TEXT_NODE) {
    return (node.textContent ?? "").replace(/\s+/g, " ");
  }
  if (!(node instanceof HTMLElement)) return "";

  const tag = node.tagName.toLowerCase();
  if (SKIP_TAGS.has(tag)) return "";

  const inner = () => Array.from(node.childNodes).map(inline).join("");

  switch (tag) {
    case "code":
      return `\`${node.textContent ?? ""}\``;
    case "strong":
    case "b":
      return `**${inner().trim()}**`;
    case "em":
    case "i":
      return `*${inner().trim()}*`;
    case "br":
      return "\n";
    case "a": {
      const href = node.getAttribute("href") ?? "";
      const text = inner().trim();
      if (!href || !text) return text;
      const abs = href.startsWith("/") ? `${location.origin}${href}` : href;
      return `[${text}](${abs})`;
    }
    default:
      return inner();
  }
}

function list(el: HTMLElement, depth: number): string {
  const ordered = el.tagName.toLowerCase() === "ol";
  const pad = "  ".repeat(depth);
  const lines: string[] = [];
  let n = 1;

  for (const li of Array.from(el.children)) {
    if (li.tagName.toLowerCase() !== "li") continue;

    const marker = ordered ? `${n++}.` : "-";
    const text: string[] = [];
    const nested: string[] = [];

    li.childNodes.forEach((child) => {
      if (
        child instanceof HTMLElement &&
        ["ul", "ol"].includes(child.tagName.toLowerCase())
      ) {
        nested.push(list(child, depth + 1));
      } else {
        text.push(inline(child));
      }
    });

    lines.push(`${pad}${marker} ${clean(text.join(""))}`);
    lines.push(...nested);
  }

  return lines.join("\n");
}

function table(el: HTMLElement): string {
  const rows = Array.from(el.querySelectorAll("tr")).map((tr) =>
    Array.from(tr.children).map((cell) =>
      clean(inline(cell)).replace(/\|/g, "\\|").replace(/\n/g, " "),
    ),
  );
  if (!rows.length) return "";

  const width = Math.max(...rows.map((r) => r.length));
  const normalized = rows.map((r) =>
    Array.from({ length: width }, (_, i) => r[i] ?? ""),
  );
  const [head, ...body] = normalized;

  return [
    `| ${head.join(" | ")} |`,
    `| ${head.map(() => "---").join(" | ")} |`,
    ...body.map((r) => `| ${r.join(" | ")} |`),
  ].join("\n");
}

function codeBlock(el: HTMLElement): string {
  const isTerminal = el.classList.contains("docs-terminal");
  const lang = isTerminal
    ? "bash"
    : (el.querySelector(".docs-code-lang")?.textContent ?? "")
        .trim()
        .toLowerCase();
  const file = el.querySelector(".docs-code-file b")?.textContent?.trim();

  const lineEls = el.querySelectorAll(".docs-code-text");
  const pre = el.tagName.toLowerCase() === "pre" ? el : el.querySelector("pre");

  const code = lineEls.length
    ? Array.from(lineEls)
        .map((l) => l.textContent ?? "")
        .join("\n")
    : (pre?.textContent ?? el.textContent ?? "");

  const body = code.replace(/\n+$/, "");
  const fence = body.includes("```") ? "````" : "```";

  return `${file ? `**${file}**\n\n` : ""}${fence}${lang}\n${body}\n${fence}`;
}

function renderBlock(el: HTMLElement): string {
  const tag = el.tagName.toLowerCase();

  if (SKIP_TAGS.has(tag) || el.getAttribute("aria-hidden") === "true")
    return "";
  if (SKIP_SELECTORS.some((s) => el.matches(s))) return "";

  if (/^h[1-6]$/.test(tag)) {
    return `${"#".repeat(Number(tag[1]))} ${clean(inline(el))}`;
  }
  if (el.classList.contains("docs-h2")) return `## ${clean(inline(el))}`;
  if (el.classList.contains("docs-h3")) return `### ${clean(inline(el))}`;

  if (
    tag === "pre" ||
    el.classList.contains("docs-code") ||
    el.classList.contains("docs-terminal")
  ) {
    return codeBlock(el);
  }

  if (tag === "table") return table(el);
  if (el.classList.contains("docs-table-wrap")) {
    const t = el.querySelector("table");
    return t ? table(t) : "";
  }

  if (tag === "ul" || tag === "ol") return list(el, 0);
  if (tag === "p") return clean(inline(el));
  if (tag === "hr") return "---";

  if (tag === "img") {
    const alt = el.getAttribute("alt") ?? "";
    const src = el.getAttribute("src") ?? "";
    return src ? `![${alt}](${src})` : "";
  }

  if (tag === "blockquote") {
    return blocks(el)
      .join("\n\n")
      .split("\n")
      .map((l) => `> ${l}`)
      .join("\n");
  }

  if (el.classList.contains("docs-note")) {
    const labelEl = el.querySelector(":scope > b");
    const label = clean(labelEl?.textContent ?? "Note");
    const body = clean(
      Array.from(el.childNodes)
        .filter((n) => n !== labelEl)
        .map(inline)
        .join(""),
    );
    return `> **${label}:** ${body}`;
  }

  if (el.classList.contains("docs-feature-grid")) {
    return Array.from(el.querySelectorAll("article"))
      .map((a) => {
        const title = clean(a.querySelector("b")?.textContent ?? "");
        const desc = clean(a.querySelector("p")?.textContent ?? "");
        return `- **${title}**${desc ? `: ${desc}` : ""}`;
      })
      .join("\n");
  }

  const hasBlockChild = Array.from(el.children).some((c) =>
    BLOCK_TAGS.has(c.tagName.toLowerCase()),
  );
  if (hasBlockChild) return blocks(el).join("\n\n");

  return clean(inline(el));
}

function blocks(parent: Element): string[] {
  const out: string[] = [];
  for (const child of Array.from(parent.children)) {
    if (!(child instanceof HTMLElement)) continue;
    const md = renderBlock(child);
    if (md) out.push(md);
  }
  return out;
}

function pageToMarkdown(): string {
  const root =
    document.querySelector<HTMLElement>(".docs-article") ??
    document.querySelector<HTMLElement>("#docs-content .docs-content-wrap");
  if (!root) return "";

  const md = blocks(root)
    .join("\n\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return md ? `${md}\n\n---\nSource: ${getPageUrl()}\n` : "";
}

/* ===========================================================
   Clipboard (with a fallback for non-secure contexts)
   =========================================================== */

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
}

/* ===========================================================
   Component
   =========================================================== */

const itemClass =
  "flex w-full items-center cursor-pointer  gap-3 rounded-lg px-3 py-2.5 text-start text-sm text-[var(--d-text-soft)] transition-colors hover:bg-[var(--d-panel)] hover:text-[var(--d-text)]";

export default function CopyPage({ markdown, locale = "en" }: CopyPageProps) {
  const t = T[locale];

  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const flash = (next: Status) => {
    setStatus(next);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2500);
  };

  const getMarkdown = () => (markdown?.trim() ? markdown : pageToMarkdown());

  const copyMarkdown = async () => {
    const md = getMarkdown();
    setOpen(false);
    if (!md) return;

    if (await copyText(md)) flash("copied");
  };

  const openAI = (provider: Provider) => {
    const md = getMarkdown();
    if (!md) return;

    const base =
      provider === "chatgpt" ? "https://chatgpt.com/" : "https://claude.ai/new";

    const pageUrl = getPageUrl();
    const link = isPublicHost() ? pageUrl : null;

    const withQuery = (prompt: string) =>
      `${base}?q=${encodeURIComponent(prompt)}`;

    // Include the current documentation page URL and its content.
    const full = buildPrompt(locale, link, md);

    let prompt = full;
    let clipboard: string | null = null;
    let needsPaste = false;

    if (withQuery(full).length > MAX_URL_LENGTH) {
      if (link) {
        // Public page: send its URL only.
        prompt = buildPrompt(locale, link, null);
        clipboard = md;
      } else {
        // Local page: send the instructions and copy content.
        prompt = buildPastePrompt(locale);
        clipboard = md;
        needsPaste = true;
      }
    }

    // Open AI with the prompt containing the documentation URL.
    window.open(withQuery(prompt), "_blank", "noopener,noreferrer");

    if (clipboard) void copyText(clipboard);
    if (needsPaste) flash("paste");

    setOpen(false);
  };

  const done = status !== "idle";

  return (
    <div className="relative inline-flex mb-5">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="inline-flex items-center cursor-pointer gap-2 rounded-lg border border-[var(--d-line-strong)] bg-transparent px-3.5 py-1.5 text-sm font-medium text-[var(--d-text-soft)] transition-colors hover:border-[var(--d-dim)] hover:text-[var(--d-text)]"
      >
        {done ? (
          <>
            <svg
              className="h-4 w-4 text-[var(--d-green)]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="m5 12 4 4L19 6" />
            </svg>
            <span className="text-[var(--d-green)]">
              {status === "paste" ? t.paste : t.copied}
            </span>
          </>
        ) : (
          <>
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <rect x="8" y="8" width="13" height="13" rx="2" />
              <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
            </svg>
            {t.copyPage}
          </>
        )}

        <svg
          className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open && (
        <>
          <button
            type="button"
            aria-label={t.close}
            className="fixed inset-0 z-40 cursor-default"
            onClick={() => setOpen(false)}
          />

          <div
            role="menu"
            className="absolute end-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-xl border border-[var(--d-line-strong)] bg-[var(--d-bg-soft)] p-1.5 shadow-2xl shadow-black/40"
          >
            <button
              type="button"
              role="menuitem"
              onClick={copyMarkdown}
              className={itemClass}
            >
              <svg
                className="h-4 w-4 text-[var(--d-dim)]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
              >
                <rect x="8" y="8" width="13" height="13" rx="2" />
                <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
              </svg>
              {t.copyMd}
            </button>

            <div className="my-1 h-px bg-[var(--d-line)]" />

            <button
              type="button"
              role="menuitem"
              onClick={() => openAI("chatgpt")}
              className={itemClass}
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-white/10 text-xs font-bold text-white">
                <BsOpenai />
              </span>
              {t.chatgpt}
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => openAI("claude")}
              className={itemClass}
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-orange-400/10 text-xs font-bold text-orange-300">
                <BsClaude />
              </span>
              {t.claude}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
