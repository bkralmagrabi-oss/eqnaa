"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const t = useTranslations("nav");
  const pathname = usePathname();
  const router = useRouter();
  const nextLocale = locale === "ar" ? "en" : "ar";

  return (
    <button
      type="button"
      onClick={() => router.replace(pathname, { locale: nextLocale })}
      className={cn(
        "rounded-full border border-eqnaa-teal/25 px-4 py-1.5 text-sm font-semibold text-eqnaa-teal transition-colors hover:border-eqnaa-gold hover:text-eqnaa-gold",
        className,
      )}
      aria-label={t("switchLanguage")}
    >
      {t("switchLanguage")}
    </button>
  );
}
