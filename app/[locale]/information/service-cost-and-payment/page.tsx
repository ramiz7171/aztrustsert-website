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
  const t = await getTranslations({ locale, namespace: "meta.serviceCost" });
  return pageMetadata(
    locale,
    "/information/service-cost-and-payment",
    t("title"),
    t("description")
  );
}

export default async function ServiceCostPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "infoPages.serviceCost" });
  const factors = ["f1", "f2", "f3", "f4"] as const;

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("intro")} />

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="font-heading text-xl font-semibold text-ink">{t("s1Title")}</h2>
        </Reveal>
        <ul className="mt-6 space-y-4">
          {factors.map((f, i) => (
            <Reveal key={f} delay={Math.min(i * 0.07, 0.3)}>
              <li className="flex items-start gap-4 rounded-xl border border-ink/10 bg-white p-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal/10 text-teal-deep">
                  <Icon name="check" className="h-4 w-4" />
                </span>
                <p className="text-base leading-relaxed text-body">{t(`factors.${f}`)}</p>
              </li>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-12">
          <h2 className="font-heading text-xl font-semibold text-ink">{t("s2Title")}</h2>
          <div className="mt-4 space-y-4">
            <p className="text-base leading-relaxed text-body">{t("p1")}</p>
            <p className="text-base leading-relaxed text-body">{t("p2")}</p>
          </div>
        </Reveal>

        <Reveal className="mt-10">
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
