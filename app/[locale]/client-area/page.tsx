import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { PageHeader } from "@/components/ui/PageHeader";
import { pageMetadata } from "@/lib/seo";

// NOTE: The client portal is a future phase. This page is a polished
// placeholder with no backend — the CTA routes to the contact page.

type PageProps = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.clientArea" });
  return pageMetadata(locale, "/client-area", t("title"), t("description"));
}

const features: { key: "f1" | "f2" | "f3"; icon: IconName }[] = [
  { key: "f1", icon: "fileText" },
  { key: "f2", icon: "shieldCheck" },
  { key: "f3", icon: "gauge" },
];

export default async function ClientAreaPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "clientArea" });

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature, i) => (
            <Reveal key={feature.key} delay={i * 0.08}>
              <article className="flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Icon name={feature.icon} className="h-6 w-6" />
                </div>
                <h2 className="mt-5 font-heading text-lg font-semibold text-ink">
                  {t(`features.${feature.key}.title`)}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-body">
                  {t(`features.${feature.key}.desc`)}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14">
          <div className="relative overflow-hidden rounded-3xl border border-ink/10 bg-gradient-to-b from-white to-paper-dim p-10 text-center text-ink sm:p-14">
            <div className="tech-grid absolute inset-0" aria-hidden="true" />
            <div className="relative">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-teal/40 bg-teal/10 text-teal-deep">
                <Icon name="lock" className="h-6 w-6" />
              </span>
              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-body">
                {t("comingSoon")}
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary-deep hover:shadow-lift"
              >
                {t("requestAccess")}
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
