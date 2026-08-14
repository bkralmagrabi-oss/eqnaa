import type { SVGProps } from "react";

export function ServiceDisputeIcon(props: SVGProps<SVGSVGElement>) {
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
      <path d="M4 12a8 8 0 0 1 13.3-6" />
      <path d="M20 12a8 8 0 0 1-13.3 6" />
      <path d="M17.3 6h3v-3" />
      <path d="M6.7 18h-3v3" />
      <circle cx={12} cy={12} r={2.1} />
    </svg>
  );
}
