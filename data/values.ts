import type { ComponentType, SVGProps } from "react";
import { Handshake, ShieldCheck, Award, Users, HeartHandshake } from "lucide-react";

export type ValueId = "honesty" | "commitment" | "quality" | "teamwork" | "care";

export interface ValueItem {
  id: ValueId;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  messageKey: `about.values.${ValueId}`;
}

export const values: ValueItem[] = [
  { id: "honesty", icon: Handshake, messageKey: "about.values.honesty" },
  { id: "commitment", icon: ShieldCheck, messageKey: "about.values.commitment" },
  { id: "quality", icon: Award, messageKey: "about.values.quality" },
  { id: "teamwork", icon: Users, messageKey: "about.values.teamwork" },
  { id: "care", icon: HeartHandshake, messageKey: "about.values.care" },
];
