import type { Metadata } from "next";
import { Suspense } from "react";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { docs, getDocSlugs } from "../lib/docs-content";
import { getDoc, readLocale, LOCALE_COOKIE } from "../lib/docs-content-ar";

export function generateStaticParams() {
  return getDocSlugs().map((slug) => ({ slug }));
}

// Metadata stays static (English) so it doesn't need the cookie.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = docs[slug];
  return {
    title: doc ? `${doc.title} — LykosJS Docs` : "Not found",
    description: doc?.description,
  };
}

async function DocContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const locale = readLocale((await cookies()).get(LOCALE_COOKIE)?.value);
  const { doc } = getDoc(slug, locale);
  if (!doc) notFound();

  return (
    <article className="docs-article">
      <div className="docs-breadcrumb">
        <span>{locale === "ar" ? "التوثيق" : "DOCS"}</span>
        <i>/</i>
        <span>V1.0.0</span>
        <i>/</i>
        <b>{doc.eyebrow}</b>
      </div>
      <div className="docs-eyebrow">
        <i />
        {doc.eyebrow}
      </div>
      <h1>{doc.title}</h1>
      <p className="docs-lead">{doc.description}</p>
      <div className="docs-rule" />
      <div className="docs-body">{doc.body}</div>
    </article>
  );
}

export default function DocPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <DocContent params={params} />
    </Suspense>
  );
}