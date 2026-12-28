import React from 'react';
import type { BikeColorway, BikeSilhouette } from '../data/bikes';

interface AeroBikeVisualProps {
  silhouette?: BikeSilhouette;
  colorway: BikeColorway;
  wheelDeg?: number;
  className?: string;
  showShadow?: boolean;
  darkBg?: boolean;
  xrayOpacity?: number;
  windOpacity?: number;
}

/**
 * High-detail procedural Argon 18 Carbon Aero Bicycle SVG
 * Features deep-section carbon wheels with spinning spokes, sculpted aero monocoque frame,
 * disc rotors, hollowtech crankset, rear derailleur, wind-tunnel streamlines, and X-Ray blueprint overlay.
 */
export const AeroBikeVisual: React.FC<AeroBikeVisualProps> = ({
  silhouette = 'tri',
  colorway,
  wheelDeg = 0,
  className = '',
  showShadow = true,
  darkBg = false,
  xrayOpacity = 0,
  windOpacity = 0,
}) => {
  const uid = React.useId().replace(/:/g, '');
  const rimDepth = silhouette === 'tri' ? 28 : silhouette === 'aero' ? 22 : silhouette === 'climb' ? 15 : 13;
  const wheelR = 114;
  const innerR = wheelR - rimDepth;

  const rearX = 212;
  const frontX = 638;
  const axleY = 336;
  const bbX = 388;
  const bbY = 342;

  const spokes = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <svg
      viewBox="0 0 850 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="ARGON 18 Carbon Racing Bicycle"
    >
      <defs>
        <linearGradient id={`frame-${uid}`} x1="250" y1="120" x2="620" y2="340" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={colorway.primary} />
          <stop offset="55%" stopColor="#121316" />
          <stop offset="100%" stopColor={colorway.primary} />
        </linearGradient>
        <linearGradient id={`accent-${uid}`} x1="300" y1="150" x2="460" y2="350" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={colorway.accent} />
          <stop offset="100%" stopColor="#B83219" />
        </linearGradient>
        <radialGradient id={`rim-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="70%" stopColor="#1B1C20" />
          <stop offset="88%" stopColor="#2D2F36" />
          <stop offset="96%" stopColor="#131417" />
          <stop offset="100%" stopColor="#090A0C" />
        </radialGradient>
        <radialGradient id={`shadow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={darkBg ? '#000000' : '#18181B'} stopOpacity={darkBg ? '0.68' : '0.26'} />
          <stop offset="70%" stopColor={darkBg ? '#000000' : '#18181B'} stopOpacity={darkBg ? '0.24' : '0.08'} />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Studio Floor Contact Shadow */}
      {showShadow && (
        <ellipse cx="425" cy="454" rx="318" ry="18" fill={`url(#shadow-${uid})`} />
      )}

      {/* ================= REAR WHEEL ================= */}
      <g transform={`rotate(${wheelDeg} ${rearX} ${axleY})`}>
        {/* Spokes (behind rim) */}
        {spokes.map((ang) => {
          const rad = (ang * Math.PI) / 180;
          return (
            <line
              key={`r-${ang}`}
              x1={rearX + Math.cos(rad) * 16}
              y1={axleY + Math.sin(rad) * 16}
              x2={rearX + Math.cos(rad) * (innerR + 2)}
              y2={axleY + Math.sin(rad) * (innerR + 2)}
              stroke={darkBg ? 'rgba(255,255,255,0.28)' : 'rgba(24,24,27,0.38)'}
              strokeWidth="1.5"
            />
          );
        })}
        {/* Outer Tire Ring */}
        <circle cx={rearX} cy={axleY} r={wheelR + 3} fill="none" stroke="#0B0C0E" strokeWidth="9" />
        {/* Hollow Deep-Section Carbon Rim */}
        <circle
          cx={rearX}
          cy={axleY}
          r={innerR + rimDepth / 2}
          fill="none"
          stroke={darkBg ? '#23252B' : '#1E2025'}
          strokeWidth={rimDepth}
        />
        <circle cx={rearX} cy={axleY} r={innerR} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
        {/* Rim Gloss Arc */}
        <path
          d={`M ${rearX - wheelR + 10} ${axleY - 30} A ${wheelR - 10} ${wheelR - 10} 0 0 1 ${rearX + 40} ${axleY - wheelR + 12}`}
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Rim Accent Decal */}
        <path
          d={`M ${rearX - 50} ${axleY + wheelR - 12} A ${wheelR - 12} ${wheelR - 12} 0 0 0 ${rearX + 42} ${axleY + wheelR - 14}`}
          stroke={colorway.accent}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeOpacity="0.88"
        />
        {/* Disc Rotor & Cassette */}
        <circle cx={rearX} cy={axleY} r="28" fill="none" stroke="#9CA3AF" strokeWidth="2.5" strokeDasharray="6 4" opacity="0.72" />
        <circle cx={rearX} cy={axleY} r="19" fill="#27272A" stroke="#71717A" strokeWidth="2" />
        <circle cx={rearX} cy={axleY} r="9" fill="#18181B" stroke="#E4E4E7" strokeWidth="1.5" />
      </g>

      {/* ================= FRONT WHEEL ================= */}
      <g transform={`rotate(${wheelDeg} ${frontX} ${axleY})`}>
        {spokes.map((ang) => {
          const rad = (ang * Math.PI) / 180;
          return (
            <line
              key={`f-${ang}`}
              x1={frontX + Math.cos(rad) * 14}
              y1={axleY + Math.sin(rad) * 14}
              x2={frontX + Math.cos(rad) * (innerR + 2)}
              y2={axleY + Math.sin(rad) * (innerR + 2)}
              stroke={darkBg ? 'rgba(255,255,255,0.28)' : 'rgba(24,24,27,0.38)'}
              strokeWidth="1.5"
            />
          );
        })}
        <circle cx={frontX} cy={axleY} r={wheelR + 3} fill="none" stroke="#0B0C0E" strokeWidth="9" />
        <circle
          cx={frontX}
          cy={axleY}
          r={innerR + rimDepth / 2}
          fill="none"
          stroke={darkBg ? '#23252B' : '#1E2025'}
          strokeWidth={rimDepth}
        />
        <circle cx={frontX} cy={axleY} r={innerR} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
        <path
          d={`M ${frontX - wheelR + 10} ${axleY - 34} A ${wheelR - 10} ${wheelR - 10} 0 0 1 ${frontX + 44} ${axleY - wheelR + 12}`}
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d={`M ${frontX - 44} ${axleY + wheelR - 12} A ${wheelR - 12} ${wheelR - 12} 0 0 0 ${frontX + 48} ${axleY + wheelR - 14}`}
          stroke={colorway.accent}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeOpacity="0.88"
        />
        <circle cx={frontX} cy={axleY} r="28" fill="none" stroke="#9CA3AF" strokeWidth="2.5" strokeDasharray="6 4" opacity="0.72" />
        <circle cx={frontX} cy={axleY} r="14" fill="#27272A" stroke="#A1A1AA" strokeWidth="2" />
        <circle cx={frontX} cy={axleY} r="6" fill="#18181B" />
      </g>

      {/* ================= CHAIN & REAR DERAILLEUR ================= */}
      <line x1={rearX} y1={axleY - 14} x2={bbX} y2={bbY - 30} stroke="#71717A" strokeWidth="2.5" strokeDasharray="4 2" />
      <line x1={rearX + 12} y1={axleY + 34} x2={bbX} y2={bbY + 30} stroke="#52525B" strokeWidth="2.5" strokeDasharray="4 2" />
      <path d={`M ${rearX} ${axleY + 8} L ${rearX + 14} ${axleY + 36} L ${rearX + 4} ${axleY + 42}`} stroke="#27272A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={rearX + 12} cy={axleY + 36} r="6" fill="#52525B" />

      {/* ================= MONOCOQUE CARBON FRAME ================= */}
      {/* Rear Triangle: Chainstay & Seatstay */}
      <path
        d={`M ${rearX} ${axleY} L ${bbX} ${bbY + 8} L ${bbX} ${bbY - 12} L ${rearX + 10} ${axleY - 10} Z`}
        fill={`url(#frame-${uid})`}
      />
      <path
        d={`M ${rearX + 2} ${axleY - 4} L 348 214 L 364 218 L ${rearX + 16} ${axleY + 2} Z`}
        fill={`url(#frame-${uid})`}
      />

      {/* Sculpted Aero Seat Tube (with Racing Vermilion rear accent panel like Argon 18 E-119!) */}
      <path
        d={
          silhouette === 'tri'
            ? `M 340 162 L 372 162 L ${bbX + 16} ${bbY} L ${bbX - 24} ${bbY} Q 348 272 340 162 Z`
            : `M 344 166 L 368 166 L ${bbX + 10} ${bbY} L ${bbX - 18} ${bbY} Z`
        }
        fill={`url(#accent-${uid})`}
      />

      {/* Seat Tube Carbon Highlight Blend */}
      <path
        d={`M 354 164 L 372 164 L ${bbX + 16} ${bbY} L ${bbX - 4} ${bbY} Z`}
        fill={`url(#frame-${uid})`}
        opacity="0.35"
      />

      {/* Top Tube */}
      <path
        d={
          silhouette === 'tri'
            ? `M 342 166 L 566 154 L 568 176 L 352 186 Z`
            : `M 346 178 L 564 150 L 568 170 L 354 196 Z`
        }
        fill={`url(#frame-${uid})`}
      />
      {/* Top Tube Accent Stripe */}
      <path
        d={silhouette === 'tri' ? `M 476 159 L 552 155 L 554 163 L 478 167 Z` : `M 472 162 L 548 152 L 550 159 L 474 169 Z`}
        fill={colorway.accent}
      />

      {/* Sculpted Aero Down Tube */}
      <path
        d={`M ${bbX - 10} ${bbY + 4} L 552 166 L 574 186 L ${bbX + 24} ${bbY + 10} Z`}
        fill={`url(#frame-${uid})`}
      />

      {/* ARGON 18 Downtube Branding */}
      <text
        x="472"
        y="264"
        fill="#FFFFFF"
        fontSize="16"
        fontWeight="800"
        fontFamily="'Barlow Condensed', sans-serif"
        letterSpacing="2.4"
        transform="rotate(-44 472 264)"
        opacity="0.92"
      >
        ARGON 18
      </text>

      {/* Head Tube & Aero Front Fork */}
      <path d="M 552 146 L 578 144 L 588 196 L 562 200 Z" fill={`url(#frame-${uid})`} />
      <path d="M 564 196 L 586 192 L 646 336 L 630 338 Z" fill={`url(#frame-${uid})`} />
      {/* Fork Accent Tip */}
      <path d="M 594 260 L 614 256 L 634 304 L 616 308 Z" fill={colorway.accent} />

      {/* ================= SEATPOST & SADDLE ================= */}
      <path d="M 346 164 L 336 108 L 354 108 L 364 164 Z" fill="#18181B" />
      {/* Aero Racing Saddle */}
      <path d="M 294 106 Q 338 98 386 106 Q 382 116 352 116 L 304 114 Z" fill="#111113" />
      <path d="M 310 112 L 368 112" stroke={colorway.accent} strokeWidth="2.5" strokeLinecap="round" />

      {/* ================= COCKPIT (TRI vs ROAD DROP BAR) ================= */}
      {silhouette === 'tri' ? (
        <g>
          {/* Integrated Tri Stem & Base Bar */}
          <path d="M 556 146 L 632 142 L 636 154 L 562 158 Z" fill="#18181B" />
          {/* Aero Extensions (Tri Bars) */}
          <path d="M 606 144 L 690 132 L 716 112" stroke="#18181B" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 606 148 L 682 138 L 704 122" stroke="#27272A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Elbow Pads */}
          <rect x="594" y="130" width="32" height="10" rx="5" fill="#27272A" />
        </g>
      ) : (
        <g>
          {/* Integrated Road Aero Stem */}
          <path d="M 556 146 L 614 138 L 618 150 L 562 158 Z" fill="#18181B" />
          {/* Drop Handlebar */}
          <path
            d="M 612 142 L 642 142 C 668 142 674 166 658 188 C 648 202 630 206 612 204"
            stroke="#18181B"
            strokeWidth="9"
            strokeLinecap="round"
            fill="none"
          />
          {/* Brake Hood */}
          <path d="M 642 138 L 656 120 L 666 126 L 658 148 Z" fill="#27272A" />
        </g>
      )}

      {/* ================= AERO CRANKSET & CHAINRING ================= */}
      <circle cx={bbX} cy={bbY} r="36" fill="#18181B" stroke="#52525B" strokeWidth="3" />
      <circle cx={bbX} cy={bbY} r="28" fill="none" stroke="#A1A1AA" strokeWidth="1.5" strokeDasharray="8 6" />
      {/* 4-Arm Hollowtech Spider */}
      <path d={`M ${bbX - 24} ${bbY - 12} L ${bbX + 24} ${bbY + 12}`} stroke="#D4D4D8" strokeWidth="5" strokeLinecap="round" />
      <path d={`M ${bbX - 12} ${bbY + 24} L ${bbX + 12} ${bbY - 24}`} stroke="#D4D4D8" strokeWidth="5" strokeLinecap="round" />
      {/* Crank Arm & Pedal */}
      <path d={`M ${bbX} ${bbY} L ${bbX + 54} ${bbY + 24}`} stroke="#E4E4E7" strokeWidth="9" strokeLinecap="round" />
      <circle cx={bbX} cy={bbY} r="10" fill="#111113" stroke="#E4E4E7" strokeWidth="2" />
      <rect x={bbX + 46} y={bbY + 20} width="22" height="7" rx="3" fill="#18181B" />

      {/* ================= SCROLL-DRIVEN WIND-TUNNEL STREAMLINES ================= */}
      {windOpacity > 0.01 && (
        <g opacity={windOpacity} strokeLinecap="round" fill="none">
          <path
            d="M 820 120 C 700 112 610 118 520 132 C 420 148 310 134 90 146"
            stroke="#E84C2B"
            strokeWidth="2.5"
            strokeDasharray="18 12"
          />
          <path
            d="M 835 168 C 720 156 620 162 510 176 C 390 192 260 178 40 194"
            stroke="#D4B895"
            strokeWidth="2"
            strokeDasharray="24 14"
            opacity="0.8"
          />
          <path
            d="M 825 230 C 720 226 630 240 530 258 C 410 280 280 264 60 276"
            stroke="#E84C2B"
            strokeWidth="1.8"
            strokeDasharray="14 10"
            opacity="0.7"
          />
          <path
            d="M 810 385 C 690 392 540 388 380 396 C 240 402 140 396 35 400"
            stroke="#D4B895"
            strokeWidth="1.6"
            strokeDasharray="20 14"
            opacity="0.55"
          />
        </g>
      )}

      {/* ================= SCROLL-DRIVEN X-RAY CARBON BLUEPRINT OVERLAY ================= */}
      {xrayOpacity > 0.01 && (
        <g opacity={xrayOpacity} fill="none">
          {/* Glowing Carbon Skeleton Vectors */}
          <path
            d={`M ${rearX} ${axleY} L ${bbX} ${bbY} L 564 166 L 352 174 Z`}
            stroke="#E84C2B"
            strokeWidth="3"
            strokeDasharray="8 5"
          />
          <line x1={bbX} y1={bbY} x2="352" y2="174" stroke="#F5EFE6" strokeWidth="2.5" strokeDasharray="6 4" />
          <line x1="564" y1="166" x2={frontX} y2={axleY} stroke="#E84C2B" strokeWidth="3" />
          {/* Internal Node Circles */}
          <circle cx={bbX} cy={bbY} r="44" stroke="#E84C2B" strokeWidth="2" strokeDasharray="6 6" />
          <circle cx={rearX} cy={axleY} r={wheelR + 14} stroke="#D4B895" strokeWidth="1.4" strokeDasharray="10 8" opacity="0.65" />
          <circle cx={frontX} cy={axleY} r={wheelR + 14} stroke="#D4B895" strokeWidth="1.4" strokeDasharray="10 8" opacity="0.65" />
          {/* Technical Dimension Lines */}
          <line x1={rearX} y1="464" x2={frontX} y2="464" stroke="#D4B895" strokeWidth="1.2" opacity="0.8" />
          <text x="425" y="458" textAnchor="middle" fill="#D4B895" fontSize="11" fontFamily="'JetBrains Mono', monospace" letterSpacing="2">
            WHEELBASE 998MM · CARBON T1100G
          </text>
        </g>
      )}
    </svg>
  );
};
