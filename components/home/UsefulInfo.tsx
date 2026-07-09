import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const advantageKeys = ["a1", "a2", "a3", "a4", "a5"] as const;

const infoCards: { key: "whatIsCert" | "procedure" | "cost"; href: string; icon: IconName }[] = [
  { key: "whatIsCert", href: "/information/what-is-certification", icon: "shieldCheck" },
  { key: "procedure", href: "/information/radio-equipment-certification-procedure", icon: "radio" },
  { key: "cost", href: "/information/service-cost-and-payment", icon: "fileText" },
];

export function UsefulInfo() {
  const t = useTranslations("home.usefulInfo");

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <ol className="space-y-4">
          {advantageKeys.map((key, i) => (
            <Reveal key={key} delay={Math.min(i * 0.08, 0.35)}>
              <li className="flex items-start gap-4 rounded-xl border border-ink/10 bg-white p-5 transition-shadow hover:shadow-lift">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal/10 font-heading text-sm font-bold text-teal-deep">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-sm leading-relaxed text-body sm:text-base">
                  {t(`advantages.${key}`)}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>

        <div>
          <Reveal>
            <h3 className="eyebrow text-primary">{t("cardsTitle")}</h3>
          </Reveal>
          <div className="mt-5 space-y-4">
            {infoCards.map((card, i) => (
              <Reveal key={card.key} delay={Math.min(i * 0.08, 0.3)}>
                <Link
                  href={card.href}
                  className="group flex items-start gap-4 rounded-xl border border-ink/10 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lift"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon name={card.icon} className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-heading text-base font-semibold text-ink">
                      {t(`cards.${card.key}.title`)}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-body">
                      {t(`cards.${card.key}.desc`)}
                    </span>
                  </span>
                  <Icon
                    name="arrowRight"
                    className="ml-auto mt-1 h-4 w-4 shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
