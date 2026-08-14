import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/shared/Container";
import { DiamondCluster } from "@/components/shared/DecorativeShapes";
import { ContactInfoCard } from "@/components/contact/ContactInfoCard";
import { ContactForm } from "@/components/contact/ContactForm";
import { MapEmbed } from "@/components/contact/MapEmbed";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return { title: t("title") };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "contact" });

  return (
    <>
      <section className="relative overflow-hidden py-16 text-center sm:py-20">
        <DiamondCluster className="absolute -start-16 -top-16 h-64 w-64 opacity-70 sm:h-80 sm:w-80" />
        <Container className="relative flex flex-col items-center gap-4">
          <h1 className="text-4xl font-bold text-eqnaa-teal sm:text-5xl">{t("title")}</h1>
          <p className="max-w-2xl text-lg text-eqnaa-ink/70">{t("subtitle")}</p>
        </Container>
      </section>

      <section className="pb-20">
        <Container className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <ContactInfoCard />
          </div>
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <MapEmbed />
        </Container>
      </section>
    </>
  );
}
