import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { docs, getDocSlugs } from "../lib/docs-content";
export function generateStaticParams() {
  return getDocSlugs().map((slug) => ({ slug }));
}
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
export default async function DocPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = docs[slug];
  if (!doc) notFound();
  return (
    <article className="docs-article">
      <div className="docs-breadcrumb">
        <span>DOCS</span>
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
