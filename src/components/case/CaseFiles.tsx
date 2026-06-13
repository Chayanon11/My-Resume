"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { ResumeCase } from "@/data/types";
import { cases } from "@/data/cases";
import { ui } from "@/data/resume";
import { useLang } from "@/lib/i18n";
import { SectionFrame } from "@/components/layout/SectionFrame";
import { CaseDrawer } from "./CaseDrawer";

export function CaseFiles() {
  const { t } = useLang();
  const [selected, setSelected] = useState<ResumeCase | null>(null);

  return (
    <SectionFrame id="work" index="03" label={t(ui.sections.cases)}>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-(--radius-md) border border-line bg-line md:grid-cols-2">
        {cases.map((c) => (
          <CaseCard key={c.slug} item={c} onOpen={() => setSelected(c)} />
        ))}
      </div>

      <CaseDrawer
        item={selected}
        open={selected !== null}
        onClose={() => setSelected(null)}
      />
    </SectionFrame>
  );
}

function CaseCard({ item, onOpen }: { item: ResumeCase; onOpen: () => void }) {
  const { t } = useLang();

  return (
    <motion.button
      onClick={onOpen}
      whileHover="hover"
      className="group relative flex flex-col gap-4 bg-bg p-6 text-left transition-colors duration-300 hover:bg-panel md:p-8"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] tracking-widest text-soft">
          CASE {item.index}
        </span>
        <ArrowUpRight
          size={16}
          className="text-soft transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
        />
      </div>

      {item.image && (
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-(--radius-sm) border border-line">
          <Image
            src={item.image}
            alt={t(item.title)}
            fill
            sizes="(max-width: 768px) 100vw, 560px"
            className="object-cover grayscale transition-all duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
          />
        </div>
      )}

      <div>
        <h3 className="text-xl font-medium leading-tight text-main md:text-2xl">
          {t(item.title)}
        </h3>
        <p className="mt-1 font-mono text-[11px] tracking-wide text-accent">
          {item.org} · {item.period}
        </p>
      </div>

      <p className="text-sm leading-relaxed text-muted">{t(item.summary)}</p>

      {/* metadata revealed on hover */}
      <motion.div
        variants={{
          hover: { opacity: 1, height: "auto" },
        }}
        initial={{ opacity: 0, height: 0 }}
        className="overflow-hidden"
      >
        <div className="flex flex-wrap gap-1.5 pt-1">
          {item.stack.map((s) => (
            <span
              key={s}
              className="rounded-full border border-line px-2 py-0.5 font-mono text-[10px] text-muted"
            >
              {s}
            </span>
          ))}
        </div>
      </motion.div>

      <p className="mt-auto border-t border-line pt-3 text-xs italic leading-relaxed text-soft">
        {t(item.signal)}
      </p>
    </motion.button>
  );
}
