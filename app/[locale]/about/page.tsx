import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Certificates } from "@/components/about/Certificates";
import { ProcessSteps } from "@/components/about/ProcessSteps";
import { pageMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.about" });
  return pageMetadata(locale, "/about", t("title"), t("description"));
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "about" });

  // NOTE: intro2 contains [FOUNDING_YEAR_PLACEHOLDER] — the client must confirm
  // the founding year before launch (see messages/*.json).
  const scopeCards = ["bodyCard", "labCard"] as const;

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("intro1")} />

      {/* Intro */}
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="space-y-6">
            <p className="text-base leading-relaxed text-body sm:text-lg">{t("intro2")}</p>
            <p className="text-base leading-relaxed text-body sm:text-lg">{t("intro3")}</p>
          </div>
        </Reveal>
      </section>

      {/* Scope of accreditation */}
      <section className="border-y border-ink/10 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={t("scope.eyebrow")} title={t("scope.title")} />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {scopeCards.map((card, i) => (
              <Reveal key={card} delay={i * 0.1}>
                {/*
                  TODO (client): replace these placeholders with the real scope
                  documents (PDF or image). Put files in /public/documents/ and
                  turn each card into a download link once the documents exist.
                */}
                <article className="flex h-full flex-col rounded-2xl border border-dashed border-primary/40 bg-paper p-7">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <Icon name="fileText" className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-semibold text-ink">
                    {t(`scope.${card}.title`)}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-body">
                    {t(`scope.${card}.desc`)}
                  </p>
                  <p className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-body/70">
                    <Icon name="clock" className="h-3.5 w-3.5" />
                    [DOCUMENT_PLACEHOLDER]
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-6">
            <p className="text-xs italic text-body">{t("scope.placeholderNote")}</p>
          </Reveal>
        </div>
      </section>

      {/* Accreditation certificates */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t("certificates.eyebrow")}
          title={t("certificates.title")}
        />
        <div className="mt-10 max-w-3xl">
          <Certificates />
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-ink/10 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t("process.eyebrow")}
            title={t("process.title")}
            align="center"
          />
          <div className="mt-14">
            <ProcessSteps />
          </div>
        </div>
      </section>
    </>
  );
}
