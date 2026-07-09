"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";

// =============================================================================
// TODO (client): replace the placeholder certificate graphics below with the
// real accreditation certificate images. Put the scans in /public/certificates/
// (e.g. accreditation.jpg, laboratory.jpg) and swap <CertificatePlaceholder />
// for <Image src="/certificates/…" … /> in both the card and the lightbox.
// IMPORTANT: do not publish certificate numbers until confirmed by the client.
// =============================================================================

function CertificatePlaceholder({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 300 400" className="h-full w-full" aria-hidden="true">
      <rect width="300" height="400" fill="#F7F9FC" />
      <rect x="14" y="14" width="272" height="372" fill="none" stroke="#2E6FED" strokeWidth="2" strokeOpacity="0.35" />
      <rect x="22" y="22" width="256" height="356" fill="none" stroke="#2E6FED" strokeWidth="1" strokeOpacity="0.2" />
      <circle cx="150" cy="96" r="34" fill="none" stroke="#19C6B6" strokeWidth="2" strokeOpacity="0.6" />
      <path d="M136 96l10 10 20-20" fill="none" stroke="#19C6B6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="60" y="170" width="180" height="9" rx="4.5" fill="#0B1220" fillOpacity="0.75" />
      <rect x="80" y="196" width="140" height="7" rx="3.5" fill="#3C4A63" fillOpacity="0.45" />
      <rect x="50" y="232" width="200" height="5" rx="2.5" fill="#3C4A63" fillOpacity="0.25" />
      <rect x="50" y="248" width="200" height="5" rx="2.5" fill="#3C4A63" fillOpacity="0.25" />
      <rect x="50" y="264" width="150" height="5" rx="2.5" fill="#3C4A63" fillOpacity="0.25" />
      <rect x="50" y="310" width="80" height="5" rx="2.5" fill="#3C4A63" fillOpacity="0.35" />
      <circle cx="228" cy="330" r="26" fill="none" stroke="#2E6FED" strokeWidth="1.5" strokeOpacity="0.4" strokeDasharray="3 3" />
      <text x="150" y="365" textAnchor="middle" fontSize="11" fill="#3C4A63" fillOpacity="0.6" fontFamily="sans-serif">
        {label}
      </text>
    </svg>
  );
}

const certKeys = ["accreditation", "laboratory"] as const;
type CertKey = (typeof certKeys)[number];

export function Certificates() {
  const t = useTranslations("about.certificates");
  const reduceMotion = useReducedMotion();
  const [openCert, setOpenCert] = useState<CertKey | null>(null);

  const close = useCallback(() => setOpenCert(null), []);

  useEffect(() => {
    if (!openCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openCert, close]);

  return (
    <>
      <div className="grid gap-8 sm:grid-cols-2">
        {certKeys.map((key, i) => (
          <Reveal key={key} delay={i * 0.1}>
            <button
              type="button"
              onClick={() => setOpenCert(key)}
              aria-label={`${t(key)} — ${t("view")}`}
              className="group block w-full rounded-2xl border border-ink/10 bg-white p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift"
            >
              <div className="aspect-3/4 max-h-105 overflow-hidden rounded-xl border border-ink/10">
                <CertificatePlaceholder label="[CERTIFICATE_IMAGE_PLACEHOLDER]" />
              </div>
              <span className="mt-4 block font-heading text-base font-semibold text-ink">
                {t(key)}
              </span>
              <span className="mt-1.5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                {t("view")}
                <Icon name="externalLink" className="h-3.5 w-3.5" />
              </span>
            </button>
          </Reveal>
        ))}
      </div>
      <p className="mt-6 text-xs italic text-body">{t("placeholderNote")}</p>

      {/* Lightbox */}
      <AnimatePresence>
        {openCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-100 flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={t(openCert)}
          >
            <motion.div
              initial={reduceMotion ? false : { scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative max-h-[85vh] w-full max-w-md overflow-auto rounded-2xl bg-white p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 pb-3">
                <h3 className="font-heading text-sm font-semibold text-ink">
                  {t(openCert)}
                </h3>
                <button
                  type="button"
                  onClick={close}
                  aria-label={t("close")}
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-body transition-colors hover:bg-paper-dim hover:text-ink"
                >
                  <Icon name="x" className="h-5 w-5" />
                </button>
              </div>
              <div className="aspect-3/4 overflow-hidden rounded-xl border border-ink/10">
                <CertificatePlaceholder label="[CERTIFICATE_IMAGE_PLACEHOLDER]" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
