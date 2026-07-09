"use client";

import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const localeNames: Record<string, string> = {
  az: "Azərbaycan",
  en: "English",
  ru: "Русский",
};

export function FooterLanguages() {
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <ul className="space-y-2.5">
      {routing.locales.map((l) => (
        <li key={l}>
          <Link
            href={pathname}
            locale={l}
            className={`text-sm transition-colors hover:text-ink ${
              l === locale ? "font-semibold text-primary" : "text-body"
            }`}
          >
            {localeNames[l]}
          </Link>
        </li>
      ))}
    </ul>
  );
}
