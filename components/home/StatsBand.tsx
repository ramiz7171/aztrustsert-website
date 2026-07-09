import { useTranslations } from "next-intl";
import { Counter } from "@/components/motion/Counter";
import { Reveal } from "@/components/motion/Reveal";
import { services } from "@/lib/services";

// TODO [YEAR_PLACEHOLDER] (client): replace with the real number of years of experience.
const YEARS_OF_EXPERIENCE = 10;

// TODO [NUMBER_PLACEHOLDER] (client): replace with the real number of completed certifications.
const COMPLETED_CERTIFICATIONS = 500;

export function StatsBand() {
  const t = useTranslations("stats");

  const stats = [
    { value: YEARS_OF_EXPERIENCE, suffix: "+", label: t("years") },
    { value: services.length, suffix: "", label: t("categories") },
    { value: COMPLETED_CERTIFICATIONS, suffix: "+", label: t("certifications") },
  ];

  return (
    <section className="border-b border-ink/10 bg-paper-dim">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-3 sm:px-6 lg:px-8">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.1} className="text-center">
            <p className="font-heading text-4xl font-bold text-primary sm:text-5xl">
              <Counter value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-2 text-sm font-medium text-body">{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
