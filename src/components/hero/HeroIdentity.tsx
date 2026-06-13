"use client";

import { motion } from "motion/react";
import { Command } from "lucide-react";
import { profile, ui } from "@/data/resume";
import { useLang } from "@/lib/i18n";
import { openCommandPalette } from "@/lib/keyboard";
import { StatusPanel } from "./StatusPanel";

// Name split into segments that reveal one at a time, very gently.
const NAME_SEGMENTS = ["CHAYA", "NON", "BHARA", "SARN"];

export function HeroIdentity() {
  const { t } = useLang();

  return (
    <section id="hero" className="scroll-mt-20">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-12 px-6 pb-16 pt-16 md:px-10 md:pb-24 md:pt-24 lg:grid-cols-12">
        {/* Left — identity */}
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="label-mono mb-6"
          >
            01 / IDENTITY
          </motion.p>

          <h1 className="flex flex-wrap gap-x-4 font-sans text-4xl font-semibold leading-[0.95] tracking-tight text-main md:text-6xl">
            {NAME_SEGMENTS.map((seg, i) => (
              <motion.span
                key={seg + i}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.15 + i * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {seg}
              </motion.span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-8 max-w-xl space-y-4"
          >
            <p className="font-mono text-sm tracking-wide text-accent">
              {t(profile.title)}
            </p>
            <p className="text-lg leading-relaxed text-muted">
              {t(profile.tagline)}
            </p>
            <p className="text-sm leading-relaxed text-soft">
              {t(profile.location)}
            </p>
          </motion.div>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            onClick={openCommandPalette}
            className="no-print mt-10 inline-flex items-center gap-2 rounded-(--radius-sm) border border-line-strong px-4 py-2.5 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-main"
          >
            <Command size={13} strokeWidth={1.75} />
            {t(ui.hero.pressCmdK)}
          </motion.button>
        </div>

        {/* Right — status panel */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="lg:col-span-5"
        >
          <StatusPanel />
        </motion.div>
      </div>
    </section>
  );
}
