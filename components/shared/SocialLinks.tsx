import { socialLinks } from "@/data/socialLinks";
import { cn } from "@/lib/cn";

export function SocialLinks({ className }: { className?: string }) {
  if (socialLinks.length === 0) return null;

  return (
    <div className={cn("flex items-center gap-3", className)}>
      {socialLinks.map(({ id, href, label, icon: Icon }) => (
        <a
          key={id}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="flex size-9 items-center justify-center rounded-full border border-eqnaa-teal/20 text-eqnaa-teal transition-colors hover:border-eqnaa-gold hover:text-eqnaa-gold"
        >
          <Icon className="size-4" />
        </a>
      ))}
    </div>
  );
}
