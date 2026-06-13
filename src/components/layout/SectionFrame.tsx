"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type SectionFrameProps = {
  id: string;
  index: string;
  label: string;
  children: ReactNode;
};

export function SectionFrame({ id, index, label, children }: SectionFrameProps) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-[1180px] px-6 py-20 md:px-10 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <p className="label-mono mb-10">
            {index} / {label}
          </p>
          {children}
        </motion.div>
      </div>
    </section>
  );
}
