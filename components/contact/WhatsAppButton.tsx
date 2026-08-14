import { useTranslations } from "next-intl";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/data/contact";
import { cn } from "@/lib/cn";

export function WhatsAppButton({ className }: { className?: string }) {
  const t = useTranslations("contact");

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5",
        className,
      )}
    >
      <MessageCircle className="size-4" />
      {t("whatsappCta")}
    </a>
  );
}
