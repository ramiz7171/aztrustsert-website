import { useTranslations } from "next-intl";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/lib/site";

export function CtaBand() {
  const t = useTranslations("home.ctaBand");

  return (
    <section className="dark-section relative overflow-hidden bg-ink-soft text-white">
      <div className="tech-grid absolute inset-0" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-r from-ink via-transparent to-primary-deep/25"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            {t("title")}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-body-dark">
            {t("subtitle")}
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            {/* TODO (client): confirm phone number (see lib/site.ts) */}
            <a
              href={site.phoneLandlineHref}
              className="inline-flex min-h-11 items-center gap-2.5 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary-deep hover:shadow-lift-dark"
            >
              <Icon name="phone" className="h-4 w-4" />
              {site.phoneLandline}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex min-h-11 items-center gap-2.5 rounded-lg border border-ink-line px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-teal hover:text-teal"
            >
              <Icon name="mail" className="h-4 w-4" />
              {site.email}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
