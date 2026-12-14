// Drawn icons for the "things to carry" list, in the same line style as
// the treatment icons: ink outlines, one red accent, a soft wash fill.

const RED = "#e03a33";
const WASH = "#fbedeb";

export type CarryKind = "glasses" | "medicines" | "reports" | "companion";

export function CarryIcon({ kind, className }: { kind: CarryKind; className?: string }) {
  const common = {
    viewBox: "0 0 48 48",
    fill: "none",
    "aria-hidden": true as const,
    className,
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (kind) {
    // Spectacles with a contact lens resting beside them.
    case "glasses":
      return (
        <svg {...common}>
          <rect x="5" y="20" width="15" height="11" rx="5.5" fill={WASH} />
          <rect x="24" y="20" width="15" height="11" rx="5.5" fill={WASH} />
          <path d="M20 24c1.3-1.4 2.7-1.4 4 0M5 23l-2-5M39 23l2-5" />
          <path d="M8 24.5c1-1.6 2.6-2.3 4.2-2.2M27 24.5c1-1.6 2.6-2.3 4.2-2.2" stroke="#fff" />
          <path d="M36 9.5c3.6 0 6.5 1.6 6.5 3.5S39.6 16.5 36 16.5 29.5 14.9 29.5 13" stroke={RED} />
          <path d="M29.5 13c0-1.9 2.9-3.5 6.5-3.5" stroke={RED} strokeDasharray="2 2.2" />
        </svg>
      );
    // A list card with an eye-drop bottle in front.
    case "medicines":
      return (
        <svg {...common}>
          <rect x="7" y="6" width="22" height="30" rx="3.5" fill={WASH} />
          <path d="M12 14h12M12 20h12M12 26h7" />
          <path d="M12 14h0.01M12 20h0.01" strokeWidth="3" />
          <path d="M33 22h7v4l1.6 2.4c.3.5.4 1 .4 1.6V40a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3V30c0-.6.1-1.1.4-1.6L33 26v-4Z" fill="#fff" />
          <path d="M34.5 17h4v5h-4z" fill={RED} stroke={RED} />
          <path d="M33 33h9" stroke={RED} />
        </svg>
      );
    // A report folder with a small eye scan on the top sheet.
    case "reports":
      return (
        <svg {...common}>
          <path d="M6 12a3 3 0 0 1 3-3h9l3 4h18a3 3 0 0 1 3 3v21a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V12Z" fill={WASH} />
          <rect x="12" y="17" width="24" height="17" rx="2.5" fill="#fff" />
          <path d="M15.5 25.5c2.4-3.6 5.2-5.4 8.5-5.4s6.1 1.8 8.5 5.4c-2.4 3.6-5.2 5.4-8.5 5.4s-6.1-1.8-8.5-5.4Z" />
          <circle cx="24" cy="25.5" r="2.6" fill={RED} stroke={RED} />
          <path d="M37 6.5l2.5 2.5L44 4.5" stroke={RED} />
        </svg>
      );
    // Two people side by side, one with a hand on the other's shoulder.
    case "companion":
      return (
        <svg {...common}>
          <circle cx="17" cy="15" r="5.5" fill={WASH} />
          <path d="M6 40v-5.5A9.5 9.5 0 0 1 15.5 25h3A9.5 9.5 0 0 1 28 34.5V40" fill={WASH} />
          <circle cx="32" cy="17" r="5" />
          <path d="M23.5 29.5A8.5 8.5 0 0 1 30 26h4a8.5 8.5 0 0 1 8.5 8.5V40" />
          <path d="M26 28.5c-2.4.4-4.6 1.6-6 3.3" stroke={RED} />
          <path d="M13.5 15.5h7" stroke={RED} strokeWidth="2.2" />
          <circle cx="14.5" cy="15.5" r="2" stroke={RED} />
          <circle cx="19.5" cy="15.5" r="2" stroke={RED} />
        </svg>
      );
  }
}
