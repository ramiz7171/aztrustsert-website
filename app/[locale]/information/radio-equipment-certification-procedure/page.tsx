import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { PageHeader } from "@/components/ui/PageHeader";
import { pageMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.radioProcedure" });
  return pageMetadata(
    locale,
    "/information/radio-equipment-certification-procedure",
    t("title"),
    t("description")
  );
}

export default async function RadioProcedurePage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "infoPages.radioProcedure" });
  const steps = ["s1", "s2", "s3", "s4", "s5", "s6"] as const;

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("intro")} />

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <ol className="relative space-y-8 border-l border-primary/25 pl-8">
          {steps.map((s, i) => (
            <Reveal key={s} delay={Math.min(i * 0.07, 0.35)}>
              <li className="relative">
                <span className="absolute -left-[45px] flex h-8 w-8 items-center justify-center rounded-full border border-primary/40 bg-white font-heading text-xs font-bold text-primary">
                  {i + 1}
                </span>
                <h2 className="font-heading text-lg font-semibold text-ink">
                  {t(`steps.${s}.title`)}
                </h2>
                <p className="mt-2 text-base leading-relaxed text-body">
                  {t(`steps.${s}.desc`)}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-12">
          <p className="rounded-xl border border-teal/30 bg-teal/5 p-5 text-sm leading-relaxed text-body">
            {t("note")}
          </p>
        </Reveal>

        <Reveal className="mt-10 text-center">
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary-deep hover:shadow-lift"
          >
            {t("cta")}
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
