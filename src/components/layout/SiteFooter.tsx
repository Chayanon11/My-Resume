"use client";

import { ui } from "@/data/resume";
import { useLang } from "@/lib/i18n";

export function SiteFooter() {
  const { t } = useLang();
  return (
    <footer className="no-print border-t border-line">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-2 px-6 py-8 font-mono text-[11px] tracking-widest text-soft md:flex-row md:items-center md:justify-between md:px-10">
        <span>{t(ui.footer.builtWith)}</span>
        <span>v1.0 · NEXT.JS · {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
