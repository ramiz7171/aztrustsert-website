import { Link } from "@/i18n/navigation";
import { Icon, type IconName } from "@/components/ui/Icon";

type ServiceCardProps = {
  id: string;
  icon: IconName;
  title: string;
  desc: string;
  requestLabel: string;
};

export function ServiceCard({ id, icon, title, desc, requestLabel }: ServiceCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
        <Icon name={icon} className="h-6 w-6" />
      </div>
      <h3 className="mt-5 font-heading text-base font-semibold leading-snug text-ink">
        {title}
      </h3>
      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-body">{desc}</p>
      <Link
        href={{ pathname: "/contact", query: { service: id } }}
        className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-teal-deep"
      >
        {requestLabel}
        <Icon name="arrowRight" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    </article>
  );
}
