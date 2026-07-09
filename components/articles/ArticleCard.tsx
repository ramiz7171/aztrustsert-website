import { Link } from "@/i18n/navigation";
import { Icon } from "@/components/ui/Icon";

type ArticleCardProps = {
  slug: string;
  dateISO: string;
  dateFormatted: string;
  title: string;
  excerpt: string;
  readMoreLabel: string;
};

export function ArticleCard({
  slug,
  dateISO,
  dateFormatted,
  title,
  excerpt,
  readMoreLabel,
}: ArticleCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift">
      <time
        dateTime={dateISO}
        className="inline-flex w-fit items-center gap-2 rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold tracking-wide text-primary-deep"
      >
        <Icon name="clock" className="h-3.5 w-3.5" />
        {dateFormatted}
      </time>
      <h3 className="mt-4 font-heading text-lg font-semibold leading-snug text-ink">
        <Link
          href={`/articles/${slug}`}
          className="transition-colors group-hover:text-primary"
        >
          {title}
        </Link>
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-body">{excerpt}</p>
      <Link
        href={`/articles/${slug}`}
        className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-teal-deep"
      >
        {readMoreLabel} »
      </Link>
    </article>
  );
}
