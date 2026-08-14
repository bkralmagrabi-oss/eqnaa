import { useTranslations } from "next-intl";
import type { ValueItem } from "@/data/values";
import { cn } from "@/lib/cn";

export function ValueCard({
  value,
  compact = false,
}: {
  value: ValueItem;
  compact?: boolean;
}) {
  const t = useTranslations();
  const Icon = value.icon;

  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-2xl border border-eqnaa-teal/10 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg",
        compact ? "p-6" : "p-7",
      )}
    >
      <span className="flex size-12 items-center justify-center rounded-xl bg-eqnaa-teal/10 text-eqnaa-teal">
        <Icon className="size-6" />
      </span>
      <h3 className="text-lg font-bold text-eqnaa-teal">{t(`${value.messageKey}.title`)}</h3>
      {!compact ? (
        <p className="text-sm leading-relaxed text-eqnaa-ink/85">
          {t(`${value.messageKey}.body`)}
        </p>
      ) : null}
    </div>
  );
}
