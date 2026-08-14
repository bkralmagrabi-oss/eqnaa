import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/shared/Container";
import { DiamondCluster } from "@/components/shared/DecorativeShapes";
import { AboutOverview } from "@/components/about/AboutOverview";
import { VisionMission } from "@/components/about/VisionMission";
import { ValuesSection } from "@/components/about/ValuesSection";
import { AccreditationsStrip } from "@/components/about/AccreditationsStrip";
import { PartnersStrip } from "@/components/about/PartnersStrip";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return { title: t("title") };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "about" });

  return (
    <>
      <section className="relative overflow-hidden py-16 text-center sm:py-20">
        <DiamondCluster className="absolute -end-16 -top-16 h-64 w-64 opacity-70 sm:h-80 sm:w-80" />
        <Container className="relative flex flex-col items-center gap-4">
          <h1 className="text-4xl font-bold text-eqnaa-teal sm:text-5xl">{t("title")}</h1>
          <p className="max-w-2xl text-lg text-eqnaa-ink/70">{t("subtitle")}</p>
        </Container>
      </section>

      <AboutOverview />
      <VisionMission />
      <ValuesSection />
      <AccreditationsStrip />
      <PartnersStrip />
    </>
  );
}
