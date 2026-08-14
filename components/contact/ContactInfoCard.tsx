import { Mail, MapPin, Phone } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { contact } from "@/data/contact";
import { WhatsAppButton } from "./WhatsAppButton";

export function ContactInfoCard() {
  const t = useTranslations("contact");
  const locale = useLocale();

  const rows = [
    {
      icon: Phone,
      label: t("phone"),
      value: contact.primaryPhoneDisplay,
      href: `tel:${contact.primaryPhoneE164}`,
    },
    {
      icon: Phone,
      label: t("secondaryPhone"),
      value: contact.secondaryPhoneDisplay,
      href: `tel:${contact.secondaryPhoneE164}`,
    },
    {
      icon: Mail,
      label: t("email"),
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    {
      icon: MapPin,
      label: t("address"),
      value: locale === "ar" ? contact.addressAr : contact.addressEn,
      href: undefined,
    },
  ];

  return (
    <div className="flex flex-col gap-6 rounded-2xl border border-eqnaa-teal/10 bg-white p-6 sm:p-8">
      <h2 className="text-2xl font-bold text-eqnaa-teal">{t("infoTitle")}</h2>

      <div className="flex flex-col gap-5">
        {rows.map(({ icon: Icon, label, value, href }) => {
          const content = (
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full bg-eqnaa-teal/10 text-eqnaa-teal">
                <Icon className="size-4" />
              </span>
              <div className="flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-wide text-eqnaa-ink/70">
                  {label}
                </span>
                <span className="text-sm font-medium text-eqnaa-ink">{value}</span>
              </div>
            </div>
          );

          return href ? (
            <a key={label} href={href} className="transition-opacity hover:opacity-70">
              {content}
            </a>
          ) : (
            <div key={label}>{content}</div>
          );
        })}
      </div>

      <WhatsAppButton />
    </div>
  );
}
