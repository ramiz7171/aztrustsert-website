"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";

const steps: { key: "s1" | "s2" | "s3" | "s4"; icon: IconName }[] = [
  { key: "s1", icon: "clipboard" },
  { key: "s2", icon: "flask" },
  { key: "s3", icon: "fileSearch" },
  { key: "s4", icon: "award" },
];

export function ProcessSteps() {
  const t = useTranslations("about.process.steps");
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative">
      {/* Animated connector line (desktop) */}
      <motion.div
        initial={reduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.1, ease: "easeOut" }}
        className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-px origin-left bg-gradient-to-r from-primary via-teal to-primary lg:block"
        aria-hidden="true"
      />
      <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <Reveal key={step.key} delay={i * 0.12}>
            <li className="relative flex flex-col items-center text-center">
              <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/30 bg-white text-primary shadow-sm">
                <Icon name={step.icon} className="h-6 w-6" />
              </span>
              <span className="mt-1.5 font-heading text-xs font-bold tracking-widest text-teal-deep">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-heading text-base font-semibold text-ink">
                {t(`${step.key}.title`)}
              </h3>
              <p className="mt-2 max-w-52 text-sm leading-relaxed text-body">
                {t(`${step.key}.desc`)}
              </p>
            </li>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}
