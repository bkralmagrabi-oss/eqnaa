import { cn } from "@/lib/cn";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "start";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start text-start",
        className,
      )}
    >
      {eyebrow ? (
        <span className="text-sm font-semibold uppercase tracking-wide text-eqnaa-gold">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="text-3xl font-bold text-eqnaa-teal sm:text-4xl">{title}</h2>
      {subtitle ? (
        <p className="max-w-2xl text-base text-eqnaa-ink/85 sm:text-lg">{subtitle}</p>
      ) : null}
    </div>
  );
}
