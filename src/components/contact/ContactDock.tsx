"use client";

import { toast } from "sonner";
import {
  ArrowUpRight,
  Copy,
  Download,
  FileJson,
  Github,
  Linkedin,
  Mail,
  Printer,
} from "lucide-react";
import { profile, ui } from "@/data/resume";
import { useLang } from "@/lib/i18n";
import { SectionFrame } from "@/components/layout/SectionFrame";

export function ContactDock() {
  const { t } = useLang();

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    toast(t(ui.contact.emailCopied));
  };

  return (
    <SectionFrame id="contact" index="07" label={t(ui.sections.contact)}>
      {/* sections 01 hero · 02 about · 03 work · 04 experience · 05 stack · 06 interests · 07 contact */}
      <p className="mb-10 max-w-xl text-2xl font-medium leading-snug tracking-tight text-main md:text-3xl">
        {t(ui.contact.headline)}
      </p>

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-(--radius-md) border border-line bg-line sm:grid-cols-2">
        {/* email — copyable */}
        <button
          onClick={copyEmail}
          className="group flex items-center justify-between bg-bg p-6 text-left transition-colors hover:bg-panel"
        >
          <div className="flex items-center gap-3">
            <Mail size={18} className="text-accent" strokeWidth={1.75} />
            <div>
              <p className="label-mono">{t(ui.contact.email)}</p>
              <p className="font-mono text-sm text-main">{profile.email}</p>
            </div>
          </div>
          <Copy
            size={15}
            className="text-soft transition-colors group-hover:text-main"
          />
        </button>

        {/* resume pdf */}
        <a
          href={profile.resumePdf}
          download
          className="group flex items-center justify-between bg-bg p-6 transition-colors hover:bg-panel"
        >
          <div className="flex items-center gap-3">
            <Download size={18} className="text-accent" strokeWidth={1.75} />
            <div>
              <p className="label-mono">{t(ui.contact.resume)}</p>
              <p className="font-mono text-sm text-main">CHAYANON_CV.pdf</p>
            </div>
          </div>
          <ArrowUpRight
            size={15}
            className="text-soft transition-colors group-hover:text-main"
          />
        </a>

        {/* github */}
        <ExternalRow
          icon={<Github size={18} strokeWidth={1.75} />}
          label={t(ui.contact.github)}
          value="github.com/Chayanon11"
          href={profile.github}
        />

        {/* linkedin */}
        <ExternalRow
          icon={<Linkedin size={18} strokeWidth={1.75} />}
          label={t(ui.contact.linkedin)}
          value="in/chayanon-bharasarn"
          href={profile.linkedin}
        />
      </div>

      {/* secondary actions */}
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href="/print"
          className="inline-flex items-center gap-2 rounded-(--radius-sm) border border-line px-4 py-2.5 font-mono text-[11px] tracking-widest text-muted transition-colors hover:border-line-strong hover:text-main"
        >
          <Printer size={13} />
          {t(ui.contact.printMode)}
        </a>
        <a
          href="/api/resume"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-(--radius-sm) border border-line px-4 py-2.5 font-mono text-[11px] tracking-widest text-muted transition-colors hover:border-line-strong hover:text-main"
        >
          <FileJson size={13} />
          {t(ui.contact.viewJson)}
        </a>
      </div>
    </SectionFrame>
  );
}

function ExternalRow({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center justify-between bg-bg p-6 transition-colors hover:bg-panel"
    >
      <div className="flex items-center gap-3">
        <span className="text-accent">{icon}</span>
        <div>
          <p className="label-mono">{label}</p>
          <p className="font-mono text-sm text-main">{value}</p>
        </div>
      </div>
      <ArrowUpRight
        size={15}
        className="text-soft transition-colors group-hover:text-main"
      />
    </a>
  );
}
