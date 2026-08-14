import type { SVGProps } from "react";

export function ServiceCompanyIcon(props: SVGProps<SVGSVGElement>) {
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
      <path d="M5 21V6.5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1V21" />
      <path d="M13 10.5h5a1 1 0 0 1 1 1V21" />
      <path d="M7.5 8.7h1.6" />
      <path d="M7.5 11.6h1.6" />
      <path d="M7.5 14.5h1.6" />
      <path d="M10.9 8.7h1.6" />
      <path d="M10.9 11.6h1.6" />
      <path d="M10.9 14.5h1.6" />
      <path d="M15.6 13.5h1.6" />
      <path d="M15.6 16.4h1.6" />
      <path d="M3 21h18" />
    </svg>
  );
}
