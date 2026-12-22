// Reusable, text-free scientific SVG thumbnails for chapter cards,
// paper cards, and featured simulation cards.
// STRICT RULE: Zero text, letters, or numbers inside any thumbnail.

const PALETTE = {
  first: {
    bg: "#0F2A56",
    bgDeep: "#091B3A",
    grid: "rgba(148, 197, 255, 0.16)",
    stroke: "#E2E8F0",
    accent: "#60A5FA",
    accent2: "#38BDF8",
    muted: "rgba(226, 232, 240, 0.35)",
  },
  second: {
    bg: "#0B4F54",
    bgDeep: "#063337",
    grid: "rgba(167, 243, 208, 0.16)",
    stroke: "#E2E8F0",
    accent: "#10B981",
    accent2: "#34D399",
    muted: "rgba(226, 232, 240, 0.35)",
  },
};

function renderArt(slug, p) {
  switch (slug) {
    // -------- Paper overview banners --------
    case "paper-first":
      return (
        <>
          <path d="M 30 142 Q 115 24 210 142" stroke={p.accent} strokeWidth="2.6" strokeDasharray="6 5" fill="none" />
          <circle cx="118" cy="83" r="6" fill={p.accent2} />
          <g transform="translate(238 86) rotate(-24)">
            <ellipse cx="0" cy="0" rx="58" ry="22" stroke={p.stroke} strokeWidth="2" fill="none" opacity="0.82" />
            <circle cx="48" cy="-12" r="5" fill={p.accent2} />
            <circle cx="-18" cy="0" r="8" fill={p.accent} />
          </g>
          <path d="M 24 122 C 62 96, 98 148, 136 122 C 174 96, 210 148, 248 122" stroke={p.stroke} strokeWidth="1.8" opacity="0.45" fill="none" />
        </>
      );

    case "paper-second":
      return (
        <>
          <polygon points="104,44 64,132 144,132" fill="none" stroke={p.stroke} strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="22" y1="98" x2="80" y2="92" stroke={p.stroke} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="126" y1="88" x2="188" y2="66" stroke={p.accent2} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="129" y1="96" x2="188" y2="92" stroke={p.accent} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="132" y1="104" x2="188" y2="118" stroke="#6EE7B7" strokeWidth="2.2" strokeLinecap="round" />
          <ellipse cx="252" cy="90" rx="22" ry="38" stroke={p.accent} strokeWidth="1.8" fill="none" opacity="0.65" />
          <ellipse cx="252" cy="90" rx="40" ry="48" stroke={p.stroke} strokeWidth="1.5" fill="none" opacity="0.4" />
          <circle cx="252" cy="64" r="5" fill={p.accent2} />
          <circle cx="252" cy="116" r="5" fill={p.stroke} />
        </>
      );

    // -------- 1st Paper Chapters --------
    case "measurement":
      return (
        <>
          <rect x="44" y="64" width="232" height="32" rx="4" fill="none" stroke={p.stroke} strokeWidth="2.2" />
          {Array.from({ length: 19 }).map((_, i) => {
            const x = 58 + i * 11;
            const h = i % 5 === 0 ? 18 : i % 2 === 0 ? 12 : 8;
            return (
              <line key={i} x1={x} y1="64" x2={x} y2={64 + h} stroke={i % 5 === 0 ? p.accent2 : p.stroke} strokeWidth="1.8" />
            );
          })}
          {/* Sliding vernier jaws */}
          <path d="M 102 96 L 102 142 L 118 142 L 118 96" fill="rgba(96,165,250,0.22)" stroke={p.accent} strokeWidth="2" />
          <path d="M 146 96 L 146 142 L 130 142 L 130 96" fill="rgba(96,165,250,0.22)" stroke={p.accent} strokeWidth="2" />
          <rect x="118" y="106" width="12" height="24" rx="2" fill={p.accent2} opacity="0.85" />
          <path d="M 118 36 L 204 36" stroke={p.accent} strokeWidth="1.8" strokeDasharray="4 4" />
        </>
      );

    case "vectors":
      return (
        <>
          <defs>
            <marker id={`va-${p.bg}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill={p.stroke} />
            </marker>
            <marker id={`vr-${p.bg}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill={p.accent2} />
            </marker>
          </defs>
          {/* Parallelogram fill */}
          <polygon points="62,134 196,134 252,50 118,50" fill="rgba(56,189,248,0.12)" stroke={p.muted} strokeWidth="1.6" strokeDasharray="5 5" />
          <line x1="62" y1="134" x2="196" y2="134" stroke={p.stroke} strokeWidth="2.6" markerEnd={`url(#va-${p.bg})`} />
          <line x1="62" y1="134" x2="118" y2="50" stroke={p.stroke} strokeWidth="2.6" markerEnd={`url(#va-${p.bg})`} />
          <line x1="62" y1="134" x2="250" y2="52" stroke={p.accent2} strokeWidth="3.2" markerEnd={`url(#vr-${p.bg})`} />
          <circle cx="62" cy="134" r="4.5" fill={p.stroke} />
          <path d="M 98 134 A 36 36 0 0 0 82 104" fill="none" stroke={p.accent} strokeWidth="1.8" />
        </>
      );

    case "dynamics":
    case "projectile-motion":
      return (
        <>
          <line x1="34" y1="142" x2="286" y2="142" stroke={p.muted} strokeWidth="2" />
          <path d="M 48 142 Q 160 -8 272 142" fill="none" stroke={p.accent} strokeWidth="2.8" strokeDasharray="7 5" />
          <circle cx="116" cy="80" r="6" fill={p.stroke} opacity="0.55" />
          <circle cx="160" cy="67" r="8" fill={p.accent2} />
          <line x1="160" y1="67" x2="204" y2="67" stroke={p.stroke} strokeWidth="2.2" />
          <polyline points="196,61 206,67 196,73" fill="none" stroke={p.stroke} strokeWidth="2.2" />
          <line x1="160" y1="67" x2="160" y2="142" stroke={p.muted} strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="48" cy="142" r="4" fill={p.stroke} />
          <circle cx="272" cy="142" r="4" fill={p.accent} />
        </>
      );

    case "newtonian-mechanics":
      return (
        <>
          {/* Pulley wheel */}
          <line x1="160" y1="18" x2="160" y2="48" stroke={p.stroke} strokeWidth="2.4" />
          <circle cx="160" cy="48" r="22" fill="none" stroke={p.stroke} strokeWidth="2.6" />
          <circle cx="160" cy="48" r="4.5" fill={p.accent2} />
          {/* Rope */}
          <line x1="138" y1="48" x2="138" y2="112" stroke={p.stroke} strokeWidth="2.2" />
          <line x1="182" y1="48" x2="182" y2="86" stroke={p.stroke} strokeWidth="2.2" />
          {/* Masses */}
          <rect x="120" y="112" width="36" height="32" rx="4" fill="rgba(96,165,250,0.28)" stroke={p.accent2} strokeWidth="2.2" />
          <rect x="167" y="86" width="30" height="24" rx="4" fill="rgba(226,232,240,0.18)" stroke={p.stroke} strokeWidth="2.2" />
          {/* Force arrow */}
          <line x1="104" y1="108" x2="104" y2="142" stroke={p.accent2} strokeWidth="2.2" />
          <polyline points="99,134 104,143 109,134" fill="none" stroke={p.accent2} strokeWidth="2.2" />
        </>
      );

    case "work-energy-power":
      return (
        <>
          {/* Ramp */}
          <polygon points="48,142 268,142 48,46" fill="rgba(96,165,250,0.14)" stroke={p.stroke} strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="102" cy="59" r="12" fill={p.accent2} />
          <circle cx="184" cy="95" r="12" fill={p.accent} opacity="0.55" />
          {/* Energy bars (right side) */}
          <rect x="234" y="66" width="14" height="58" rx="3" fill={p.accent} opacity="0.4" />
          <rect x="234" y="92" width="14" height="32" rx="3" fill={p.accent2} />
          <rect x="256" y="66" width="14" height="58" rx="3" fill={p.stroke} opacity="0.2" />
          <rect x="256" y="76" width="14" height="48" rx="3" fill={p.stroke} opacity="0.82" />
        </>
      );

    case "gravitation":
    case "orbits":
      return (
        <>
          <g transform="translate(160 90) rotate(-18)">
            <ellipse cx="0" cy="0" rx="108" ry="44" fill="none" stroke={p.muted} strokeWidth="2" />
            <ellipse cx="0" cy="0" rx="76" ry="30" fill="none" stroke={p.accent} strokeWidth="1.5" strokeDasharray="5 5" opacity="0.6" />
            {/* Swept area wedge */}
            <path d="M -38 0 L 82 -28 A 108 44 0 0 1 102 -12 Z" fill="rgba(56,189,248,0.22)" />
            {/* Central star */}
            <circle cx="-38" cy="0" r="14" fill={p.accent} />
            <circle cx="-38" cy="0" r="21" fill="none" stroke={p.accent2} strokeWidth="1.4" opacity="0.45" />
            {/* Orbiting planet */}
            <circle cx="88" cy="-25" r="7.5" fill={p.stroke} />
          </g>
        </>
      );

    case "properties-of-matter":
      return (
        <>
          {/* Support beam */}
          <line x1="106" y1="26" x2="214" y2="26" stroke={p.stroke} strokeWidth="3.5" strokeLinecap="round" />
          {/* Spring coil */}
          <path
            d="M 160 26 L 160 38 L 136 48 L 184 62 L 136 76 L 184 90 L 136 104 L 184 114 L 160 122 L 160 130"
            fill="none"
            stroke={p.accent2}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <rect x="136" y="130" width="48" height="24" rx="4" fill="rgba(96,165,250,0.28)" stroke={p.stroke} strokeWidth="2" />
          {/* Subtle crystal lattice dots */}
          {[0, 1, 2].map((r) =>
            [0, 1].map((c) => (
              <g key={`${r}-${c}`}>
                <circle cx={62 + c * 22} cy={62 + r * 26} r="3.5" fill={p.muted} />
                <circle cx={236 + c * 22} cy={62 + r * 26} r="3.5" fill={p.muted} />
              </g>
            ))
          )}
        </>
      );

    case "periodic-motion":
      return (
        <>
          {/* Pendulum */}
          <line x1="104" y1="28" x2="104" y2="120" stroke={p.muted} strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="66" y1="28" x2="142" y2="28" stroke={p.stroke} strokeWidth="3" strokeLinecap="round" />
          <line x1="104" y1="28" x2="138" y2="112" stroke={p.stroke} strokeWidth="2.2" />
          <circle cx="138" cy="112" r="12" fill={p.accent2} />
          <path d="M 70 112 A 84 84 0 0 0 138 112" fill="none" stroke={p.accent} strokeWidth="1.6" strokeDasharray="4 4" />
          {/* Harmonic sine wave */}
          <path d="M 164 90 Q 184 36 204 90 T 244 90 T 284 90" fill="none" stroke={p.accent2} strokeWidth="2.8" strokeLinecap="round" />
          <line x1="162" y1="90" x2="290" y2="90" stroke={p.muted} strokeWidth="1.4" />
        </>
      );

    case "waves":
      return (
        <>
          {[18, 36, 54, 72, 90].map((r, i) => (
            <circle
              key={r}
              cx="118"
              cy="90"
              r={r}
              fill="none"
              stroke={i % 2 === 0 ? p.accent2 : p.stroke}
              strokeWidth={i === 0 ? 2.6 : 1.8}
              opacity={1 - i * 0.16}
            />
          ))}
          {[18, 36, 54, 72].map((r, i) => (
            <circle
              key={`b-${r}`}
              cx="202"
              cy="90"
              r={r}
              fill="none"
              stroke={i % 2 === 0 ? p.accent : p.stroke}
              strokeWidth="1.8"
              opacity={0.9 - i * 0.17}
            />
          ))}
          <circle cx="118" cy="90" r="5" fill={p.accent2} />
          <circle cx="202" cy="90" r="5" fill={p.accent2} />
        </>
      );

    case "ideal-gas":
      return (
        <>
          {/* Chamber */}
          <rect x="78" y="34" width="164" height="114" rx="6" fill="none" stroke={p.stroke} strokeWidth="2.4" />
          {/* Piston bar */}
          <rect x="81" y="64" width="158" height="10" fill={p.accent} opacity="0.7" />
          <line x1="160" y1="20" x2="160" y2="64" stroke={p.stroke} strokeWidth="4" strokeLinecap="round" />
          {/* Gas particles */}
          {[
            [104, 96], [134, 128], [166, 98], [198, 126], [220, 96],
            [118, 114], [152, 118], [184, 108], [212, 134], [142, 88],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r={i % 3 === 0 ? 5.5 : 4.2} fill={i % 2 === 0 ? p.accent2 : p.stroke} />
          ))}
        </>
      );

    // -------- 2nd Paper Chapters --------
    case "thermodynamics":
      return (
        <>
          <polyline points="56,30 56,144 268,144" fill="none" stroke={p.stroke} strokeWidth="2.2" />
          {/* Shaded Carnot-like cycle */}
          <path
            d="M 88 52 Q 140 82 222 86 Q 190 124 148 130 Q 104 94 88 52 Z"
            fill="rgba(16,185,129,0.22)"
            stroke={p.accent2}
            strokeWidth="2.6"
          />
          <circle cx="88" cy="52" r="4.5" fill={p.stroke} />
          <circle cx="222" cy="86" r="4.5" fill={p.accent2} />
          <circle cx="148" cy="130" r="4.5" fill={p.stroke} />
          <circle cx="118" cy="96" r="4.5" fill={p.accent2} opacity="0.6" />
        </>
      );

    case "electrostatics":
      return (
        <>
          {/* Dipole field loops */}
          <path d="M 106 90 C 106 28, 214 28, 214 90" fill="none" stroke={p.accent2} strokeWidth="2" />
          <path d="M 106 90 C 106 152, 214 152, 214 90" fill="none" stroke={p.accent2} strokeWidth="2" />
          <path d="M 106 90 C 106 54, 214 54, 214 90" fill="none" stroke={p.stroke} strokeWidth="1.6" opacity="0.7" />
          <path d="M 106 90 C 106 126, 214 126, 214 90" fill="none" stroke={p.stroke} strokeWidth="1.6" opacity="0.7" />
          <line x1="106" y1="90" x2="214" y2="90" stroke={p.accent} strokeWidth="1.8" />
          {/* Two opposite charges */}
          <circle cx="106" cy="90" r="14" fill="#10B981" />
          <line x1="99" y1="90" x2="113" y2="90" stroke="#063337" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="106" y1="83" x2="106" y2="97" stroke="#063337" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="214" cy="90" r="14" fill={p.stroke} />
          <line x1="207" y1="90" x2="221" y2="90" stroke="#063337" strokeWidth="2.8" strokeLinecap="round" />
        </>
      );

    case "current-electricity":
    case "ohms-law":
      return (
        <>
          <rect x="64" y="42" width="192" height="96" rx="10" fill="none" stroke={p.stroke} strokeWidth="2.4" />
          {/* Battery gap */}
          <rect x="138" y="128" width="44" height="20" fill={p.bgDeep} />
          <line x1="150" y1="122" x2="150" y2="154" stroke={p.accent2} strokeWidth="3.2" />
          <line x1="170" y1="130" x2="170" y2="146" stroke={p.stroke} strokeWidth="3.2" />
          {/* Resistor zigzag */}
          <rect x="116" y="30" width="88" height="24" fill={p.bgDeep} />
          <polyline
            points="116,42 126,30 138,54 150,30 162,54 174,30 186,54 196,42 204,42"
            fill="none"
            stroke={p.accent2}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle cx="64" cy="90" r="5" fill={p.accent} />
          <circle cx="256" cy="90" r="5" fill={p.accent} />
        </>
      );

    case "magnetism":
      return (
        <>
          {/* Bar magnet (two tone, no letters) */}
          <rect x="108" y="76" width="52" height="28" rx="3" fill={p.accent} />
          <rect x="160" y="76" width="52" height="28" rx="3" fill={p.stroke} />
          {/* Field loops */}
          <ellipse cx="160" cy="90" rx="88" ry="44" fill="none" stroke={p.accent2} strokeWidth="1.8" />
          <ellipse cx="160" cy="90" rx="116" ry="62" fill="none" stroke={p.muted} strokeWidth="1.6" />
          <path d="M 108 82 C 62 24, 258 24, 212 82" fill="none" stroke={p.stroke} strokeWidth="1.5" opacity="0.55" />
          <path d="M 108 98 C 62 156, 258 156, 212 98" fill="none" stroke={p.stroke} strokeWidth="1.5" opacity="0.55" />
        </>
      );

    case "induction":
      return (
        <>
          {/* Solenoid coil loops */}
          {[0, 1, 2, 3, 4].map((i) => (
            <ellipse
              key={i}
              cx={68 + i * 20}
              cy="90"
              rx="13"
              ry="38"
              fill="none"
              stroke={i % 2 === 0 ? p.accent2 : p.stroke}
              strokeWidth="2.4"
            />
          ))}
          {/* Connecting line into AC sine wave */}
          <line x1="162" y1="90" x2="184" y2="90" stroke={p.muted} strokeWidth="1.5" strokeDasharray="4 4" />
          <path
            d="M 184 90 Q 204 34 224 90 T 264 90 T 292 90"
            fill="none"
            stroke={p.accent2}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </>
      );

    case "geometrical-optics":
    case "lens":
      return (
        <>
          {/* Optical axis */}
          <line x1="28" y1="90" x2="292" y2="90" stroke={p.muted} strokeWidth="1.4" strokeDasharray="5 5" />
          {/* Convex lens */}
          <path d="M 160 28 Q 194 90 160 152 Q 126 90 160 28 Z" fill="rgba(16,185,129,0.22)" stroke={p.accent2} strokeWidth="2.4" />
          {/* Parallel rays converging at focal point */}
          <polyline points="38,52 160,52 268,122" fill="none" stroke={p.stroke} strokeWidth="2" />
          <polyline points="38,128 160,128 268,58" fill="none" stroke={p.stroke} strokeWidth="2" />
          <circle cx="219" cy="90" r="5" fill={p.accent2} />
        </>
      );

    case "physical-optics":
      return (
        <>
          {/* Barrier with two slits */}
          <rect x="116" y="22" width="10" height="44" fill={p.stroke} opacity="0.85" />
          <rect x="116" y="78" width="10" height="24" fill={p.stroke} opacity="0.85" />
          <rect x="116" y="114" width="10" height="44" fill={p.stroke} opacity="0.85" />
          {/* Wavefronts from each slit */}
          {[22, 42, 62, 82].map((r, i) => (
            <g key={r}>
              <path d={`M ${126 + r * 0.45} ${72 - r * 0.72} A ${r} ${r} 0 0 1 ${126 + r * 0.45} ${72 + r * 0.72}`} fill="none" stroke={p.accent2} strokeWidth="1.6" opacity={0.95 - i * 0.2} />
              <path d={`M ${126 + r * 0.45} ${108 - r * 0.72} A ${r} ${r} 0 0 1 ${126 + r * 0.45} ${108 + r * 0.72}`} fill="none" stroke={p.accent} strokeWidth="1.6" opacity={0.95 - i * 0.2} />
            </g>
          ))}
          {/* Interference fringe screen */}
          {[32, 54, 76, 98, 120, 142].map((y, i) => (
            <rect key={y} x="256" y={y} width="14" height={i === 2 || i === 3 ? 14 : 10} rx="2" fill={p.accent2} opacity={i === 2 || i === 3 ? 0.95 : i === 1 || i === 4 ? 0.6 : 0.3} />
          ))}
        </>
      );

    case "modern-physics":
      return (
        <>
          {/* Metal plate */}
          <rect x="206" y="34" width="18" height="112" rx="3" fill="rgba(226,232,240,0.22)" stroke={p.stroke} strokeWidth="2.2" />
          {/* Incoming photon wavepackets */}
          <path d="M 48 44 Q 60 32 72 44 T 96 44 T 120 44 T 144 44 L 200 72" fill="none" stroke={p.accent2} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 48 92 Q 60 80 72 92 T 96 92 T 120 92 T 144 92 L 200 108" fill="none" stroke={p.accent} strokeWidth="2.5" strokeLinecap="round" />
          {/* Ejected electrons */}
          <line x1="228" y1="68" x2="278" y2="48" stroke={p.stroke} strokeWidth="1.8" strokeDasharray="4 4" />
          <circle cx="278" cy="48" r="6" fill={p.stroke} />
          <line x1="228" y1="112" x2="276" y2="128" stroke={p.stroke} strokeWidth="1.8" strokeDasharray="4 4" />
          <circle cx="276" cy="128" r="6" fill={p.stroke} />
        </>
      );

    case "atomic-nuclear":
      return (
        <>
          <g transform="translate(160 90)">
            <ellipse cx="0" cy="0" rx="88" ry="30" stroke={p.accent2} strokeWidth="1.8" fill="none" />
            <ellipse cx="0" cy="0" rx="88" ry="30" stroke={p.stroke} strokeWidth="1.8" fill="none" transform="rotate(60)" opacity="0.82" />
            <ellipse cx="0" cy="0" rx="88" ry="30" stroke={p.accent} strokeWidth="1.8" fill="none" transform="rotate(-60)" opacity="0.82" />
            {/* Nucleus cluster */}
            <circle cx="-5" cy="-4" r="7" fill={p.accent2} />
            <circle cx="6" cy="-2" r="7" fill={p.stroke} />
            <circle cx="0" cy="6" r="7" fill={p.accent} />
            {/* Electrons */}
            <circle cx="88" cy="0" r="5" fill={p.stroke} />
            <circle cx="-44" cy="-76" r="5" fill={p.accent2} />
            <circle cx="-44" cy="76" r="5" fill={p.stroke} />
          </g>
        </>
      );

    case "electronics":
      return (
        <>
          {/* Diode symbol */}
          <line x1="34" y1="90" x2="82" y2="90" stroke={p.stroke} strokeWidth="2.4" />
          <polygon points="82,64 128,90 82,116" fill="rgba(16,185,129,0.28)" stroke={p.accent2} strokeWidth="2.4" strokeLinejoin="round" />
          <line x1="128" y1="64" x2="128" y2="116" stroke={p.stroke} strokeWidth="3" strokeLinecap="round" />
          <line x1="128" y1="90" x2="162" y2="90" stroke={p.muted} strokeWidth="2" strokeDasharray="4 4" />
          {/* AND logic gate symbol */}
          <path d="M 186 58 L 222 58 A 32 32 0 0 1 222 122 L 186 122 Z" fill="rgba(226,232,240,0.12)" stroke={p.stroke} strokeWidth="2.4" />
          <line x1="162" y1="74" x2="186" y2="74" stroke={p.accent2} strokeWidth="2.4" />
          <line x1="162" y1="106" x2="186" y2="106" stroke={p.accent2} strokeWidth="2.4" />
          <line x1="254" y1="90" x2="288" y2="90" stroke={p.accent2} strokeWidth="2.6" />
        </>
      );

    case "astrophysics":
    case "hubble-law":
      return (
        <>
          {/* Spiral galaxy arms */}
          <g transform="translate(160 90)">
            <circle cx="0" cy="0" r="10" fill={p.accent2} />
            <circle cx="0" cy="0" r="22" fill="none" stroke={p.accent} strokeWidth="1.5" opacity="0.45" />
            <path d="M 0 0 C 26 -18, 56 -12, 86 18" fill="none" stroke={p.stroke} strokeWidth="2.4" strokeLinecap="round" opacity="0.82" />
            <path d="M 0 0 C -26 18, -56 12, -86 -18" fill="none" stroke={p.stroke} strokeWidth="2.4" strokeLinecap="round" opacity="0.82" />
            <path d="M 0 0 C 16 26, 48 44, 78 46" fill="none" stroke={p.accent2} strokeWidth="2" strokeLinecap="round" opacity="0.7" />
            <path d="M 0 0 C -16 -26, -48 -44, -78 -46" fill="none" stroke={p.accent2} strokeWidth="2" strokeLinecap="round" opacity="0.7" />
          </g>
          {/* Starfield */}
          {[
            [42, 34, 2.2], [72, 140, 2.6], [248, 30, 2.4], [278, 128, 2.8],
            [262, 62, 1.8], [58, 76, 1.8], [198, 148, 2], [116, 28, 2],
          ].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={i % 2 === 0 ? p.stroke : p.accent2} />
          ))}
        </>
      );

    default:
      return (
        <>
          <g transform="translate(160 90) rotate(-24)">
            <ellipse cx="0" cy="0" rx="76" ry="28" stroke={p.accent2} strokeWidth="2.2" fill="none" />
            <circle cx="62" cy="-16" r="6" fill={p.accent2} />
          </g>
          <path d="M 62 96 Q 112 36 160 90 T 258 84" stroke={p.stroke} strokeWidth="2.4" fill="none" />
        </>
      );
  }
}

export default function ChapterThumb({ slug, paper = "first", compact = false }) {
  const p = PALETTE[paper === "second" ? "second" : "first"];
  const patternId = `dot-grid-${paper}-${slug}`;
  const gradId = `thumb-bg-${paper}-${slug}`;

  return (
    <div className={`chapter-thumb ${compact ? "compact" : ""}`} aria-hidden="true">
      <svg
        viewBox="0 0 320 180"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={p.bg} />
            <stop offset="100%" stopColor={p.bgDeep} />
          </linearGradient>
          <pattern id={patternId} width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill={p.grid} />
          </pattern>
        </defs>
        <rect width="320" height="180" fill={`url(#${gradId})`} />
        <rect width="320" height="180" fill={`url(#${patternId})`} />
        {renderArt(slug, p)}
      </svg>
    </div>
  );
}
