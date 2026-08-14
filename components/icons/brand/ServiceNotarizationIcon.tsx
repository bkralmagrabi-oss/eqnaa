import type { SVGProps } from "react";

export function ServiceNotarizationIcon(props: SVGProps<SVGSVGElement>) {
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
      <path d="M5 3.5h9L18 8v12.5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" />
      <path d="M14 3.5V8h4" />
      <path d="M7.3 12h4.2" />
      <circle cx={14.5} cy={16} r={3} />
      <path d="m13.2 16 .9.9 1.7-1.9" />
    </svg>
  );
}
