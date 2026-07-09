import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { site } from "@/lib/site";

/**
 * Builds localized metadata with canonical + hreflang alternates,
 * Open Graph and Twitter cards for a page.
 *
 * @param path Route path without the locale prefix, e.g. "/services".
 */
export function pageMetadata(
  locale: string,
  path: string,
  title: string,
  description: string
): Metadata {
  const url = `${site.url}/${locale}${path}`;
  const languages: Record<string, string> = Object.fromEntries(
    routing.locales.map((l) => [l, `${site.url}/${l}${path}`])
  );
  languages["x-default"] = `${site.url}/${routing.defaultLocale}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale,
      type: "website",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}
