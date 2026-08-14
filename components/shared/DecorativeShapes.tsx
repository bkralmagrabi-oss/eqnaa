import { cn } from "@/lib/cn";

/**
 * Low-opacity brand watermark shapes reused across section backgrounds.
 * Purely decorative — always aria-hidden, never carries content.
 */
export function DiamondCluster({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={cn("pointer-events-none select-none", className)}
      aria-hidden="true"
    >
      <rect
        x="40"
        y="40"
        width="150"
        height="150"
        transform="rotate(45 115 115)"
        fill="var(--color-eqnaa-pale-teal)"
        opacity={0.5}
      />
      <rect
        x="190"
        y="130"
        width="110"
        height="110"
        transform="rotate(45 245 185)"
        fill="var(--color-eqnaa-pale-sand)"
        opacity={0.55}
      />
      <rect
        x="60"
        y="230"
        width="70"
        height="70"
        transform="rotate(45 95 265)"
        fill="var(--color-eqnaa-pale-sand)"
        opacity={0.4}
      />
    </svg>
  );
}

export function WingShape({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 500"
      className={cn("pointer-events-none select-none", className)}
      aria-hidden="true"
    >
      <path
        d="M150 20
           C 90 60, 60 140, 70 220
           C 78 290, 40 340, 20 480
           C 90 440, 120 380, 130 300
           C 138 240, 150 220, 170 260
           C 190 320, 175 400, 210 480
           C 260 420, 250 320, 220 250
           C 195 190, 210 100, 150 20 Z"
        fill="var(--color-eqnaa-pale-teal)"
        opacity={0.45}
      />
    </svg>
  );
}
