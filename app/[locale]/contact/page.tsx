import type { Metadata } from "next";
import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { services } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

type PageProps = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.contact" });
  return pageMetadata(locale, "/contact", t("title"), t("description"));
}

export default async function ContactPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "contact" });
  const ts = await getTranslations({ locale, namespace: "services" });

  const serviceOptions = services.map((s) => ({
    id: s.id,
    title: ts(`items.${s.id}.title`),
  }));

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Contact info */}
          <Reveal>
            <div className="rounded-2xl border border-ink/10 bg-white p-7">
              <h2 className="font-heading text-xl font-semibold text-ink">
                {t("info.title")}
              </h2>
              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                    <Icon name="mapPin" className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{t("info.addressLabel")}</p>
                    {/* TODO (client): replace the address placeholder in messages/*.json */}
                    <p className="mt-1 leading-relaxed text-body">{t("info.address")}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                    <Icon name="phone" className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{t("info.phoneLabel")}</p>
                    <p className="mt-1 flex flex-col gap-1">
                      <a
                        href={site.phoneLandlineHref}
                        className="text-body transition-colors hover:text-primary"
                      >
                        {site.phoneLandline}
                      </a>
                      <a
                        href={site.phoneMobileHref}
                        className="text-body transition-colors hover:text-primary"
                      >
                        {site.phoneMobile}
                      </a>
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                    <Icon name="mail" className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{t("info.emailLabel")}</p>
                    <p className="mt-1 flex flex-col gap-1">
                      <a
                        href={`mailto:${site.email}`}
                        className="text-body transition-colors hover:text-primary"
                      >
                        {site.email}
                      </a>
                      <a
                        href={`mailto:${site.emailSecondary}`}
                        className="text-body transition-colors hover:text-primary"
                      >
                        {site.emailSecondary}
                      </a>
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                    <Icon name="clock" className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{t("info.hoursLabel")}</p>
                    <p className="mt-1 text-body">{t("info.hours")}</p>
                  </div>
                </li>
              </ul>

              {/* Lazy-loaded map centered on Baku */}
              <div className="mt-7 overflow-hidden rounded-xl border border-ink/10">
                <iframe
                  src="https://maps.google.com/maps?q=Baku%2C%20Azerbaijan&z=11&output=embed"
                  title={t("info.mapTitle")}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-64 w-full border-0"
                />
              </div>
            </div>
          </Reveal>

          {/* Contact form */}
          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-ink/10 bg-white p-7">
              <Suspense fallback={null}>
                <ContactForm serviceOptions={serviceOptions} />
              </Suspense>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
