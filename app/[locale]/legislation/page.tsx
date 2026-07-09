import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { PageHeader } from "@/components/ui/PageHeader";
import { pageMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.legislation" });
  return pageMetadata(locale, "/legislation", t("title"), t("description"));
}

// Only real official government portals are linked — never invented document numbers.
const categories: { key: string; icon: IconName; href: string; host: string }[] = [
  { key: "c1", icon: "gauge", href: "https://e-qanun.az", host: "e-qanun.az" },
  { key: "c2", icon: "fileText", href: "https://e-qanun.az", host: "e-qanun.az" },
  {
    key: "c3",
    icon: "shieldCheck",
    href: "https://competition.gov.az",
    host: "competition.gov.az",
  },
  { key: "c4", icon: "radio", href: "https://e-qanun.az", host: "e-qanun.az" },
  {
    key: "c5",
    icon: "check",
    href: "https://competition.gov.az",
    host: "competition.gov.az",
  },
];

const portals = [
  { key: "eqanun", href: "https://e-qanun.az" },
  { key: "competition", href: "https://competition.gov.az" },
] as const;

export default async function LegislationPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "legislation" });

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("intro")} />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => (
            <Reveal key={cat.key} delay={Math.min(i * 0.07, 0.35)}>
              <article className="flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Icon name={cat.icon} className="h-6 w-6" />
                </div>
                <h2 className="mt-5 font-heading text-lg font-semibold text-ink">
                  {t(`categories.${cat.key}.title`)}
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-body">
                  {t(`categories.${cat.key}.desc`)}
                </p>
                <a
                  href={cat.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-teal-deep"
                >
                  {t("officialSource")}: {cat.host}
                  <Icon name="externalLink" className="h-3.5 w-3.5" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <h2 className="eyebrow text-primary">{t("portalsTitle")}</h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            {portals.map((portal) => (
              <a
                key={portal.key}
                href={portal.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 rounded-2xl border border-ink/10 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lift"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-teal/10 text-teal-deep">
                  <Icon name="externalLink" className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-heading text-base font-semibold text-ink transition-colors group-hover:text-primary">
                    {t(`portals.${portal.key}.title`)}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-body">
                    {t(`portals.${portal.key}.desc`)}
                  </span>
                </span>
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-12">
          <p className="rounded-xl border border-ink/10 bg-paper-dim p-5 text-sm italic leading-relaxed text-body">
            {t("disclaimer")}
          </p>
        </Reveal>
      </section>
    </>
  );
}
