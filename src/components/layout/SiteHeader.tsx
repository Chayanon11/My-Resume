"use client";

import Link from "next/link";
import { Command, Monitor, Moon, Sun } from "lucide-react";
import { ui, profile } from "@/data/resume";
import { useLang } from "@/lib/i18n";
import { useTheme, type ThemeMode } from "@/lib/theme";
import { openCommandPalette, scrollToSection } from "@/lib/keyboard";

const THEME_ICONS: Record<ThemeMode, typeof Sun> = {
  paper: Sun,
  graphite: Moon,
  system: Monitor,
};

export function SiteHeader({ home = true }: { home?: boolean }) {
  const { lang, toggleLang, t } = useLang();
  const { mode, cycleMode } = useTheme();
  const ThemeIcon = THEME_ICONS[mode];

  const nav = [
    { id: "about", label: ui.nav.about },
    { id: "work", label: ui.nav.work },
    { id: "experience", label: ui.nav.experience },
    { id: "stack", label: ui.nav.stack },
    { id: "contact", label: ui.nav.contact },
  ];

  return (
    <header className="no-print sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1180px] items-center justify-between px-6 md:px-10">
        <Link
          href="/"
          className="font-mono text-xs tracking-[0.18em] text-main hover:text-accent"
        >
          {profile.shortName.toUpperCase()}
        </Link>

        {home && (
          <nav className="hidden items-center gap-6 md:flex">
            {nav.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-sm text-muted transition-colors hover:text-main"
              >
                {t(item.label)}
              </button>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            aria-label="Switch language"
            className="rounded-(--radius-sm) border border-line px-2.5 py-1.5 font-mono text-[11px] tracking-widest text-muted transition-colors hover:border-line-strong hover:text-main"
          >
            {lang === "en" ? "TH" : "EN"}
          </button>
          <button
            onClick={cycleMode}
            aria-label={`Theme: ${mode}`}
            title={t(ui.theme[mode])}
            className="rounded-(--radius-sm) border border-line p-1.5 text-muted transition-colors hover:border-line-strong hover:text-main"
          >
            <ThemeIcon size={14} strokeWidth={1.75} />
          </button>
          <button
            onClick={openCommandPalette}
            aria-label="Open command palette"
            className="hidden items-center gap-1.5 rounded-(--radius-sm) border border-line px-2.5 py-1.5 font-mono text-[11px] text-muted transition-colors hover:border-line-strong hover:text-main md:flex"
          >
            <Command size={12} strokeWidth={1.75} />
            <span>K</span>
          </button>
        </div>
      </div>
    </header>
  );
}
