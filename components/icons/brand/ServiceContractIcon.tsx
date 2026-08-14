import type { SVGProps } from "react";

export function ServiceContractIcon(props: SVGProps<SVGSVGElement>) {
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
      <path d="M6 3.5h8.5L19 8v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" />
      <path d="M14 3.5V8h5" />
      <path d="M8.3 12h6.4" />
      <path d="M8.3 14.6h6.4" />
      <path d="m8.3 17.2 1.8 1.8 3-3.4" />
    </svg>
  );
}
