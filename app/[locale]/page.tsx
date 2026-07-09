import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { AboutPreview } from "@/components/home/AboutPreview";
import { CtaBand } from "@/components/home/CtaBand";
import { Hero } from "@/components/home/Hero";
import { LatestArticles } from "@/components/home/LatestArticles";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { StatsBand } from "@/components/home/StatsBand";
import { UsefulInfo } from "@/components/home/UsefulInfo";
import { pageMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.home" });
  return pageMetadata(locale, "", t("title"), t("description"));
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <StatsBand />
      <ServicesPreview />
      <AboutPreview />
      <UsefulInfo />
      <CtaBand />
      <LatestArticles locale={locale} />
    </>
  );
}
