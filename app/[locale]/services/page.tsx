import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/shared/Container";
import { WingShape } from "@/components/shared/DecorativeShapes";
import { ServicesGrid } from "@/components/services/ServicesGrid";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "services" });
  return { title: t("title") };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "services" });

  return (
    <>
      <section className="relative overflow-hidden py-16 text-center sm:py-20">
        <WingShape className="absolute -end-24 top-0 h-full w-auto opacity-60 rtl:-scale-x-100" />
        <Container className="relative flex flex-col items-center gap-4">
          <h1 className="text-4xl font-bold text-eqnaa-teal sm:text-5xl">{t("title")}</h1>
          <p className="max-w-2xl text-lg text-eqnaa-ink/70">{t("subtitle")}</p>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <ServicesGrid />
        </Container>
      </section>
    </>
  );
}
