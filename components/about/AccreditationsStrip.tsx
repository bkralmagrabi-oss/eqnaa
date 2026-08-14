import { useLocale, useTranslations } from "next-intl";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { LogoStrip } from "@/components/shared/LogoStrip";
import { accreditations } from "@/data/accreditations";

export function AccreditationsStrip() {
  const t = useTranslations("about.accreditations");
  const locale = useLocale();

  return (
    <section className="bg-white py-20">
      <Container className="flex flex-col gap-10">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />
        <LogoStrip items={accreditations} locale={locale} />
      </Container>
    </section>
  );
}
