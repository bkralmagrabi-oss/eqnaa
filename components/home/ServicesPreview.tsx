import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServicesGrid } from "@/components/services/ServicesGrid";
import { buttonStyles } from "@/components/shared/Button";

export function ServicesPreview() {
  const t = useTranslations("home.servicesPreview");

  return (
    <section className="py-20">
      <Container className="flex flex-col gap-12">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />
        <ServicesGrid limit={3} />
        <div className="flex justify-center">
          <Link href="/services" className={buttonStyles("outline")}>
            {t("cta")}
          </Link>
        </div>
      </Container>
    </section>
  );
}
