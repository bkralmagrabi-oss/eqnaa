import type { SVGProps } from "react";

export function ServiceRepresentationIcon(props: SVGProps<SVGSVGElement>) {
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
      <path d="M12 3v13" />
      <path d="M7.5 5.5h9" />
      <path d="M4 7 2 11a1.9 1.9 0 0 0 3.8 0L4 7Z" />
      <path d="M20 7l-2 4a1.9 1.9 0 0 0 3.8 0L20 7Z" />
      <path d="M8.5 21c0-2.2 1.6-3.5 3.5-3.5s3.5 1.3 3.5 3.5" />
    </svg>
  );
}
