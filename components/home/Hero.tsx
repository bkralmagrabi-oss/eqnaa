import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/shared/Container";
import { DiamondCluster, WingShape } from "@/components/shared/DecorativeShapes";
import { buttonStyles } from "@/components/shared/Button";

export function Hero() {
  const t = useTranslations("home.hero");
  const locale = useLocale();

  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <WingShape className="absolute -start-16 top-0 h-[120%] w-auto rtl:-scale-x-100" />
      <DiamondCluster className="absolute -end-10 -top-10 h-72 w-72 sm:h-96 sm:w-96" />

      <Container className="relative flex flex-col items-center gap-6 text-center">
        <Image
          src="/images/logo/eqnaa-logo-full.png"
          alt={locale === "ar" ? "شركة إقناع للمحاماة والاستشارات القانونية" : "Eqnaa Legal Consultancy"}
          width={280}
          height={196}
          priority
          className="h-52 w-auto sm:h-64"
        />
        <h1 className="max-w-3xl text-3xl font-bold leading-tight text-eqnaa-teal sm:text-4xl lg:text-5xl">
          {t("eyebrow")}
        </h1>
        <p className="max-w-2xl text-lg text-eqnaa-ink/90">{t("subtitle")}</p>

        <div className="mt-4 flex flex-col gap-4 sm:flex-row">
          <Link href="/contact" className={buttonStyles("primary")}>
            {t("ctaPrimary")}
          </Link>
          <Link href="/services" className={buttonStyles("outline")}>
            {t("ctaSecondary")}
          </Link>
        </div>
      </Container>
    </section>
  );
}
