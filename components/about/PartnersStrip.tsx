import { useLocale, useTranslations } from "next-intl";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { LogoStrip } from "@/components/shared/LogoStrip";
import { partners } from "@/data/partners";

export function PartnersStrip() {
  const t = useTranslations("about.partners");
  const locale = useLocale();

  return (
    <section className="py-20">
      <Container className="flex flex-col gap-10">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />
        <LogoStrip items={partners} locale={locale} />
      </Container>
    </section>
  );
}
