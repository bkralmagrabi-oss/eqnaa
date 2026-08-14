import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/shared/Container";
import { buttonStyles } from "@/components/shared/Button";

export function CtaSection() {
  const t = useTranslations("home.cta");

  return (
    <section className="py-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-eqnaa-teal px-8 py-16 text-center sm:px-16">
          <div className="relative flex flex-col items-center gap-6">
            <h2 className="max-w-xl text-3xl font-bold text-white sm:text-4xl">
              {t("title")}
            </h2>
            <p className="max-w-lg text-white/80">{t("subtitle")}</p>
            <Link href="/contact" className={buttonStyles("gold")}>
              {t("button")}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
