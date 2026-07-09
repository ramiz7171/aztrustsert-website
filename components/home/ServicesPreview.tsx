import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/services/ServiceCard";
import { featuredServiceIds, services } from "@/lib/services";

export function ServicesPreview() {
  const t = useTranslations("home.servicesPreview");
  const ts = useTranslations("services");

  const featured = featuredServiceIds
    .map((id) => services.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((service, i) => (
          <Reveal key={service.id} delay={Math.min(i * 0.08, 0.4)}>
            <ServiceCard
              id={service.id}
              icon={service.icon}
              title={ts(`items.${service.id}.title`)}
              desc={ts(`items.${service.id}.desc`)}
              requestLabel={ts("request")}
            />
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-12 text-center">
        <Link
          href="/services"
          className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary-deep hover:shadow-lift"
        >
          {t("viewAll")}
          <Icon name="arrowRight" className="h-4 w-4" />
        </Link>
      </Reveal>
    </section>
  );
}
