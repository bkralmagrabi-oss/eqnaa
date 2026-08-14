import { useTranslations } from "next-intl";
import { mapEmbedSrc } from "@/data/contact";

export function MapEmbed() {
  const t = useTranslations("contact");

  return (
    <div className="overflow-hidden rounded-2xl border border-eqnaa-teal/10">
      <iframe
        title={t("mapTitle")}
        src={mapEmbedSrc()}
        className="h-80 w-full sm:h-96"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
