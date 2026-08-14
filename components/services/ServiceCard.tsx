import { useTranslations } from "next-intl";
import type { ServiceItem } from "@/data/services";

export function ServiceCard({ service }: { service: ServiceItem }) {
  const t = useTranslations();
  const Icon = service.icon;

  return (
    <div className="group flex flex-col gap-4 rounded-2xl border border-eqnaa-teal/10 bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
      <span className="flex size-14 items-center justify-center rounded-xl bg-eqnaa-gold/10 text-eqnaa-gold transition-colors group-hover:bg-eqnaa-gold group-hover:text-white">
        <Icon className="size-7" />
      </span>
      <h3 className="text-xl font-bold text-eqnaa-teal">
        {t(`${service.messageKey}.name`)}
      </h3>
      <p className="text-sm leading-relaxed text-eqnaa-ink/85">
        {t(`${service.messageKey}.description`)}
      </p>
    </div>
  );
}
