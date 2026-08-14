import { Mail, MapPin, Phone } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/shared/Container";
import { contact } from "@/data/contact";
import { buttonStyles } from "@/components/shared/Button";

export function ContactSnippet() {
  const t = useTranslations();
  const locale = useLocale();

  const items = [
    {
      icon: Phone,
      label: t("contact.phone"),
      value: contact.primaryPhoneDisplay,
      href: `tel:${contact.primaryPhoneE164}`,
      internal: false,
    },
    {
      icon: Mail,
      label: t("contact.email"),
      value: contact.email,
      href: `mailto:${contact.email}`,
      internal: false,
    },
    {
      icon: MapPin,
      label: t("contact.address"),
      value: locale === "ar" ? contact.addressAr : contact.addressEn,
      href: "/contact",
      internal: true,
    },
  ] as const;

  return (
    <section className="bg-white py-20">
      <Container className="flex flex-col gap-10">
        <h2 className="text-center text-2xl font-bold text-eqnaa-teal sm:text-3xl">
          {t("home.contactSnippet.title")}
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {items.map(({ icon: Icon, label, value, href, internal }) => {
            const cardClassName =
              "flex flex-col items-center gap-3 rounded-2xl border border-eqnaa-teal/10 p-7 text-center transition-colors hover:border-eqnaa-gold/40";
            const content = (
              <>
                <span className="flex size-12 items-center justify-center rounded-full bg-eqnaa-teal/10 text-eqnaa-teal">
                  <Icon className="size-5" />
                </span>
                <span className="text-sm font-semibold text-eqnaa-ink/75">{label}</span>
                <span className="text-sm font-medium text-eqnaa-teal">{value}</span>
              </>
            );

            return internal ? (
              <Link key={label} href={href} className={cardClassName}>
                {content}
              </Link>
            ) : (
              <a key={label} href={href} className={cardClassName}>
                {content}
              </a>
            );
          })}
        </div>

        <div className="flex justify-center">
          <Link href="/contact" className={buttonStyles("outline")}>
            {t("home.contactSnippet.cta")}
          </Link>
        </div>
      </Container>
    </section>
  );
}
