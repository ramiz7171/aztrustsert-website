import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { getSortedArticles } from "@/lib/articles";
import { formatDate } from "@/lib/format";

export function LatestArticles({ locale }: { locale: Locale }) {
  const t = useTranslations("home.latestArticles");
  const ta = useTranslations("articles");
  const latest = getSortedArticles().slice(0, 3);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />
        <Reveal>
          <Link
            href="/articles"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-teal-deep"
          >
            {t("viewAll")}
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {latest.map((article, i) => (
          <Reveal key={article.slug} delay={i * 0.08}>
            <ArticleCard
              slug={article.slug}
              dateISO={article.date}
              dateFormatted={formatDate(locale, article.date)}
              title={article.translations[locale].title}
              excerpt={article.translations[locale].excerpt}
              readMoreLabel={ta("readMore")}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
