"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { ServiceCard } from "@/components/services/ServiceCard";

export type ServiceItem = {
  id: string;
  icon: IconName;
  title: string;
  desc: string;
};

type ServicesExplorerProps = {
  items: ServiceItem[];
};

/** Live-searchable grid of all services. */
export function ServicesExplorer({ items }: ServicesExplorerProps) {
  const t = useTranslations("services");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q)
    );
  }, [items, query]);

  return (
    <div>
      <div className="relative max-w-xl">
        <Icon
          name="search"
          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-body"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("searchPlaceholder")}
          aria-label={t("searchAria")}
          className="h-12 w-full rounded-xl border border-ink/15 bg-white pl-12 pr-12 text-sm text-ink shadow-sm outline-none transition-colors placeholder:text-body/70 focus:border-primary"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label={t("clearSearch")}
            className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-body transition-colors hover:bg-paper-dim hover:text-ink"
          >
            <Icon name="x" className="h-4 w-4" />
          </button>
        )}
      </div>

      <p className="mt-4 text-sm text-body" aria-live="polite">
        {t("resultsCount", { count: filtered.length })}
      </p>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-ink/20 bg-white p-12 text-center">
          <Icon name="search" className="mx-auto h-8 w-8 text-body/50" />
          <p className="mt-4 text-base text-body">{t("noResults")}</p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg border border-primary px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
          >
            {t("clearSearch")}
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, i) => (
            <Reveal key={item.id} delay={Math.min((i % 6) * 0.06, 0.3)}>
              <ServiceCard
                id={item.id}
                icon={item.icon}
                title={item.title}
                desc={item.desc}
                requestLabel={t("request")}
              />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
