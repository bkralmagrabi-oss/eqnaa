import { useTranslations } from "next-intl";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ValuesGrid } from "@/components/about/ValuesGrid";

export function WhyChooseEqnaa() {
  const t = useTranslations("home.whyChoose");

  return (
    <section className="bg-white py-20">
      <Container className="flex flex-col gap-12">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />
        <ValuesGrid compact />
      </Container>
    </section>
  );
}
