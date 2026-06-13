"use client";

import Image from "next/image";
import { Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profile, ui } from "@/data/resume";
import { useLang } from "@/lib/i18n";
import { SectionFrame } from "@/components/layout/SectionFrame";

export function About() {
  const { t } = useLang();

  return (
    <SectionFrame id="about" index="02" label={t(ui.sections.about)}>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
        {/* photo */}
        <div className="md:col-span-4">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-(--radius-md) border border-line">
            <Image
              src={profile.photo}
              alt={profile.name}
              fill
              sizes="(max-width: 768px) 100vw, 380px"
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* bio + facts */}
        <div className="flex flex-col gap-6 md:col-span-8">
          <div>
            <p className="label-mono mb-3">{t(ui.about.introLabel)}</p>
            <p className="text-xl leading-relaxed text-main md:text-2xl">
              {t(profile.intro)}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-(--radius-md) border border-line bg-line sm:grid-cols-2">
            <div className="flex items-center gap-3 bg-bg p-5">
              <MapPin size={18} className="text-accent" strokeWidth={1.75} />
              <div>
                <p className="label-mono">{t(ui.about.locationLabel)}</p>
                <p className="text-sm text-main">{t(profile.location)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-bg p-5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
              </span>
              <div>
                <p className="label-mono">{t(ui.about.statusLabel)}</p>
                <p className="text-sm text-main">{t(ui.about.available)}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={profile.resumePdf}
              download
              className="inline-flex items-center gap-2 rounded-(--radius-sm) bg-invert px-4 py-2.5 text-xs font-medium text-invert-text transition-opacity hover:opacity-90"
            >
              <Download size={14} />
              {t(ui.about.downloadCV)}
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-(--radius-sm) border border-line p-2.5 text-muted transition-colors hover:border-line-strong hover:text-main"
            >
              <Github size={16} strokeWidth={1.75} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-(--radius-sm) border border-line p-2.5 text-muted transition-colors hover:border-line-strong hover:text-main"
            >
              <Linkedin size={16} strokeWidth={1.75} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="rounded-(--radius-sm) border border-line p-2.5 text-muted transition-colors hover:border-line-strong hover:text-main"
            >
              <Mail size={16} strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
