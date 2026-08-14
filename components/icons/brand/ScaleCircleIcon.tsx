import type { SVGProps } from "react";

export function ScaleCircleIcon(props: SVGProps<SVGSVGElement>) {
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
      <path d="M12 6.5v10.5" />
      <path d="M8 8.2h8" />
      <path d="M8.2 8.2 6 12a2.2 2.2 0 0 0 4.4 0L8.2 8.2Z" />
      <path d="M15.8 8.2 13.6 12a2.2 2.2 0 0 0 4.4 0l-2.2-3.8Z" />
      <path d="M9.3 17h5.4" />
    </svg>
  );
}
