import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function HomeIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V21h14V9.5" />
      <path d="M9 21v-6h6v6" />
    </svg>
  );
}

export function MatchesIcon(props: IconProps) {
  // cricket bat + ball
  return (
    <svg {...base} {...props}>
      <path d="M14.5 3.5a2.1 2.1 0 0 1 3 3L9 15l-3 .5.5-3 8-9z" />
      <path d="m7.5 14.5-4.5 4.5" />
      <circle cx="18" cy="18" r="2.5" />
    </svg>
  );
}

export function SquadIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 20a5.5 5.5 0 0 1 11 0" />
      <path d="M16 5.5a3 3 0 0 1 0 5.8" />
      <path d="M17 14.2A5.5 5.5 0 0 1 20.5 20" />
    </svg>
  );
}

export function MoreIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="5" cy="12" r="1.6" />
      <circle cx="12" cy="12" r="1.6" />
      <circle cx="19" cy="12" r="1.6" />
    </svg>
  );
}

export function BallIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M7.5 4.2A9 9 0 0 0 7.5 19.8" />
      <path d="M16.5 4.2a9 9 0 0 1 0 15.6" />
    </svg>
  );
}
