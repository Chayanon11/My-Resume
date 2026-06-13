"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, ExternalLink, KeyRound } from "lucide-react";
import type { ResumeCase } from "@/data/types";
import { ui } from "@/data/resume";
import { useLang } from "@/lib/i18n";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export function CaseDetail({ item }: { item: ResumeCase }) {
  const { t } = useLang();

  const arch = [
    "Requirements",
    "Data Model",
    "API Layer",
    "Interface",
    "Report / Map",
  ];

  return (
    <>
      <SiteHeader home={false} />
      <main className="mx-auto max-w-[900px] px-6 py-16 md:px-10 md:py-24">
        <Link
          href="/#work"
          className="no-print mb-12 inline-flex items-center gap-2 font-mono text-[11px] tracking-widest text-muted transition-colors hover:text-main"
        >
          <ArrowLeft size={13} />
          {t(ui.nav.work)}
        </Link>

        {/* stamp */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-line-strong px-2.5 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span className="font-mono text-[10px] tracking-widest text-accent">
            {t(ui.caseDrawer.stamp)}
          </span>
        </div>

        {/* header */}
        <p className="font-mono text-[11px] tracking-widest text-soft">
          CASE {item.index}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-main md:text-5xl">
          {t(item.title)}
        </h1>
        <p className="mt-3 font-mono text-xs text-accent">
          {t(item.role)} · {item.org} · {item.period}
        </p>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">
          {t(item.summary)}
        </p>

        {item.image && (
          <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden rounded-(--radius-md) border border-line">
            <Image
              src={item.image}
              alt={t(item.title)}
              fill
              sizes="(max-width: 900px) 100vw, 820px"
              priority
              className="object-cover"
            />
          </div>
        )}

        {item.credentials && (
          <div className="mt-6 inline-flex items-center gap-2 rounded-(--radius-sm) border border-line bg-panel px-3 py-2.5">
            <KeyRound size={14} className="text-accent" />
            <span className="font-mono text-xs text-muted">
              {item.credentials}
            </span>
          </div>
        )}

        {/* problem */}
        <Section label={`01 / ${t(ui.caseDrawer.problem)}`}>
          <p className="max-w-2xl text-base leading-relaxed text-muted">
            {t(item.problem)}
          </p>
        </Section>

        {/* architecture scroll reveal */}
        <Section label="02 / ARCHITECTURE">
          <div className="flex flex-col gap-2">
            {arch.map((node, i) => (
              <motion.div
                key={node}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="flex w-full items-center justify-between rounded-(--radius-sm) border border-line bg-panel px-4 py-3">
                  <span className="font-mono text-sm text-main">{node}</span>
                  <span className="font-mono text-[10px] text-soft">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* built */}
        <Section label={`03 / ${t(ui.caseDrawer.built)}`}>
          <ul className="space-y-3">
            {item.built.map((b, i) => (
              <li
                key={i}
                className="flex gap-3 text-base leading-relaxed text-muted"
              >
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                {t(b)}
              </li>
            ))}
          </ul>
        </Section>

        {/* stack */}
        <Section label={`04 / ${t(ui.caseCard.stack)}`}>
          <div className="flex flex-wrap gap-2">
            {item.stack.map((s) => (
              <span
                key={s}
                className="rounded-full border border-line-strong px-3 py-1.5 font-mono text-xs text-muted"
              >
                {s}
              </span>
            ))}
          </div>
        </Section>

        {/* decisions */}
        <Section label={`05 / ${t(ui.caseDrawer.decisions)}`}>
          <div className="space-y-4">
            {item.decisions.map((d, i) => (
              <div
                key={i}
                className="rounded-(--radius-sm) border border-line bg-panel p-5"
              >
                <p className="font-mono text-[10px] tracking-widest text-accent">
                  {t(ui.caseDrawer.decision)}
                </p>
                <p className="mt-1 text-base font-medium text-main">
                  {t(d.title)}
                </p>
                <p className="mt-3 font-mono text-[10px] tracking-widest text-soft">
                  {t(ui.caseDrawer.reason)}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {t(d.reason)}
                </p>
              </div>
            ))}
          </div>
        </Section>

        {/* impact */}
        <Section label={`06 / ${t(ui.caseDrawer.impact)}`}>
          <ul className="space-y-3">
            {item.impact.map((b, i) => (
              <li
                key={i}
                className="flex gap-3 text-base leading-relaxed text-muted"
              >
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-olive" />
                {t(b)}
              </li>
            ))}
          </ul>
        </Section>

        {item.links && item.links.length > 0 && (
          <div className="mt-12 flex flex-wrap gap-3">
            {item.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-(--radius-sm) bg-invert px-4 py-2.5 text-xs font-medium text-invert-text transition-opacity hover:opacity-90"
              >
                {t(ui.caseDrawer.visitLive)}
                <ExternalLink size={13} />
              </a>
            ))}
          </div>
        )}

        <Link
          href="/#work"
          className="no-print mt-16 inline-flex items-center gap-2 font-mono text-[11px] tracking-widest text-muted transition-colors hover:text-main"
        >
          {t(ui.nav.work)}
          <ArrowRight size={13} />
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}

function Section({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-16 border-t border-line pt-10">
      <p className="label-mono mb-6">{label}</p>
      {children}
    </div>
  );
}
