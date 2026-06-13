"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { experience } from "@/data/experience";
import { ui } from "@/data/resume";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import { SectionFrame } from "@/components/layout/SectionFrame";

export function Experience() {
  const { t } = useLang();
  // first job expanded by default
  const [open, setOpen] = useState<number | null>(0);

  return (
    <SectionFrame id="experience" index="04" label={t(ui.sections.experience)}>
      <div className="divide-y divide-line border-y border-line">
        {experience.map((job, i) => {
          const isOpen = open === i;
          return (
            <div key={i}>
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-start justify-between gap-4 py-6 text-left"
              >
                <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:gap-6">
                  <span className="shrink-0 font-mono text-xs tracking-wide text-accent md:w-44">
                    {job.period}
                  </span>
                  <div>
                    <p className="text-lg text-main">{t(job.role)}</p>
                    <p className="text-sm text-muted">
                      {job.company}
                      {job.location ? ` · ${t(job.location)}` : ""}
                    </p>
                  </div>
                </div>
                <Plus
                  size={18}
                  className={cn(
                    "mt-1 shrink-0 text-soft transition-transform duration-300",
                    isOpen && "rotate-45 text-accent",
                  )}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-6 pb-6 md:pl-50">
                      {job.projects.map((proj, pi) => (
                        <div key={pi}>
                          <p className="mb-2 flex items-center gap-2 font-mono text-[11px] tracking-widest text-main">
                            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                            {proj.name}
                          </p>
                          <ul className="space-y-2">
                            {proj.highlights.map((h, hi) => (
                              <li
                                key={hi}
                                className="flex gap-3 text-sm leading-relaxed text-muted"
                              >
                                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-soft" />
                                {t(h)}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </SectionFrame>
  );
}
