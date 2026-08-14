import type { SVGProps } from "react";

export function ColumnCircleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx={12} cy={12} r={10.3} />
      <path d="M7 8.5 12 6l5 2.5" />
      <path d="M8.3 10v5.2" />
      <path d="M10.6 10v5.2" />
      <path d="M13.4 10v5.2" />
      <path d="M15.7 10v5.2" />
      <path d="M7 17h10" />
      <path d="M7.5 15.2h9" />
    </svg>
  );
}
