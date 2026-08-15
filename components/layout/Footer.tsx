import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/shared/Container";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { contact } from "@/data/contact";

const navItems = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/services", key: "services" },
  { href: "/contact", key: "contact" },
] as const;

export function Footer() {
  const t = useTranslations();
  const locale = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-eqnaa-teal/10 bg-white">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1">
          <Image
            src="/images/logo/eqnaa-logo-full.png"
            alt={locale === "ar" ? "شركة إقناع للمحاماة والاستشارات القانونية" : "Eqnaa Legal Consultancy"}
            width={204}
            height={327}
            className="h-16 w-auto self-start"
          />
          <p className="text-sm text-eqnaa-ink/85">{t("footer.tagline")}</p>
          <SocialLinks />
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-eqnaa-teal">
            {t("footer.quickLinks")}
          </h3>
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className="text-sm text-eqnaa-ink/85 transition-colors hover:text-eqnaa-gold"
            >
              {t(`nav.${item.key}`)}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:col-span-2 lg:col-span-2">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-eqnaa-teal">
            {t("footer.contactTitle")}
          </h3>
          <a
            href={`tel:${contact.primaryPhoneE164}`}
            className="flex items-center gap-2.5 text-sm text-eqnaa-ink/85 transition-colors hover:text-eqnaa-gold"
          >
            <Phone className="size-4 shrink-0 text-eqnaa-gold" />
            {contact.primaryPhoneDisplay}
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="flex items-center gap-2.5 text-sm text-eqnaa-ink/85 transition-colors hover:text-eqnaa-gold"
          >
            <Mail className="size-4 shrink-0 text-eqnaa-gold" />
            {contact.email}
          </a>
          <p className="flex items-start gap-2.5 text-sm text-eqnaa-ink/85">
            <MapPin className="mt-0.5 size-4 shrink-0 text-eqnaa-gold" />
            {locale === "ar" ? contact.addressAr : contact.addressEn}
          </p>
        </div>
      </Container>

      <div className="border-t border-eqnaa-teal/10 py-5">
        <Container className="flex flex-col items-center justify-between gap-2 text-center text-xs text-eqnaa-ink/75 sm:flex-row sm:text-start">
          <span>
            © {year} {t("footer.companyName")}
          </span>
          <span>{t("footer.rightsReserved")}</span>
        </Container>
      </div>
    </footer>
  );
}
