// "What it can look like": one drawn street scene, shown the way it might
// look with each problem. Pure CSS effects on an inline SVG, so it costs
// no image weight. Hover (or focus) the frame to see the same scene clear.
// Labelled as a simulation; everyone's vision is different.

export type SimKind = "blur" | "glaucoma" | "cornea" | "cataract" | "glasses";

function Scene({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 400 300" className="block h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={id + "-sky"} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6d7b0" />
          <stop offset="1" stopColor="#fbeedd" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${id}-sky)`} />
      <circle cx="318" cy="58" r="24" fill="#fff4d6" />
      <circle cx="318" cy="58" r="16" fill="#ffd27a" />

      {/* skyline */}
      <path d="M0 170V120h34v-18h26v30h22V96h30v40h24v-26h28v60Z" fill="#e3b98f" />
      <path d="M190 170v-74h40v20h22V88h36v38h28v-18h34v26h50v36Z" fill="#dcae84" />
      <g fill="#fbeedd" opacity="0.7">
        <rect x="88" y="104" width="6" height="8" /><rect x="100" y="104" width="6" height="8" />
        <rect x="88" y="120" width="6" height="8" /><rect x="100" y="120" width="6" height="8" />
        <rect x="262" y="98" width="6" height="8" /><rect x="274" y="98" width="6" height="8" />
        <rect x="262" y="114" width="6" height="8" /><rect x="274" y="114" width="6" height="8" />
      </g>

      {/* tree */}
      <rect x="44" y="150" width="8" height="44" fill="#7a5236" />
      <circle cx="48" cy="140" r="26" fill="#6f9b5a" />
      <circle cx="30" cy="152" r="16" fill="#7fab66" />
      <circle cx="66" cy="150" r="17" fill="#628f50" />

      {/* road */}
      <path d="M0 196h400v104H0Z" fill="#8b8d93" />
      <path d="M0 196h400v8H0Z" fill="#b9b3a8" />
      <g fill="#f4f1ea">
        <rect x="20" y="246" width="44" height="6" rx="3" />
        <rect x="110" y="246" width="44" height="6" rx="3" />
        <rect x="200" y="246" width="44" height="6" rx="3" />
        <rect x="290" y="246" width="44" height="6" rx="3" />
      </g>

      {/* street lamp */}
      <rect x="352" y="112" width="5" height="88" fill="#4b4f57" />
      <path d="M354 114h22" stroke="#4b4f57" strokeWidth="5" />
      <circle cx="376" cy="120" r="6" fill="#ffe7a8" />

      {/* road sign */}
      <rect x="150" y="118" width="4" height="78" fill="#4b4f57" />
      <rect x="196" y="118" width="4" height="78" fill="#4b4f57" />
      <rect x="132" y="96" width="86" height="40" rx="5" fill="#1f7a4f" stroke="#fff" strokeWidth="2" />
      <text x="175" y="113" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff" fontFamily="system-ui, sans-serif">KOTHI ROAD</text>
      <text x="175" y="128" textAnchor="middle" fontSize="9" fill="#fff" fontFamily="system-ui, sans-serif">Vadodara 1 km →</text>

      {/* auto-rickshaw */}
      <g>
        <path d="M232 238v-30c0-12 10-22 22-22h34c10 0 18 8 18 18v34Z" fill="#2c7a3d" />
        <path d="M240 206c0-8 6-14 14-14h18v20h-32Z" fill="#bfe3f0" />
        <path d="M276 192h12c6 0 10 4 10 10v10h-22Z" fill="#bfe3f0" />
        <rect x="228" y="226" width="84" height="14" rx="4" fill="#f2c230" />
        <circle cx="246" cy="244" r="10" fill="#22252b" />
        <circle cx="246" cy="244" r="4" fill="#9a9da3" />
        <circle cx="298" cy="244" r="10" fill="#22252b" />
        <circle cx="298" cy="244" r="4" fill="#9a9da3" />
        <circle cx="312" cy="228" r="4" fill="#fff3c4" />
      </g>
    </svg>
  );
}

export function VisionSim({ kind, id }: { kind: SimKind; id: string }) {
  return (
    <div tabIndex={0} className={"vsim vsim-" + kind + " group relative h-full w-full overflow-hidden outline-none"}>
      <div className="vsim-base absolute inset-0">
        <Scene id={id + "-a"} />
      </div>
      {kind === "cornea" && (
        <div className="vsim-ghost absolute inset-0">
          <Scene id={id + "-b"} />
        </div>
      )}
      {kind === "glasses" && (
        <div className="vsim-lens absolute inset-0">
          <Scene id={id + "-c"} />
        </div>
      )}
      <div className="vsim-veil pointer-events-none absolute inset-0" />
      {kind === "glasses" && (
        <svg viewBox="0 0 400 300" preserveAspectRatio="none" className="vsim-frame pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
          <ellipse cx="124" cy="150" rx="62" ry="52" fill="none" stroke="#1c1f25" strokeWidth="7" />
          <ellipse cx="276" cy="150" rx="62" ry="52" fill="none" stroke="#1c1f25" strokeWidth="7" />
          <path d="M186 142c6-10 22-10 28 0" stroke="#1c1f25" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M62 140L6 128M338 140l56-12" stroke="#1c1f25" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M90 118c8-10 22-16 36-16M242 118c8-10 22-16 36-16" stroke="#fff" strokeOpacity=".55" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
      )}
      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
        Simulated view
      </span>
      <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-white/90 px-3 py-1.5 text-[12px] font-semibold text-ink shadow-brand-sm transition-opacity duration-300 group-hover:opacity-0 group-focus:opacity-0">
        <span className="lg:hidden">Tap to see it clear</span>
        <span className="hidden lg:inline">Hover to see it clear</span>
      </span>
    </div>
  );
}
