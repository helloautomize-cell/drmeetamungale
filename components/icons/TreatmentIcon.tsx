// One drawn icon per treatment, in the site's line style: ink outlines at
// 1.75, a single brand-red accent and a soft red-wash fill. 48 x 48 grid.

const INK = "currentColor";
const RED = "#e03a33";
const WASH = "#fbedeb";

type Props = { slug: string; className?: string };

export function TreatmentIcon({ slug, className }: Props) {
  const common = {
    viewBox: "0 0 48 48",
    fill: "none",
    "aria-hidden": true as const,
    className,
    stroke: INK,
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (slug) {
    // Corneal topography: an eye with contour rings over the cornea.
    case "cornea-evaluation":
      return (
        <svg {...common}>
          <path d="M4 24c5-8 12-12 20-12s15 4 20 12c-5 8-12 12-20 12S9 32 4 24Z" fill={WASH} />
          <circle cx="24" cy="24" r="8" />
          <path d="M18.5 21.5c2-3.4 8.6-4.2 11.6-.4M17 25.5c2.6 4.8 11.4 5.2 14 0" stroke={RED} />
          <circle cx="24" cy="24" r="2.6" fill={RED} stroke="none" />
          <path d="M36 6v5M33.5 8.5h5" stroke={RED} />
        </svg>
      );
    // Corneal treatment: the corneal dome in profile, with a healing drop.
    case "corneal-treatments":
      return (
        <svg {...common}>
          <path d="M30 6C16 9 10 16 10 24s6 15 20 18" />
          <path d="M30 6c-8 4-12 10-12 18s4 14 12 18" fill={WASH} />
          <path d="M37 14c0 0-5 6-5 9a5 5 0 0 0 10 0c0-3-5-9-5-9Z" fill={RED} stroke={RED} />
          <path d="M37 33v7M33.5 36.5h7" stroke={RED} />
        </svg>
      );
    // Glaucoma check: an eye-pressure dial.
    case "glaucoma-evaluation":
      return (
        <svg {...common}>
          <path d="M6 32a18 18 0 0 1 36 0" fill={WASH} />
          <path d="M6 32a18 18 0 0 1 36 0" />
          <path d="M10.5 22.5l2.6 1.5M17.5 15.8l1.3 2.6M24 13.5v3M30.5 15.8l-1.3 2.6M37.5 22.5l-2.6 1.5" />
          <path d="M24 32l8-9" stroke={RED} strokeWidth="2.2" />
          <circle cx="24" cy="32" r="3" fill={RED} stroke="none" />
          <path d="M8 38h32" />
        </svg>
      );
    // Glaucoma treatment: a drop bottle with one drop falling.
    case "glaucoma-treatments":
      return (
        <svg {...common}>
          <path d="M18 18h12v20a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V18Z" fill={WASH} />
          <path d="M20 18v-5h8v5M22 13l2-7 2 7" />
          <path d="M18 26h12" />
          <path d="M38 30c0 0-3.5 4-3.5 6a3.5 3.5 0 0 0 7 0c0-2-3.5-6-3.5-6Z" fill={RED} stroke={RED} />
        </svg>
      );
    // Cataract surgery: a lens, cloudy on one half and clear on the other.
    case "cataract-surgery":
      return (
        <svg {...common}>
          <ellipse cx="24" cy="24" rx="16" ry="16" fill="#fff" />
          <path d="M24 8a16 16 0 0 0 0 32Z" fill={WASH} stroke="none" />
          <path d="M14 18l6-4M12 24l10-7M13 30l11-8M17 35l7-5" stroke={INK} strokeOpacity="0.35" strokeWidth="1.2" />
          <circle cx="24" cy="24" r="16" />
          <path d="M24 8v32" strokeDasharray="2 3" />
          <path d="M31 17.5l1.4 2.8 2.8 1.4-2.8 1.4-1.4 2.8-1.4-2.8-2.8-1.4 2.8-1.4Z" fill={RED} stroke={RED} strokeWidth="1" />
        </svg>
      );
    // Optical and contact lenses: a pair of glasses and a contact lens.
    case "optical-contact-lenses":
      return (
        <svg {...common}>
          <circle cx="14" cy="27" r="8" fill={WASH} />
          <circle cx="34" cy="27" r="8" fill={WASH} />
          <path d="M22 26c1.3-1.2 2.7-1.2 4 0M6 26 3 21M42 26l3-5" />
          <path d="M30 9c2.5-2 9.5-2 12 0" stroke={RED} />
          <path d="M30 9c2 3.5 10 3.5 12 0" stroke={RED} strokeOpacity="0.45" />
          <path d="M10.5 24.5l3-3M30.5 24.5l3-3" stroke={INK} strokeOpacity="0.4" />
        </svg>
      );
    // Laser vision correction: laser lines meeting on the cornea.
    case "lasik-laser-vision-correction":
      return (
        <svg {...common}>
          <path d="M4 32c5-7 12-10 20-10s15 3 20 10c-5 7-12 10-20 10S9 39 4 32Z" fill={WASH} />
          <circle cx="24" cy="32" r="6" />
          <circle cx="24" cy="32" r="2.2" fill={INK} stroke="none" />
          <path d="M24 4v18M15 7l7 15M33 7l-7 15" stroke={RED} strokeDasharray="3 2.5" />
          <circle cx="24" cy="25" r="1.6" fill={RED} stroke="none" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M4 24c5-8 12-12 20-12s15 4 20 12c-5 8-12 12-20 12S9 32 4 24Z" fill={WASH} />
          <circle cx="24" cy="24" r="7" />
        </svg>
      );
  }
}
