// A right-eye retina as it appears on a fundus photograph: optic disc on
// the nasal side, the macula and fovea about two and a half disc widths
// towards the temple, and the four vessel arcades, with each artery
// (lighter, thinner) running beside its vein (darker, wider). Two fields
// of view are marked over it: the smaller area a standard fundus camera
// takes in, and the wider area of a widefield camera. Simplified, and
// not to scale.

const DISC = { x: 272, y: 214 };

// [artery, vein] pairs, each starting at the disc rim.
const ARCADES: [string, string][] = [
  // superior temporal
  [
    "M266 200 C252 160 214 136 168 140 C130 144 96 164 62 196",
    "M272 198 C262 152 218 124 166 128 C124 132 86 156 50 190",
  ],
  // inferior temporal
  [
    "M266 228 C252 268 214 292 168 288 C130 284 96 264 62 234",
    "M272 230 C262 276 218 304 166 300 C124 296 86 272 50 240",
  ],
  // superior nasal
  [
    "M280 200 C300 164 330 132 370 106",
    "M286 202 C310 166 342 138 384 116",
  ],
  // inferior nasal
  [
    "M280 228 C300 264 330 296 370 322",
    "M286 226 C310 262 342 290 384 312",
  ],
];

const TWIGS = [
  "M190 136 C182 110 170 88 150 66",
  "M128 150 C110 130 92 118 70 112",
  "M190 292 C182 318 170 340 150 362",
  "M128 278 C110 298 92 310 70 316",
  "M226 152 C214 170 206 182 200 192",
  "M226 276 C214 258 206 246 200 236",
  "M330 130 C318 104 312 82 314 52",
  "M330 298 C318 324 312 346 314 376",
  "M290 214 C330 210 370 206 414 202",
  "M150 146 C150 170 156 186 164 196",
  "M150 282 C150 258 156 242 164 232",
];

export function WidefieldArt() {
  return (
    <svg viewBox="0 0 440 440" fill="none" aria-hidden="true" className="h-full w-full">
      <defs>
        <radialGradient id="wf-fundus" cx="0.55" cy="0.5" r="0.55">
          <stop offset="0" stopColor="#f2a15c" />
          <stop offset="0.45" stopColor="#e07a3f" />
          <stop offset="0.8" stopColor="#bd4a27" />
          <stop offset="1" stopColor="#7d2616" />
        </radialGradient>
        <radialGradient id="wf-macula" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#7e2a17" stopOpacity="0.85" />
          <stop offset="0.5" stopColor="#a33f22" stopOpacity="0.45" />
          <stop offset="1" stopColor="#c45a2e" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="wf-disc" cx="0.45" cy="0.5" r="0.55">
          <stop offset="0" stopColor="#fff6dc" />
          <stop offset="0.55" stopColor="#f9dc9a" />
          <stop offset="1" stopColor="#efb56a" />
        </radialGradient>
        <clipPath id="wf-clip">
          <circle cx="220" cy="220" r="200" />
        </clipPath>
      </defs>

      <circle cx="220" cy="220" r="200" fill="url(#wf-fundus)" />

      <g clipPath="url(#wf-clip)" strokeLinecap="round" fill="none">
        <circle cx="186" cy="220" r="42" fill="url(#wf-macula)" stroke="none" />
        <circle cx="186" cy="220" r="3.2" fill="#5e1c10" stroke="none" />

        <g className="wf-vessels">
          {ARCADES.map(([, vein], i) => (
            <path key={"v" + i} d={vein} stroke="#8a2414" strokeWidth={i < 2 ? 4.2 : 3.4} />
          ))}
          {ARCADES.map(([artery], i) => (
            <path key={"a" + i} d={artery} stroke="#d8492c" strokeWidth={i < 2 ? 2.8 : 2.2} />
          ))}
          {ARCADES.map(([artery], i) => (
            <path key={"h" + i} d={artery} stroke="#f7b089" strokeOpacity="0.55" strokeWidth="0.8" />
          ))}
          {TWIGS.map((d, i) => (
            <path key={"t" + i} d={d} stroke={i % 2 ? "#8a2414" : "#cc4429"} strokeWidth="1.5" strokeOpacity="0.9" />
          ))}
        </g>
      </g>

      <ellipse cx={DISC.x} cy={DISC.y} rx="16" ry="18" fill="url(#wf-disc)" />
      <ellipse cx={DISC.x + 2} cy={DISC.y} rx="6.5" ry="7.5" fill="#fffaf0" />

      <g stroke="#fff" strokeWidth="1.2" strokeOpacity="0.9">
        <path d="M284 204 L340 160" />
        <path d="M178 230 L128 300" />
      </g>
      <circle cx="284" cy="204" r="2.5" fill="#fff" />
      <circle cx="178" cy="230" r="2.5" fill="#fff" />

      <circle className="wf-outer" cx="220" cy="220" r="196" stroke="#fff" strokeWidth="3" />
      <circle cx="228" cy="218" r="96" stroke="#fff" strokeOpacity="0.95" strokeWidth="2" strokeDasharray="6 6" />
    </svg>
  );
}
