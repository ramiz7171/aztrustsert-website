import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { articles, getArticle } from "@/lib/articles";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

type PageProps = { params: Promise<{ locale: Locale; slug: string }> };

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  const { title, excerpt } = article.translations[locale];
  return pageMetadata(locale, `/articles/${slug}`, `${title} | AZ TRUST SERT`, excerpt);
}

export default async function ArticlePage({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const article = getArticle(slug);
  if (!article) notFound();

  const t = await getTranslations({ locale, namespace: "articles" });
  const { title, body } = article.translations[locale];

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-paper-dim text-ink">
        <div className="tech-grid absolute inset-0" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-gradient-to-br from-white via-white/75 to-primary-soft/40"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <Reveal>
            <Link
              href="/articles"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-deep"
            >
              <Icon name="arrowRight" className="h-4 w-4 rotate-180" />
              {t("back")}
            </Link>
            <time
              dateTime={article.date}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-teal/40 bg-teal/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-teal-deep"
            >
              <Icon name="clock" className="h-3.5 w-3.5" />
              {formatDate(locale, article.date)}
            </time>
            <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              {title}
            </h1>
          </Reveal>
        </div>
        <div className="tick-marks relative" aria-hidden="true" />
      </section>

      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="space-y-6">
            {body.map((paragraph, i) => (
              <p key={i} className="text-base leading-relaxed text-body sm:text-lg">
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>
        <Reveal className="mt-12">
          <Link
            href="/articles"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-primary px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
          >
            <Icon name="arrowRight" className="h-4 w-4 rotate-180" />
            {t("back")}
          </Link>
        </Reveal>
      </article>
    </>
  );
}
