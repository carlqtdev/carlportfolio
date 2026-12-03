import type { SVGProps } from "react";

/**
 * Christmas scenery: drifting snow, a soft vignette, pine boughs in the top
 * corners and a single hanging bauble. It paints in both light and dark themes.
 * Everything is decorative, non-interactive and hidden from assistive
 * technology; reduced-motion users get the same scene without animation.
 */
export function ChristmasDecor() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="christmas-vignette absolute inset-0" />

      <div className="christmas-snow-layer christmas-snow-far" />
      <div className="christmas-snow-layer christmas-snow-near" />

      <PineBough className="absolute -top-8 -left-10 h-48 w-48 text-accent/30 sm:h-64 sm:w-64" />
      <PineBough className="absolute -top-8 -right-10 h-48 w-48 -scale-x-100 text-accent/25 sm:h-64 sm:w-64" />

      <div className="christmas-bauble absolute top-14 right-[10%] hidden text-accent-alt/70 md:block">
        <Bauble className="h-32 w-16" />
      </div>
    </div>
  );
}

function PineBough(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M4 4c28 14 54 36 72 66" />
      <path d="M14 8c-6 9-8 18-7 27M24 15c-5 8-6 17-4 26M36 24c-4 8-4 16-1 24M50 36c-3 7-2 14 1 21M64 50c-2 6-1 12 3 18" />
      <path d="M14 8c9 1 17 5 23 12M24 15c9 0 17 4 23 11M36 24c8 0 16 4 22 10M50 36c7 0 14 4 19 10M64 50c6 0 12 4 17 9" />
      <path d="M80 72c4 8 6 16 7 25M84 78c7 2 13 6 18 12" opacity={0.7} />
      <circle
        cx="18"
        cy="14"
        r="1.6"
        fill="currentColor"
        stroke="none"
        className="text-gold"
      />
      <circle
        cx="42"
        cy="32"
        r="1.4"
        fill="currentColor"
        stroke="none"
        className="text-gold"
      />
      <circle
        cx="66"
        cy="54"
        r="1.2"
        fill="currentColor"
        stroke="none"
        className="text-gold"
      />
    </svg>
  );
}

function Bauble(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 120" fill="none" aria-hidden="true" {...props}>
      <path
        d="M24 0v33"
        stroke="currentColor"
        strokeWidth={1}
        strokeDasharray="2 3"
        opacity={0.7}
      />
      <rect
        x="20"
        y="32"
        width="8"
        height="7"
        rx="2"
        fill="currentColor"
        className="text-gold"
      />
      <circle cx="24" cy="67" r="17" fill="currentColor" />
      <path
        d="M13 60c3-4 8-7 14-7"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        opacity={0.45}
      />
      <path
        d="M24 50v34M7 67h34"
        stroke="currentColor"
        strokeWidth={0.8}
        opacity={0.25}
      />
    </svg>
  );
}
