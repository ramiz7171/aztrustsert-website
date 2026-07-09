import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";

const badges = ["badgeEmc", "badgeRf", "badgeSafety"] as const;

/** Decorative measurement waveform used in the hero visual. */
function Waveform() {
  return (
    <svg
      viewBox="0 0 400 120"
      className="w-full"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path
        d="M0 60h40l14-34 18 68 14-34h34l12-22 16 44 12-22h44l14-30 18 60 14-30h40l10-16 14 32 10-16h66"
        stroke="#2E6FED"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M0 60h400"
        stroke="#19C6B6"
        strokeWidth="1"
        strokeDasharray="2 8"
        className="animate-pulse-soft"
      />
    </svg>
  );
}

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-paper-dim text-ink">
      {/* Animated technical grid backdrop */}
      <div className="tech-grid animate-grid-pan absolute inset-0" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-br from-white via-white/60 to-primary-soft/50"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:pb-28 lg:pt-24 lg:px-8">
        <div>
          <Reveal>
            <p className="eyebrow text-primary">{t("eyebrow")}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl">
              {t("title")}
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-body sm:text-lg">
              {t("subtitle")}
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/services"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary-deep hover:shadow-lift"
              >
                {t("ctaServices")}
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-ink/15 px-6 py-3 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary"
              >
                {t("ctaContact")}
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Glass measurement card */}
        <Reveal delay={0.2} className="hidden lg:block">
          <div className="glass-card rounded-2xl p-8">
            <div className="tick-marks mb-6" aria-hidden="true" />
            <Waveform />
            <div className="mt-6 flex flex-wrap gap-2.5">
              {badges.map((b) => (
                <span
                  key={b}
                  className="rounded-full border border-teal/40 bg-teal/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-teal-deep"
                >
                  {t(b)}
                </span>
              ))}
            </div>
            <div className="tick-marks mt-6 rotate-180" aria-hidden="true" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
