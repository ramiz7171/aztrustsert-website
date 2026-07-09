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
  const t = await getTranslations({ locale, namespace: "meta.whatIsCertification" });
  return pageMetadata(
    locale,
    "/information/what-is-certification",
    t("title"),
    t("description")
  );
}

export default async function WhatIsCertificationPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({
    locale,
    namespace: "infoPages.whatIsCertification",
  });

  const sections = ["s1", "s2", "s3"] as const;

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("p1")} />

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-base leading-relaxed text-body sm:text-lg">{t("p2")}</p>
        </Reveal>

        <div className="mt-12 space-y-10">
          {sections.map((s, i) => (
            <Reveal key={s} delay={Math.min(i * 0.08, 0.25)}>
              <section className="rounded-2xl border border-ink/10 bg-white p-7">
                <h2 className="font-heading text-xl font-semibold text-ink">
                  {t(`${s}Title`)}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-body">
                  {t(`${s}Text`)}
                </p>
              </section>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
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
