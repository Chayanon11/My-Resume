"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import {
  ArrowRight,
  Copy,
  Download,
  FileJson,
  FolderOpen,
  Languages,
  Palette,
} from "lucide-react";
import { cases } from "@/data/cases";
import { profile, ui } from "@/data/resume";
import { useLang } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import { OPEN_COMMAND_EVENT, scrollToSection } from "@/lib/keyboard";

export function CommandCenter() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { t, toggleLang } = useLang();
  const { cycleMode } = useTheme();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    document.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_COMMAND_EVENT, onOpen);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_COMMAND_EVENT, onOpen);
    };
  }, []);

  // lock background scroll while the palette is open
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const run = (fn: () => void) => {
    setOpen(false);
    // let the dialog close before navigating/scrolling
    setTimeout(fn, 60);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    toast(t(ui.contact.emailCopied));
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          className="no-print fixed inset-0 z-[100]"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-0 bg-invert/30 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.985 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-[12vh] w-[92vw] max-w-xl -translate-x-1/2 overflow-hidden rounded-(--radius-md) border border-line-strong bg-bg/95 shadow-2xl backdrop-blur-xl"
          >
            <Command loop>
              <div className="border-b border-line px-4">
                <Command.Input
                  autoFocus
                  placeholder={t(ui.command.placeholder)}
                  className="h-12 w-full bg-transparent text-sm text-main outline-none placeholder:text-soft"
                />
              </div>
              <Command.List className="max-h-[55vh] overflow-y-auto p-2">
                <Command.Empty className="px-3 py-6 text-center font-mono text-xs text-soft">
                  {t(ui.command.empty)}
                </Command.Empty>

                <Group heading={t(ui.command.navigate)}>
                  <Item
                    icon={<ArrowRight size={14} />}
                    onSelect={() => run(() => scrollToSection("about"))}
                  >
                    {t(ui.command.goAbout)}
                  </Item>
                  <Item
                    icon={<ArrowRight size={14} />}
                    onSelect={() => run(() => scrollToSection("work"))}
                  >
                    {t(ui.command.goWork)}
                  </Item>
                  <Item
                    icon={<ArrowRight size={14} />}
                    onSelect={() => run(() => scrollToSection("experience"))}
                  >
                    {t(ui.command.goExperience)}
                  </Item>
                  <Item
                    icon={<ArrowRight size={14} />}
                    onSelect={() => run(() => scrollToSection("stack"))}
                  >
                    {t(ui.command.goStack)}
                  </Item>
                  <Item
                    icon={<ArrowRight size={14} />}
                    onSelect={() => run(() => scrollToSection("contact"))}
                  >
                    {t(ui.command.goContact)}
                  </Item>
                </Group>

                <Group heading={t(ui.command.actions)}>
                  <Item icon={<Copy size={14} />} onSelect={() => run(copyEmail)}>
                    {t(ui.command.copyEmail)}
                  </Item>
                  <Item
                    icon={<Download size={14} />}
                    onSelect={() =>
                      run(() => window.open(profile.resumePdf, "_blank"))
                    }
                  >
                    {t(ui.command.downloadPdf)}
                  </Item>
                  <Item
                    icon={<Palette size={14} />}
                    onSelect={() => run(cycleMode)}
                  >
                    {t(ui.command.switchTheme)}
                  </Item>
                  <Item
                    icon={<Languages size={14} />}
                    onSelect={() => run(toggleLang)}
                  >
                    {t(ui.command.switchLang)}
                  </Item>
                  <Item
                    icon={<FileJson size={14} />}
                    onSelect={() => run(() => router.push("/api/resume"))}
                  >
                    {t(ui.contact.viewJson)}
                  </Item>
                </Group>

                <Group heading={t(ui.command.caseFiles)}>
                  {cases.map((c) => (
                    <Item
                      key={c.slug}
                      icon={<FolderOpen size={14} />}
                      value={`case ${c.index} ${t(c.title)}`}
                      onSelect={() => run(() => router.push(`/case/${c.slug}`))}
                    >
                      <span className="font-mono text-[11px] text-soft">
                        {c.index}
                      </span>{" "}
                      {t(c.title)}
                    </Item>
                  ))}
                </Group>
              </Command.List>
            </Command>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function Group({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <Command.Group
      heading={heading}
      className="[&_[cmdk-group-heading]]:label-mono [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2"
    >
      {children}
    </Command.Group>
  );
}

function Item({
  icon,
  children,
  onSelect,
  value,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
  onSelect: () => void;
  value?: string;
}) {
  return (
    <Command.Item
      value={value}
      onSelect={onSelect}
      className="flex cursor-pointer items-center gap-3 rounded-(--radius-sm) px-3 py-2.5 text-sm text-muted transition-colors data-[selected=true]:bg-panel data-[selected=true]:text-main"
    >
      <span className="text-soft">{icon}</span>
      <span className="flex-1">{children}</span>
    </Command.Item>
  );
}
