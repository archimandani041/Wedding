import React from 'react';

/**
 * Refined traditional Lord Ganesha line-art icon (Pages 3 & 5).
 */
export function GaneshaIcon({ className = 'h-12 w-12 text-[#5b412d]' }) {
  return (
    <svg
      viewBox="0 0 80 86"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Lord Ganesha emblem"
    >
      {/* Crown */}
      <path
        d="M29 22 C31 12 36 8 40 5 C44 8 49 12 51 22"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M26 24 C32 20 48 20 54 24"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="40" cy="14" r="1.7" fill="#B89246" />
      {/* Left Ear */}
      <path
        d="M27 29 C16 24 10 31 12 41 C13 48 20 51 26 47"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25 33 C18 30 15 35 16 41"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.6"
        strokeLinecap="round"
      />
      {/* Right Ear */}
      <path
        d="M53 29 C64 24 70 31 68 41 C67 48 60 51 54 47"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M55 33 C62 30 65 35 64 41"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.6"
        strokeLinecap="round"
      />
      {/* Head & Forehead */}
      <path
        d="M26 27 C27 21 53 21 54 27 C55 34 52 44 46 47"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Tilak */}
      <path d="M36 27 Q40 25 44 27" stroke="#5C1D1B" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M37 30 Q40 28.5 43 30" stroke="#5C1D1B" strokeWidth="1.1" strokeLinecap="round" />
      <circle cx="40" cy="33" r="1.4" fill="#5C1D1B" />
      {/* Eyes */}
      <path d="M31 36 Q34 34 36.5 36.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M43.5 36.5 Q46 34 49 36" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      {/* Trunk curling gracefully right */}
      <path
        d="M36 39 C35 48 35 55 41 59 C46 62 52 60 51 54 C50 51 47 51 46 53"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Tusks */}
      <path d="M33 46 L29 50" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M47 46 L50 48.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      {/* Shoulders & Lotus Seat */}
      <path
        d="M26 51 C19 56 17 65 21 71 C27 77 53 77 59 71 C63 65 61 56 54 51"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M17 75 C27 79 53 79 63 75"
        stroke="#B89246"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M28 78 Q40 84 52 78"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Delicate horizontal line divider with small center lotus blossom (Pages 2, 5, 6).
 */
export function LotusDivider({ className = 'w-48 sm:w-56' }) {
  return (
    <div className={`flex items-center justify-center gap-2.5 ${className}`} aria-hidden="true">
      <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#9c7a48]/70 to-[#9c7a48]" />
      <svg viewBox="0 0 42 22" fill="none" className="h-4 w-8 shrink-0 text-[#8a6a3c]">
        <path
          d="M21 18 C18 12 18 7 21 3 C24 7 24 12 21 18 Z"
          stroke="currentColor"
          strokeWidth="1.1"
          fill="#E8D7B6"
          fillOpacity="0.55"
        />
        <path
          d="M21 18 C15 15 12 11 11 6 C16 7 19 12 21 18 Z"
          stroke="currentColor"
          strokeWidth="1.05"
          fill="#E8D7B6"
          fillOpacity="0.35"
        />
        <path
          d="M21 18 C27 15 30 11 31 6 C26 7 23 12 21 18 Z"
          stroke="currentColor"
          strokeWidth="1.05"
          fill="#E8D7B6"
          fillOpacity="0.35"
        />
        <path
          d="M21 18 C13 18 7 16 4 12 C10 11 16 14 21 18 Z"
          stroke="currentColor"
          strokeWidth="0.95"
        />
        <path
          d="M21 18 C29 18 35 16 38 12 C32 11 26 14 21 18 Z"
          stroke="currentColor"
          strokeWidth="0.95"
        />
      </svg>
      <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#9c7a48]/70 to-[#9c7a48]" />
    </div>
  );
}

/**
 * Fine-line antique bronze lotus divider tailored to Page 2 reference image.
 * Compact crisp horizontal lines meeting a prominent unfilled outline lotus blossom.
 */
export function HeroLotusDivider({ className = 'w-[148px] sm:w-[172px] md:w-[188px]' }) {
  return (
    <div className={`flex items-center justify-center ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 220 30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full text-[#4a2b17]"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Crisp left & right horizontal lines meeting the lotus cleanly */}
        <line
          x1="4"
          y1="20.5"
          x2="82"
          y2="20.5"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeOpacity="0.92"
          strokeLinecap="round"
        />
        <line
          x1="138"
          y1="20.5"
          x2="216"
          y2="20.5"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeOpacity="0.92"
          strokeLinecap="round"
        />

        {/* Centered fine-line outline lotus blossom (~28% of divider width, matching reference) */}
        <g stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
          {/* Center tall petal */}
          <path d="M110 20.5 C103.5 14.5 104.2 7.2 110 2.5 C115.8 7.2 116.5 14.5 110 20.5 Z" />
          {/* Subtle inner bud petal */}
          <path d="M110 18.5 C107.6 14.5 107.8 10.5 110 7.8 C112.2 10.5 112.4 14.5 110 18.5 Z" strokeWidth="0.75" strokeOpacity="0.65" />

          {/* Inner left & right angled petals */}
          <path d="M108.5 20.5 C100 18.2 94.8 13.0 93.2 6.8 C100.2 8.2 105.0 13.2 108.5 20.5 Z" />
          <path d="M111.5 20.5 C120 18.2 125.2 13.0 126.8 6.8 C119.8 8.2 115.0 13.2 111.5 20.5 Z" />

          {/* Outer flaring left & right petals meeting the horizontal lines */}
          <path d="M107.2 21.0 C96.2 20.8 87.8 18.2 82.8 13.4 C91.2 12.2 99.2 15.0 107.2 21.0 Z" />
          <path d="M112.8 21.0 C123.8 20.8 132.2 18.2 137.2 13.4 C128.8 12.2 120.8 15.0 112.8 21.0 Z" />

          {/* Delicate symmetrical stem/calyx curve under the lotus */}
          <path d="M90 23.2 Q100 26.2 110 23.8 Q120 26.2 130 23.2" strokeWidth="0.95" strokeOpacity="0.82" />
          <circle cx="110" cy="26.4" r="1.1" fill="currentColor" fillOpacity="0.82" stroke="none" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Subtle diamond-and-flourish horizontal line divider (Pages 3, 4, 6).
 */
export function DiamondDivider({ className = 'w-44 sm:w-52' }) {
  return (
    <div className={`flex items-center justify-center gap-2 ${className}`} aria-hidden="true">
      <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#9b7a4a]/80" />
      <span className="h-1 w-1 rotate-45 bg-[#9b7a4a]/70" />
      <span className="h-2 w-2 rotate-45 border border-[#8e6c3d] bg-[#f5efe6]" />
      <span className="h-1 w-1 rotate-45 bg-[#9b7a4a]/70" />
      <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#9b7a4a]/80" />
    </div>
  );
}

/**
 * Standalone lotus line-art icon for Page 6 under "Thank You".
 */
export function LotusEmblem({ className = 'h-7 w-11 text-[#6e523a]' }) {
  return (
    <svg viewBox="0 0 64 34" fill="none" className={className} aria-hidden="true">
      <path d="M32 29 C27 20 27 11 32 4 C37 11 37 20 32 29 Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M32 29 C22 25 18 17 17 9 C24 11 29 19 32 29 Z" stroke="currentColor" strokeWidth="1.3" />
      <path d="M32 29 C42 25 46 17 47 9 C40 11 35 19 32 29 Z" stroke="currentColor" strokeWidth="1.3" />
      <path d="M32 29 C19 29 11 25 7 18 C16 17 25 22 32 29 Z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M32 29 C45 29 53 25 57 18 C48 17 39 22 32 29 Z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M10 31 H54" stroke="#B89246" strokeWidth="0.9" strokeOpacity="0.65" />
    </svg>
  );
}

/**
 * Subtle swirling golden cloud line motif (Page 1).
 */
export function CloudSwirl({ className = 'w-28 h-14' }) {
  return (
    <svg viewBox="0 0 140 60" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 42 C24 42 26 28 38 28 C46 28 48 18 62 18 C76 18 82 29 90 29 C100 29 106 36 122 36 C128 36 130 42 122 44 C114 46 108 42 104 38"
        stroke="#B89246"
        strokeWidth="1.1"
        strokeOpacity="0.48"
        strokeLinecap="round"
      />
      <path
        d="M28 46 C38 46 42 38 54 38 C64 38 68 46 78 46 C86 46 88 41 84 37"
        stroke="#B89246"
        strokeWidth="0.9"
        strokeOpacity="0.34"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Soft olive-green banana leaves peeking from Page 1 bottom edges.
 */
export function BananaLeavesCorner({ side = 'right', className = '' }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      className={`pointer-events-none select-none ${side === 'left' ? '-scale-x-100' : ''} ${className}`}
      aria-hidden="true"
    >
      {/* Back frond */}
      <path
        d="M175 180 C150 120 112 72 52 24 C86 68 118 114 134 180 Z"
        fill="#6D7A47"
        fillOpacity="0.45"
      />
      <path d="M168 180 C138 118 98 68 52 24" stroke="#4D5930" strokeWidth="1.1" strokeOpacity="0.55" />
      {/* Mid frond */}
      <path
        d="M180 176 C140 132 88 102 18 82 C68 114 114 142 146 180 Z"
        fill="#5D6B3B"
        fillOpacity="0.55"
      />
      <path d="M178 178 C126 132 76 102 18 82" stroke="#44502A" strokeWidth="1.2" strokeOpacity="0.6" />
      {/* Upright smaller sprout */}
      <path
        d="M150 180 C145 142 140 100 118 58 C126 98 132 140 128 180 Z"
        fill="#7E8D52"
        fillOpacity="0.42"
      />
      {/* Delicate leaflet sprig */}
      <path
        d="M180 178 C162 150 148 128 138 110"
        stroke="#4D5930"
        strokeWidth="1.1"
        strokeOpacity="0.55"
      />
      {[
        { cx: 146, cy: 122, r: -35 },
        { cx: 136, cy: 132, r: -55 },
        { cx: 158, cy: 136, r: -25 },
        { cx: 146, cy: 148, r: -50 },
        { cx: 168, cy: 152, r: -20 },
      ].map((leaf, i) => (
        <ellipse
          key={i}
          cx={leaf.cx}
          cy={leaf.cy}
          rx="11"
          ry="3.6"
          transform={`rotate(${leaf.r} ${leaf.cx} ${leaf.cy})`}
          fill="#5B6939"
          fillOpacity="0.52"
        />
      ))}
    </svg>
  );
}

/**
 * Hanging yellow/orange/gold floral toran tassels (Page 3 top-right).
 */
export function FloralToranTassels({ className = '' }) {
  const strands = [
    { x: 14, len: 108, colors: ['#D89B35', '#E5B95C', '#B86A28', '#E5B95C'] },
    { x: 34, len: 142, colors: ['#E5B95C', '#D47B2B', '#E8C56E', '#B86A28', '#D89B35'] },
    { x: 54, len: 92, colors: ['#D89B35', '#E8C56E', '#C96F26'] },
  ];
  return (
    <svg
      viewBox="0 0 72 162"
      fill="none"
      className={`hanging-pivot animate-bell-sway-slow pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {strands.map((s, idx) => (
        <g key={idx}>
          <line x1={s.x} y1="0" x2={s.x} y2={s.len} stroke="#A57C34" strokeWidth="1" />
          {s.colors.map((c, j) => {
            const cy = 20 + j * 22;
            return (
              <g key={j}>
                <circle cx={s.x} cy={cy} r="5.5" fill={c} fillOpacity="0.88" />
                <circle cx={s.x} cy={cy} r="2.2" fill="#FFF3CC" fillOpacity="0.7" />
              </g>
            );
          })}
          {/* Gold tassel bell at end */}
          <path d={`M${s.x - 4} ${s.len} L${s.x + 4} ${s.len} L${s.x + 5.5} ${s.len + 10} L${s.x - 5.5} ${s.len + 10} Z`} fill="#B89246" />
          <circle cx={s.x} cy={s.len + 12} r="2" fill="#5C1D1B" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Hanging green mango leaves + gold beaded strands (Page 5 top corners).
 */
export function MangoLeavesCorner({ side = 'left', className = '' }) {
  return (
    <svg
      viewBox="0 0 150 150"
      fill="none"
      className={`pointer-events-none select-none ${side === 'right' ? '-scale-x-100' : ''} ${className}`}
      aria-hidden="true"
    >
      {/* Thin gold beaded strands */}
      {[18, 34, 52].map((x, i) => {
        const endY = i === 1 ? 132 : i === 0 ? 104 : 84;
        return (
          <g key={x}>
            <line x1={x} y1="0" x2={x} y2={endY} stroke="#B89246" strokeWidth="0.9" strokeOpacity="0.8" />
            {Array.from({ length: Math.floor(endY / 16) }).map((_, b) => (
              <circle key={b} cx={x} cy={14 + b * 16} r="2.2" fill="#C9A252" />
            ))}
            <circle cx={x} cy={endY} r="3" fill="#B89246" />
          </g>
        );
      })}
      {/* Mango leaves arching softly from corner */}
      {side === 'left' && (
        <g>
          <path d="M-4 4 C28 10 56 26 78 52 C48 44 20 30 -4 14 Z" fill="#68783D" fillOpacity="0.72" />
          <path d="M-2 10 C32 16 58 32 78 52" stroke="#465227" strokeWidth="0.9" strokeOpacity="0.55" />
          <path d="M-4 18 C22 28 42 46 56 76 C30 62 12 44 -4 26 Z" fill="#7D8C4C" fillOpacity="0.68" />
          <path d="M-2 22 C20 34 40 52 56 76" stroke="#4A572A" strokeWidth="0.85" strokeOpacity="0.5" />
          <path d="M12 -4 C36 6 62 12 92 14 C64 24 38 22 12 8 Z" fill="#8C9956" fillOpacity="0.62" />
        </g>
      )}
    </svg>
  );
}

/**
 * Hanging marigold floral string flanking Page 6's hanging diya.
 */
export function MarigoldString({ height = 160, className = '' }) {
  const count = Math.floor(height / 24);
  return (
    <svg
      viewBox={`0 0 28 ${height + 16}`}
      fill="none"
      className={`hanging-pivot animate-bell-sway pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <line x1="14" y1="0" x2="14" y2={height} stroke="#9E7735" strokeWidth="1" />
      {Array.from({ length: count }).map((_, i) => {
        const y = 18 + i * 24;
        const fill = i % 2 === 0 ? '#E39A2F' : '#F0B84B';
        return (
          <g key={i}>
            <circle cx="14" cy={y} r="7" fill={fill} fillOpacity="0.88" />
            <circle cx="14" cy={y} r="4.2" fill="#D47424" fillOpacity="0.55" />
            <circle cx="14" cy={y} r="1.8" fill="#FFF3CC" />
          </g>
        );
      })}
      <circle cx="14" cy={height + 5} r="4" fill="#B89246" />
    </svg>
  );
}

/**
 * Circular Timeline Icons for Page 5 (Wedding Rings & Glowing Lantern).
 */
export function WeddingRingsIcon({ className = 'h-12 w-12' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      {/* Subtle laurel leaves */}
      <path d="M12 40 C8 32 10 22 18 16" stroke="#7B864D" strokeWidth="1.2" strokeLinecap="round" />
      <ellipse cx="11" cy="28" rx="4.5" ry="2.2" transform="rotate(-40 11 28)" fill="#7B864D" fillOpacity="0.7" />
      <ellipse cx="14" cy="21" rx="4.2" ry="2" transform="rotate(-20 14 21)" fill="#8B965C" fillOpacity="0.7" />
      <path d="M52 40 C56 32 54 22 46 16" stroke="#7B864D" strokeWidth="1.2" strokeLinecap="round" />
      <ellipse cx="53" cy="28" rx="4.5" ry="2.2" transform="rotate(40 53 28)" fill="#7B864D" fillOpacity="0.7" />
      <ellipse cx="50" cy="21" rx="4.2" ry="2" transform="rotate(20 50 21)" fill="#8B965C" fillOpacity="0.7" />
      {/* Interlocking antique gold rings */}
      <circle cx="26" cy="34" r="11" stroke="#A67E32" strokeWidth="3.2" />
      <circle cx="26" cy="34" r="11" stroke="#E5C878" strokeWidth="1.1" />
      <circle cx="38" cy="34" r="11" stroke="#966E24" strokeWidth="3.2" />
      <circle cx="38" cy="34" r="11" stroke="#E5C878" strokeWidth="1.1" />
      {/* Small diamond sparkle */}
      <polygon points="38,19 41,23 38,25 35,23" fill="#FFF7DC" stroke="#A67E32" strokeWidth="0.9" />
    </svg>
  );
}

export function GoldenLanternIcon({ className = 'h-12 w-12' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      {/* Warm glow */}
      <circle cx="32" cy="35" r="16" fill="#F2C86B" fillOpacity="0.35" />
      {/* Top ring & dome */}
      <circle cx="32" cy="11" r="3" stroke="#9B7228" strokeWidth="1.4" />
      <path d="M24 22 C24 16 40 16 40 22 Z" fill="#B89246" stroke="#7A561E" strokeWidth="1.2" />
      {/* Glass body */}
      <rect x="22" y="22" width="20" height="24" rx="4" fill="#FFF1C2" fillOpacity="0.85" stroke="#8C6624" strokeWidth="1.6" />
      <line x1="28" y1="22" x2="28" y2="46" stroke="#A67D34" strokeWidth="1" />
      <line x1="36" y1="22" x2="36" y2="46" stroke="#A67D34" strokeWidth="1" />
      {/* Inner flame */}
      <path d="M32 39 C29 36 29 31 32 27 C35 31 35 36 32 39 Z" fill="#E38922" />
      <path d="M32 37 C30.5 35 30.5 32.5 32 30.5 C33.5 32.5 33.5 35 32 37 Z" fill="#FFF4C4" />
      {/* Base */}
      <path d="M20 46 H44 L41 51 H23 Z" fill="#A67C32" stroke="#7A561E" strokeWidth="1.1" />
    </svg>
  );
}

/**
 * Swirling calligraphic line flourishes flanking Page 5's standing diya.
 */
export function SwirlFlourish({ flip = false, className = 'w-20 h-10 text-[#9c7d50]/70' }) {
  return (
    <svg
      viewBox="0 0 110 44"
      fill="none"
      className={`${flip ? '-scale-x-100' : ''} ${className}`}
      aria-hidden="true"
    >
      <path
        d="M4 26 C18 26 24 8 42 12 C56 15 56 34 72 30 C84 27 88 18 104 18"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M16 32 C26 32 30 22 38 22"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
      <circle cx="4" cy="26" r="1.8" fill="currentColor" />
    </svg>
  );
}
