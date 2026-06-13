"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ExternalLink, KeyRound, X } from "lucide-react";
import type { ResumeCase } from "@/data/types";
import { ui } from "@/data/resume";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type Lens = "story" | "system";

export function CaseDrawer({
  item,
  open,
  onClose,
}: {
  item: ResumeCase | null;
  open: boolean;
  onClose: () => void;
}) {
  const { t } = useLang();
  const [lens, setLens] = useState<Lens>("story");

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      setLens("story");
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
      window.addEventListener("keydown", onKey);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", onKey);
      };
    }
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && item && (
        <div className="no-print fixed inset-0 z-[90]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-invert/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 flex w-full max-w-xl flex-col border-l border-line-strong bg-bg max-md:max-w-full"
          >
            {/* header */}
            <div className="flex items-start justify-between gap-4 border-b border-line p-6 md:p-8">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-line-strong px-2.5 py-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <span className="font-mono text-[10px] tracking-widest text-accent">
                    {t(ui.caseDrawer.stamp)}
                  </span>
                </div>
                <p className="font-mono text-[11px] tracking-widest text-soft">
                  CASE {item.index}
                </p>
                <h2 className="mt-1 text-2xl font-medium leading-tight text-main">
                  {t(item.title)}
                </h2>
                <p className="mt-1 font-mono text-[11px] text-accent">
                  {t(item.role)} · {item.org} · {item.period}
                </p>
              </div>
              <button
                onClick={onClose}
                aria-label={t(ui.caseDrawer.close)}
                className="rounded-(--radius-sm) border border-line p-1.5 text-muted transition-colors hover:border-line-strong hover:text-main"
              >
                <X size={16} />
              </button>
            </div>

            {/* lens toggle */}
            <div className="flex gap-1 border-b border-line px-6 py-3 md:px-8">
              <LensButton
                active={lens === "story"}
                onClick={() => setLens("story")}
              >
                {t(ui.caseDrawer.storyLens)}
              </LensButton>
              <LensButton
                active={lens === "system"}
                onClick={() => setLens("system")}
              >
                {t(ui.caseDrawer.systemLens)}
              </LensButton>
            </div>

            {/* body */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8">
              {item.image && (
                <div className="relative mb-7 aspect-[16/9] w-full overflow-hidden rounded-(--radius-sm) border border-line">
                  <Image
                    src={item.image}
                    alt={t(item.title)}
                    fill
                    sizes="(max-width: 768px) 100vw, 576px"
                    className="object-cover"
                  />
                </div>
              )}
              {item.credentials && (
                <div className="mb-7 flex items-center gap-2 rounded-(--radius-sm) border border-line bg-panel px-3 py-2.5">
                  <KeyRound size={13} className="text-accent" />
                  <span className="font-mono text-[11px] text-muted">
                    {item.credentials}
                  </span>
                </div>
              )}
              {lens === "story" ? (
                <StoryLens item={item} />
              ) : (
                <SystemLens item={item} />
              )}
            </div>

            {/* footer */}
            <div className="flex flex-wrap items-center gap-3 border-t border-line p-6 md:px-8">
              <Link
                href={`/case/${item.slug}`}
                className="inline-flex items-center gap-1.5 rounded-(--radius-sm) bg-invert px-4 py-2.5 text-xs font-medium text-invert-text transition-opacity hover:opacity-90"
              >
                {t(ui.caseDrawer.openFullCase)}
                <ArrowUpRight size={14} />
              </Link>
              {item.links?.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-(--radius-sm) border border-line-strong px-4 py-2.5 text-xs text-muted transition-colors hover:text-main"
                >
                  {t(ui.caseDrawer.visitLive)}
                  <ExternalLink size={13} />
                </a>
              ))}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

function LensButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-(--radius-sm) px-3 py-1.5 font-mono text-[11px] tracking-widest transition-colors",
        active
          ? "bg-invert text-invert-text"
          : "text-muted hover:text-main",
      )}
    >
      {children}
    </button>
  );
}

function Block({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-7">
      <p className="label-mono mb-3">{label}</p>
      {children}
    </div>
  );
}

function StoryLens({ item }: { item: ResumeCase }) {
  const { t } = useLang();
  return (
    <div>
      <Block label={t(ui.caseDrawer.problem)}>
        <p className="text-sm leading-relaxed text-muted">{t(item.problem)}</p>
      </Block>
      <Block label={t(ui.caseDrawer.built)}>
        <ul className="space-y-2.5">
          {item.built.map((b, i) => (
            <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
              {t(b)}
            </li>
          ))}
        </ul>
      </Block>
      <Block label={t(ui.caseDrawer.impact)}>
        <ul className="space-y-2.5">
          {item.impact.map((b, i) => (
            <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-olive" />
              {t(b)}
            </li>
          ))}
        </ul>
      </Block>
    </div>
  );
}

function SystemLens({ item }: { item: ResumeCase }) {
  const { t } = useLang();
  return (
    <div>
      <Block label={t(ui.caseCard.stack)}>
        <div className="flex flex-wrap gap-1.5">
          {item.stack.map((s) => (
            <span
              key={s}
              className="rounded-full border border-line-strong px-2.5 py-1 font-mono text-[11px] text-muted"
            >
              {s}
            </span>
          ))}
        </div>
      </Block>
      <Block label={t(ui.caseDrawer.decisions)}>
        <div className="space-y-3">
          {item.decisions.map((d, i) => (
            <div
              key={i}
              className="rounded-(--radius-sm) border border-line bg-panel p-4"
            >
              <p className="font-mono text-[10px] tracking-widest text-accent">
                {t(ui.caseDrawer.decision)}
              </p>
              <p className="mt-1 text-sm font-medium text-main">{t(d.title)}</p>
              <p className="mt-2 font-mono text-[10px] tracking-widest text-soft">
                {t(ui.caseDrawer.reason)}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {t(d.reason)}
              </p>
            </div>
          ))}
        </div>
      </Block>
    </div>
  );
}
