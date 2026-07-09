import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components/ui/Icon";

export default function NotFoundPage() {
  const t = useTranslations("notFound");

  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-4 py-28 text-center sm:px-6">
      <p className="font-heading text-7xl font-bold text-primary/25">404</p>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {t("title")}
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-body">{t("text")}</p>
      <Link
        href="/"
        className="mt-9 inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary-deep hover:shadow-lift"
      >
        <Icon name="arrowRight" className="h-4 w-4 rotate-180" />
        {t("cta")}
      </Link>
    </section>
  );
}
