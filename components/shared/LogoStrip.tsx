import type { BadgeItem } from "@/data/accreditations";

export function LogoStrip({
  items,
  locale,
}: {
  items: BadgeItem[];
  locale: string;
}) {
  return (
    <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
      {items.map((item) => (
        <span
          key={item.id}
          className="rounded-full border border-eqnaa-teal/15 bg-white px-5 py-2.5 text-sm font-medium text-eqnaa-teal shadow-sm transition-colors hover:border-eqnaa-gold/40 hover:text-eqnaa-gold"
        >
          {locale === "ar" ? item.nameAr : item.nameEn}
        </span>
      ))}
    </div>
  );
}
