import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/shared/Container";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileNav } from "./MobileNav";

const navItems = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/services", key: "services" },
  { href: "/contact", key: "contact" },
] as const;

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();

  return (
    <header className="sticky top-0 z-40 border-b border-eqnaa-teal/10 bg-eqnaa-off-white/90 backdrop-blur-sm">
      <Container className="flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/logo/eqnaa-logo-full.png"
            alt={locale === "ar" ? "شركة إقناع للمحاماة والاستشارات القانونية" : "Eqnaa Legal Consultancy"}
            width={204}
            height={327}
            priority
            className="h-14 w-auto"
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className="text-sm font-semibold text-eqnaa-ink/90 transition-colors hover:text-eqnaa-teal"
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <LanguageSwitcher />
          <Link
            href="/contact"
            className="rounded-full bg-eqnaa-teal px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-eqnaa-teal-dark"
          >
            {t("contactCta")}
          </Link>
        </div>

        <MobileNav />
      </Container>
    </header>
  );
}
