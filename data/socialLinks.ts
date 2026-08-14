import type { ComponentType, SVGProps } from "react";

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

// No official social media accounts exist yet. Populate this array once
// Eqnaa's real profile links are available — SocialLinks renders nothing
// while it's empty, so no component changes are needed later.
export const socialLinks: SocialLink[] = [];
