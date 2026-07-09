import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Reveal } from "@/components/motion/Reveal";
import { PageHeader } from "@/components/ui/PageHeader";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { getSortedArticles } from "@/lib/articles";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.articles" });
  return pageMetadata(locale, "/articles", t("title"), t("description"));
}

export default async function ArticlesPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "articles" });
  const articles = getSortedArticles();

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, i) => (
            <Reveal key={article.slug} delay={Math.min((i % 3) * 0.08, 0.3)}>
              <ArticleCard
                slug={article.slug}
                dateISO={article.date}
                dateFormatted={formatDate(locale, article.date)}
                title={article.translations[locale].title}
                excerpt={article.translations[locale].excerpt}
                readMoreLabel={t("readMore")}
              />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
