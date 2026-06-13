import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { cases, getCase } from "@/data/cases";
import { CaseDetail } from "@/components/case/CaseDetail";

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getCase(slug);
  if (!item) return { title: "Case not found" };
  return {
    title: `${item.title.en} — Chayanon Bharasarn`,
    description: item.summary.en,
  };
}

export default async function CasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getCase(slug);
  if (!item) notFound();
  return <CaseDetail item={item} />;
}
