"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { interests, type Interest } from "@/data/interests";
import { ui } from "@/data/resume";
import { useLang } from "@/lib/i18n";
import { SectionFrame } from "@/components/layout/SectionFrame";

export function Interests() {
  const { t } = useLang();
  const [selected, setSelected] = useState<Interest | null>(null);

  return (
    <SectionFrame id="interests" index="06" label={t(ui.sections.interests)}>
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-(--radius-md) border border-line bg-line md:grid-cols-4">
        {interests.map((item) => (
          <button
            key={item.title.en}
            onClick={() => setSelected(item)}
            className="group relative aspect-square overflow-hidden bg-bg"
          >
            <Image
              src={item.image}
              alt={t(item.title)}
              fill
              sizes="(max-width: 768px) 50vw, 280px"
              className="object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-invert/45 transition-colors duration-300 group-hover:bg-invert/25" />
            <span className="absolute bottom-3 left-3 font-mono text-xs tracking-widest text-white">
              {t(item.title)}
            </span>
          </button>
        ))}
      </div>

      {/* detail modal */}
      <AnimatePresence>
        {selected && (
          <div className="no-print fixed inset-0 z-[90] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-invert/40 backdrop-blur-sm"
              onClick={() => setSelected(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-lg overflow-hidden rounded-(--radius-md) border border-line-strong bg-bg"
            >
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src={selected.image}
                  alt={t(selected.title)}
                  fill
                  sizes="512px"
                  className="object-cover"
                />
                <button
                  onClick={() => setSelected(null)}
                  aria-label="Close"
                  className="absolute right-3 top-3 rounded-(--radius-sm) bg-invert/60 p-1.5 text-white backdrop-blur transition-colors hover:bg-invert/80"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-medium text-main">
                  {t(selected.title)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {t(selected.description)}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </SectionFrame>
  );
}
