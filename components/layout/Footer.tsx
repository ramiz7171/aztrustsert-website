import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components/ui/Icon";
import { FooterLanguages } from "@/components/layout/FooterLanguages";
import { Logo } from "@/components/layout/Logo";
import { site } from "@/lib/site";

const quickLinks = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "services", href: "/services" },
  { key: "contact", href: "/contact" },
] as const;

export function Footer() {
  const t = useTranslations("footer");
  const tn = useTranslations("nav");
  const tc = useTranslations("contact.info");

  return (
    <footer className="dark-section border-t border-ink-line bg-ink text-white">
      <div className="tick-marks" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_0.8fr]">
          <div>
            <Link href="/" className="inline-block">
              <Logo />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-body-dark">
              {t("description")}
            </p>
          </div>

          <nav aria-label={t("quickMenu")}>
            <h2 className="eyebrow text-teal">{t("quickMenu")}</h2>
            <ul className="mt-5 space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="text-sm text-body-dark transition-colors hover:text-white"
                  >
                    {tn(item.key)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/client-area"
                  className="text-sm text-body-dark transition-colors hover:text-white"
                >
                  {tn("clientArea")}
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow text-teal">{t("getInTouch")}</h2>
            <ul className="mt-5 space-y-3 text-sm text-body-dark">
              <li className="flex items-start gap-2.5">
                <Icon name="mapPin" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {/* TODO (client): replace the address placeholder in messages/*.json */}
                <span>{tc("address")}</span>
              </li>
              <li>
                <a
                  href={site.phoneLandlineHref}
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Icon name="phone" className="h-4 w-4 shrink-0 text-primary" />
                  {site.phoneLandline}
                </a>
              </li>
              <li>
                <a
                  href={site.phoneMobileHref}
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Icon name="phone" className="h-4 w-4 shrink-0 text-primary" />
                  {site.phoneMobile}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Icon name="mail" className="h-4 w-4 shrink-0 text-primary" />
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.emailSecondary}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Icon name="mail" className="h-4 w-4 shrink-0 text-primary" />
                  {site.emailSecondary}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="eyebrow text-teal">{t("languages")}</h2>
            <div className="mt-5">
              <FooterLanguages />
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-ink-line pt-6">
          <p className="text-center text-xs text-body-dark">{t("rights")}</p>
        </div>
      </div>
    </footer>
  );
}
