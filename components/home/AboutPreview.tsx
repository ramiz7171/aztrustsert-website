import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";

export function AboutPreview() {
  const t = useTranslations("home.aboutPreview");

  return (
    <section className="border-y border-ink/10 bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:px-8">
        <Reveal>
          <div className="relative">
            <div className="tick-marks" aria-hidden="true" />
            <svg
              viewBox="0 0 320 200"
              className="mt-6 w-full"
              fill="none"
              aria-hidden="true"
            >
              {/* Abstract laboratory illustration: oscilloscope trace over grid */}
              <rect x="1" y="1" width="318" height="198" rx="12" stroke="#2E6FED" strokeOpacity="0.25" />
              {Array.from({ length: 7 }, (_, i) => (
                <line key={`v${i}`} x1={40 + i * 40} y1="10" x2={40 + i * 40} y2="190" stroke="#2E6FED" strokeOpacity="0.1" />
              ))}
              {Array.from({ length: 4 }, (_, i) => (
                <line key={`h${i}`} x1="10" y1={40 + i * 40} x2="310" y2={40 + i * 40} stroke="#2E6FED" strokeOpacity="0.1" />
              ))}
              <path
                d="M10 120 h40 l12-40 16 70 12-40 h30 l10-24 14 48 10-24 h40 l12-32 16 56 12-32 h56"
                stroke="#2E6FED"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="286" cy="88" r="4" fill="#19C6B6" />
            </svg>
          </div>
        </Reveal>
        <div>
          <Reveal>
            <p className="eyebrow text-primary">{t("eyebrow")}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t("title")}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-base leading-relaxed text-body sm:text-lg">
              {t("text")}
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <Link
              href="/about"
              className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-teal-deep"
            >
              {t("link")}
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
