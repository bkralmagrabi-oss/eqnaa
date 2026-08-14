import { useTranslations } from "next-intl";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ValuesGrid } from "./ValuesGrid";

export function ValuesSection() {
  const t = useTranslations("about.values");

  return (
    <section className="py-20">
      <Container className="flex flex-col gap-12">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />
        <ValuesGrid />
      </Container>
    </section>
  );
}
