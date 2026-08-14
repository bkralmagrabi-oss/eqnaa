import { useTranslations } from "next-intl";
import { Container } from "@/components/shared/Container";
import { ScaleCircleIcon } from "@/components/icons/brand";
import { Target } from "lucide-react";

export function VisionMission() {
  const t = useTranslations("about");

  const blocks = [
    { key: "vision", Icon: Target },
    { key: "mission", Icon: ScaleCircleIcon },
  ] as const;

  return (
    <section className="bg-white py-20">
      <Container className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {blocks.map(({ key, Icon }) => (
          <div
            key={key}
            className="flex flex-col gap-4 rounded-2xl border border-eqnaa-teal/10 p-8"
          >
            <span className="flex size-14 items-center justify-center rounded-xl bg-eqnaa-gold/10 text-eqnaa-gold">
              <Icon className="size-7" />
            </span>
            <h3 className="text-2xl font-bold text-eqnaa-teal">{t(`${key}.title`)}</h3>
            <p className="text-base leading-relaxed text-eqnaa-ink/90">
              {t(`${key}.body`)}
            </p>
          </div>
        ))}
      </Container>
    </section>
  );
}
