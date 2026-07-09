"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/layout/Logo";

const navItems = [
  { key: "home", href: "/" },
  { key: "legislation", href: "/legislation" },
  { key: "services", href: "/services" },
  { key: "articles", href: "/articles" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
] as const;

function LanguageSwitcher({ className = "" }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("header");

  return (
    <div
      className={`flex items-center gap-0.5 rounded-full border border-ink-line p-1 ${className}`}
      aria-label={t("switchLanguage")}
    >
      {routing.locales.map((l) => (
        <Link
          key={l}
          href={pathname}
          locale={l}
          aria-current={l === locale ? "true" : undefined}
          className={`rounded-full px-2.5 py-1.5 text-xs font-semibold uppercase tracking-wide transition-colors ${
            l === locale
              ? "bg-primary text-white"
              : "text-body-dark hover:text-white"
          }`}
        >
          {l}
        </Link>
      ))}
    </div>
  );
}

export function Header() {
  const t = useTranslations("nav");
  const th = useTranslations("header");
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  // Close the mobile menu on navigation (render-time state adjustment)
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`dark-section sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-ink-line bg-ink/85 shadow-lift-dark backdrop-blur-md"
          : "bg-ink"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label={th("homeAria")} className="shrink-0">
          <Logo tagline={th("tagline")} />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isActive(item.href)
                  ? "text-white"
                  : "text-body-dark hover:text-white"
              }`}
            >
              {t(item.key)}
              {isActive(item.href) && (
                <span className="mt-0.5 block h-px bg-teal" aria-hidden="true" />
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <LanguageSwitcher />
          <Link
            href="/client-area"
            className="rounded-lg border border-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary"
          >
            {t("clientArea")}
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label={th("openMenu")}
          aria-expanded={menuOpen}
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-ink-line text-white xl:hidden"
        >
          <Icon name="menu" className="h-5 w-5" />
        </button>
      </div>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="dark-section fixed inset-0 z-50 flex flex-col bg-ink xl:hidden"
          >
            <div className="flex h-[72px] items-center justify-between px-4 sm:px-6">
              <Link href="/" aria-label={th("homeAria")}>
                <Logo tagline={th("tagline")} />
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label={th("closeMenu")}
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-ink-line text-white"
              >
                <Icon name="x" className="h-5 w-5" />
              </button>
            </div>
            <nav
              className="flex flex-1 flex-col justify-center gap-1 px-6 pb-8"
              aria-label="Mobile"
            >
              {navItems.map((item, i) => (
                <motion.div
                  key={item.key}
                  initial={reduceMotion ? false : { opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.3, ease: "easeOut" }}
                >
                  <Link
                    href={item.href}
                    className={`block rounded-lg px-3 py-3.5 font-heading text-2xl font-semibold ${
                      isActive(item.href) ? "text-teal" : "text-white"
                    }`}
                  >
                    {t(item.key)}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35, duration: 0.3, ease: "easeOut" }}
                className="mt-6 flex flex-col gap-4 px-3"
              >
                <Link
                  href="/client-area"
                  className="rounded-lg border border-primary px-5 py-3 text-center text-base font-semibold text-white transition-colors hover:bg-primary"
                >
                  {t("clientArea")}
                </Link>
                <LanguageSwitcher className="self-center" />
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
