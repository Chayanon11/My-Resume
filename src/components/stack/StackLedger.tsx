"use client";

import { useState } from "react";
import { stackGroups } from "@/data/stack";
import { ui } from "@/data/resume";
import type { SkillLevel } from "@/data/types";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import { SectionFrame } from "@/components/layout/SectionFrame";

const LEVEL_DOT: Record<SkillLevel, string> = {
  production: "bg-accent",
  scratch: "bg-olive",
  pressure: "bg-main",
  learning: "bg-soft",
};

export function StackLedger() {
  const { t } = useLang();
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <SectionFrame id="stack" index="05" label={t(ui.sections.stack)}>
      <div className="divide-y divide-line border-y border-line">
        {stackGroups.map((group) => (
          <div
            key={group.key}
            className="grid grid-cols-1 gap-4 py-6 md:grid-cols-[180px_1fr]"
          >
            <p className="font-mono text-sm tracking-wide text-main">
              {t(group.label)}
            </p>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item.name}
                  onMouseEnter={() => setHovered(`${group.key}:${item.name}`)}
                  onMouseLeave={() => setHovered(null)}
                  className="group/skill relative inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-sm text-muted transition-colors hover:border-line-strong hover:text-main"
                >
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      LEVEL_DOT[item.level],
                    )}
                  />
                  {item.name}
                  {hovered === `${group.key}:${item.name}` && (
                    <span className="absolute -top-8 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-(--radius-sm) border border-line-strong bg-panel px-2 py-1 font-mono text-[10px] tracking-widest text-main">
                      {t(ui.stack.levels[item.level])}
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* legend */}
      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
        {(Object.keys(LEVEL_DOT) as SkillLevel[]).map((lvl) => (
          <span
            key={lvl}
            className="inline-flex items-center gap-2 font-mono text-[10px] tracking-widest text-soft"
          >
            <span className={cn("h-1.5 w-1.5 rounded-full", LEVEL_DOT[lvl])} />
            {t(ui.stack.levels[lvl])}
          </span>
        ))}
      </div>
    </SectionFrame>
  );
}
