// Side view (cross-section) of a right eye, simplified but in true order
// and proportion: cornea, anterior chamber, iris and ciliary body, the
// lens held by its zonules, vitreous, retina with the fovea at the back,
// and the optic nerve leaving on the nasal side. `active` lights up one
// part; the rest stays as quiet line work. Labels are HTML laid over the
// drawing at fixed points, with their leader lines drawn in the SVG.

export type EyePart = "cornea" | "lens" | "focus" | "retina" | "nerve";

const W = 540;
const H = 400;

const LINE = "rgba(255,255,255,0.34)";
const FAINT = "rgba(255,255,255,0.14)";
const HOT = "#ff8f8f";
const HOT_FILL = "rgba(224,58,51,0.24)";

// Each label: where its text sits, and the point on the eye it names.
const LABELS: Record<EyePart, { text: string; at: [number, number]; to: [number, number] }> = {
  cornea: { text: "Cornea", at: [70, 64], to: [128, 160] },
  lens: { text: "Lens", at: [218, 34], to: [212, 150] },
  focus: { text: "Light rays", at: [300, 172], to: [300, 196] },
  retina: { text: "Retina", at: [476, 58], to: [390, 98] },
  nerve: { text: "Optic nerve", at: [470, 342], to: [478, 258] },
};

const pct = (v: number, of: number) => (v / of) * 100 + "%";

export function EyeDiagram({ active, className }: { active: EyePart; className?: string }) {
  const on = (p: EyePart) => active === p;
  const cls = (p: EyePart) => "eye-part" + (on(p) ? " eye-part-on" : "");

  return (
    <div className={"relative mx-auto aspect-[540/400] w-full " + (className ?? "")}>
      <svg viewBox={`0 0 ${W} ${H}`} fill="none" aria-hidden="true" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id="eye-vitreous" cx="0.5" cy="0.5" r="0.55">
            <stop offset="0" stopColor="#1b2840" />
            <stop offset="1" stopColor="#111a2b" />
          </radialGradient>
        </defs>

        {/* Vitreous body */}
        <circle cx="290" cy="200" r="138" fill="url(#eye-vitreous)" />

        {/* Sclera, outer and inner edge */}
        <path d="M168.6 111.8 A150 150 0 1 1 168.6 288.2" stroke={LINE} strokeWidth="1.6" />
        <path d="M180.5 108.1 A143 143 0 1 1 180.5 291.9" stroke={FAINT} strokeWidth="1.2" />

        {/* Retina, from the ora serrata round the back */}
        <path
          d="M201.3 94.3 A138 138 0 1 1 201.3 305.7"
          stroke={on("retina") ? HOT : "rgba(255,170,150,0.42)"}
          strokeWidth={on("retina") ? 4.5 : 2.4}
          strokeLinecap="round"
          className={cls("retina")}
        />
        {/* Fovea: the small dip at the centre of the macula */}
        <path
          d="M427 186 C433 194 433 206 427 214"
          stroke={on("retina") || on("focus") ? HOT : "rgba(255,170,150,0.6)"}
          strokeWidth="3"
          strokeLinecap="round"
          className="eye-part"
        />

        {/* Optic nerve with its sheath and central vessels */}
        <path
          d="M418 222 C450 226 486 232 532 236 L532 270 C486 268 450 260 414 250 Z"
          stroke={on("nerve") ? HOT : LINE}
          fill={on("nerve") ? HOT_FILL : "rgba(255,255,255,0.03)"}
          strokeWidth="1.6"
          strokeLinejoin="round"
          className={cls("nerve")}
        />
        <g stroke={on("nerve") ? HOT : FAINT} strokeWidth="1" className="eye-part">
          <path d="M424 232 C460 237 496 242 532 245" />
          <path d="M422 241 C458 246 496 252 532 256" />
        </g>
        <path d="M416 222 L414 250" stroke={on("nerve") ? HOT : "rgba(255,220,170,0.6)"} strokeWidth="3" strokeLinecap="round" className="eye-part" />

        {/* Light: parallel rays bent by the cornea and lens onto the fovea */}
        <g className={"eye-rays" + (on("focus") ? " eye-rays-on" : "")} strokeLinecap="round">
          {[
            "M10 160 L130 160 L196 166 L222 170 L429 200",
            "M10 200 L429 200",
            "M10 240 L130 240 L196 234 L222 230 L429 200",
          ].map((d) => (
            <path key={d} d={d} stroke={on("focus") ? HOT : FAINT} strokeWidth={on("focus") ? 2 : 1.1} />
          ))}
        </g>

        {/* Ciliary body */}
        <path d="M178 112 C190 112 196 120 194 130 C186 128 180 122 178 112 Z" fill="rgba(255,255,255,0.16)" />
        <path d="M178 288 C190 288 196 280 194 270 C186 272 180 278 178 288 Z" fill="rgba(255,255,255,0.16)" />

        {/* Zonules holding the lens */}
        <path d="M192 126 L208 152 M196 122 L214 151 M192 274 L208 248 M196 278 L214 249" stroke={FAINT} strokeWidth="0.9" />

        {/* Iris, with the pupil as the gap */}
        <path d="M172 114 C176 134 180 154 184 172 L190 171 C186 152 182 132 178 114 Z" fill="rgba(255,255,255,0.45)" />
        <path d="M172 286 C176 266 180 246 184 228 L190 229 C186 248 182 268 178 286 Z" fill="rgba(255,255,255,0.45)" />

        {/* Lens: flatter at the front, more curved at the back */}
        <path
          d="M210 150 C194 166 194 234 210 250 C238 234 238 166 210 150 Z"
          stroke={on("lens") ? HOT : LINE}
          fill={on("lens") ? "rgba(255,226,190,0.28)" : "rgba(255,255,255,0.05)"}
          strokeWidth="1.8"
          className={cls("lens")}
        />

        {/* Anterior chamber behind the cornea */}
        <path
          d="M168.6 111.8 Q76 200 168.6 288.2 Q150 200 168.6 111.8 Z"
          fill={on("cornea") ? HOT_FILL : "rgba(120,170,220,0.06)"}
          className={cls("cornea")}
        />
        {/* Cornea */}
        <path
          d="M168.6 111.8 Q76 200 168.6 288.2"
          stroke={on("cornea") ? HOT : LINE}
          strokeWidth={on("cornea") ? 4.5 : 2.4}
          strokeLinecap="round"
          className={cls("cornea")}
        />

        {/* Leader lines */}
        {(Object.keys(LABELS) as EyePart[]).map((p) => {
          const l = LABELS[p];
          return (
            <g
              key={p}
              className="eye-part"
              stroke={on(p) ? HOT : "rgba(255,255,255,0.22)"}
              fill={on(p) ? HOT : "rgba(255,255,255,0.4)"}
            >
              <line x1={l.at[0]} y1={l.at[1]} x2={l.to[0]} y2={l.to[1]} strokeWidth="1" />
              <circle cx={l.to[0]} cy={l.to[1]} r="2.6" stroke="none" />
            </g>
          );
        })}
      </svg>

      {(Object.keys(LABELS) as EyePart[]).map((p) => {
        const l = LABELS[p];
        return (
          <span
            key={p}
            className={
              "absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 transition-colors duration-500 sm:px-3 sm:text-[13px] " +
              (on(p) ? "bg-brand-red text-white ring-brand-red" : "bg-[#0d1420] text-white/60 ring-white/15")
            }
            style={{ left: pct(l.at[0], W), top: pct(l.at[1], H) }}
          >
            {l.text}
          </span>
        );
      })}
    </div>
  );
}
