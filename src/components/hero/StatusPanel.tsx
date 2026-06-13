"use client";

import { profile, ui } from "@/data/resume";
import { useLang } from "@/lib/i18n";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-line py-3 last:border-0">
      <span className="label-mono pt-0.5">{label}</span>
      <span className="text-right font-mono text-xs text-main">{value}</span>
    </div>
  );
}

export function StatusPanel() {
  const { t } = useLang();

  return (
    <div className="rounded-(--radius-md) border border-line bg-panel p-6">
      <div className="mb-4 flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
        <span className="font-mono text-[11px] tracking-widest text-accent">
          {t(ui.hero.availability)}
        </span>
      </div>

      <Row label={t(ui.hero.statusLabel)} value={t(profile.status)} />
      <Row label={t(ui.hero.locationLabel)} value="THAILAND · GMT+7" />
      <Row label={t(ui.hero.stackLabel)} value={profile.currentStack} />
      <Row label="MODE" value="MINIMAL UI" />
    </div>
  );
}
