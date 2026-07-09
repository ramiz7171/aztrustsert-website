import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { articles } from "@/lib/articles";
import { site } from "@/lib/site";

const staticPaths = [
  "",
  "/legislation",
  "/services",
  "/articles",
  "/about",
  "/contact",
  "/client-area",
  "/information/what-is-certification",
  "/information/radio-equipment-certification-procedure",
  "/information/service-cost-and-payment",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...staticPaths,
    ...articles.map((a) => `/articles/${a.slug}`),
  ];

  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${site.url}/${locale}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((l) => [l, `${site.url}/${l}${path}`])
        ),
      },
    }))
  );
}
