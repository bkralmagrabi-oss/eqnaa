import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/shared/Container";
import { DiamondCluster } from "@/components/shared/DecorativeShapes";
import { buttonStyles } from "@/components/shared/Button";

export default async function LocaleNotFound() {
  const t = await getTranslations("notFound");

  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden py-20">
      <DiamondCluster className="absolute -end-16 top-1/2 h-72 w-72 -translate-y-1/2 opacity-60" />
      <Container className="relative flex flex-col items-center gap-5 text-center">
        <span className="text-6xl font-bold text-eqnaa-gold">{t("title")}</span>
        <h1 className="text-3xl font-bold text-eqnaa-teal sm:text-4xl">{t("heading")}</h1>
        <p className="max-w-md text-eqnaa-ink/70">{t("body")}</p>
        <Link href="/" className={buttonStyles("primary")}>
          {t("cta")}
        </Link>
      </Container>
    </section>
  );
}
