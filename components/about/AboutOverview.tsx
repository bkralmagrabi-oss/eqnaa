import { useTranslations } from "next-intl";
import { Container } from "@/components/shared/Container";
import { ColumnCircleIcon } from "@/components/icons/brand";

export function AboutOverview() {
  const t = useTranslations("about.overview");

  return (
    <section className="py-20">
      <Container className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-eqnaa-teal/10 text-eqnaa-teal">
          <ColumnCircleIcon className="size-8" />
        </span>
        <h2 className="text-3xl font-bold text-eqnaa-teal sm:text-4xl">{t("title")}</h2>
        <p className="text-base leading-relaxed text-eqnaa-ink/90 sm:text-lg">
          {t("body")}
        </p>
      </Container>
    </section>
  );
}
