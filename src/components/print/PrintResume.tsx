"use client";

import { Printer } from "lucide-react";
import { profile } from "@/data/resume";
import { cases } from "@/data/cases";
import { stackGroups } from "@/data/stack";
import { experience } from "@/data/experience";
import { useLang } from "@/lib/i18n";

// Plain, black-and-white, A4-friendly resume for HR. No animation.
export function PrintResume() {
  const { lang, t, toggleLang } = useLang();

  return (
    <div className="mx-auto max-w-[820px] px-8 py-10 text-main print:px-0 print:py-0">
      {/* controls — hidden on print */}
      <div className="no-print mb-8 flex items-center gap-3">
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-(--radius-sm) bg-invert px-4 py-2.5 text-xs font-medium text-invert-text"
        >
          <Printer size={14} />
          Print / Save as PDF
        </button>
        <button
          onClick={toggleLang}
          className="rounded-(--radius-sm) border border-line-strong px-3 py-2.5 font-mono text-[11px] tracking-widest text-muted"
        >
          {lang === "en" ? "ภาษาไทย" : "English"}
        </button>
      </div>

      {/* header */}
      <header className="border-b-2 border-main pb-4">
        <h1 className="text-3xl font-semibold tracking-tight">{profile.name}</h1>
        <p className="mt-1 text-sm text-muted">{t(profile.title)}</p>
        <p className="mt-2 text-xs text-muted">
          {profile.email} · {profile.github.replace("https://", "")} ·{" "}
          {t(profile.location)}
        </p>
      </header>

      {/* summary */}
      <section className="mt-6">
        <p className="text-sm leading-relaxed text-muted">{t(profile.intro)}</p>
      </section>

      {/* experience */}
      <PrintSection title={lang === "en" ? "Experience" : "ประสบการณ์ทำงาน"}>
        {experience.map((job, i) => (
          <div key={i} className="mb-4 break-inside-avoid">
            <div className="flex items-baseline justify-between">
              <h3 className="text-sm font-semibold">{t(job.role)}</h3>
              <span className="text-xs text-muted">{job.period}</span>
            </div>
            <p className="text-xs italic text-muted">{job.company}</p>
            {job.projects.map((p, pi) => (
              <div key={pi} className="mt-1">
                <p className="text-xs font-medium text-main">{p.name}</p>
                <ul className="ml-3 list-disc">
                  {p.highlights.slice(0, 4).map((h, hi) => (
                    <li key={hi} className="text-xs leading-relaxed text-muted">
                      {t(h)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ))}
      </PrintSection>

      {/* selected work */}
      <PrintSection title={lang === "en" ? "Selected Work" : "ผลงานที่คัดมา"}>
        {cases
          .filter((c) => c.kind === "project")
          .map((c) => (
            <div key={c.slug} className="mb-2 text-xs">
              <span className="font-medium text-main">{t(c.title)}</span>
              <span className="text-muted"> — {c.stack.slice(0, 4).join(", ")}</span>
              {c.links?.[0] && (
                <span className="text-muted">
                  {" "}
                  · {c.links[0].href.replace("https://", "")}
                </span>
              )}
            </div>
          ))}
      </PrintSection>

      {/* stack */}
      <PrintSection title={lang === "en" ? "Technical Stack" : "สแต็กที่ใช้"}>
        {stackGroups.map((g) => (
          <p key={g.key} className="mb-1 text-xs">
            <span className="font-medium text-main">{t(g.label)}: </span>
            <span className="text-muted">
              {g.items.map((i) => i.name).join(", ")}
            </span>
          </p>
        ))}
      </PrintSection>
    </div>
  );
}

function PrintSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-6">
      <h2 className="mb-3 border-b border-line-strong pb-1 text-xs font-semibold uppercase tracking-widest">
        {title}
      </h2>
      {children}
    </section>
  );
}
