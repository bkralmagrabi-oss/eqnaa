import type { SVGProps } from "react";

export function ServiceConsultationIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 3 4.5 5.8v5.4C4.5 15.9 7.6 19.7 12 21c4.4-1.3 7.5-5.1 7.5-9.8V5.8L12 3Z" />
      <path d="M12 8v4.2" />
      <path d="M12 15.2h.01" />
    </svg>
  );
}
