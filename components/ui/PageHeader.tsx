import { Reveal } from "@/components/motion/Reveal";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
};

/** Light page header band used on inner pages. */
export function PageHeader({ eyebrow, title, subtitle }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-paper-dim text-ink">
      <div className="tech-grid absolute inset-0" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-br from-white via-white/75 to-primary-soft/40"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Reveal>
          <p className="eyebrow text-primary">{eyebrow}</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-body sm:text-lg">
              {subtitle}
            </p>
          )}
        </Reveal>
      </div>
      <div className="tick-marks relative" aria-hidden="true" />
    </section>
  );
}
