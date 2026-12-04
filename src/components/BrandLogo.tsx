import { useId } from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showSubtext?: boolean;
  className?: string;
}

interface SunDot {
  cx: number;
  cy: number;
  r: number;
  fill: string;
}

interface ReflDot {
  cx: number;
  cy: number;
  r: number;
  fill: string;
  opacity: number;
}

// Hand-tuned 2D sunrise-to-magenta + arctic-navy-to-teal halftone matrix
// faithful to the official ProwessBridge Tech Pvt Ltd emblem.
function getSunDotColor(rayIdx: number, ringIdx: number): string {
  // Left ocean-to-botanical wing (rays 0..4)
  if (rayIdx === 0) {
    return ringIdx >= 3 ? '#142B4F' : '#1B436E';
  }
  if (rayIdx === 1) {
    return ringIdx >= 4 ? '#153057' : ringIdx >= 2 ? '#1B527A' : '#1E708F';
  }
  if (rayIdx === 2) {
    return ringIdx >= 4 ? '#173A63' : ringIdx >= 2 ? '#1D6B89' : '#1F939C';
  }
  if (rayIdx === 3) {
    if (ringIdx === 5) return '#1B3D66';
    if (ringIdx === 4) return '#1F5C7E';
    if (ringIdx === 3) return '#1D8494';
    if (ringIdx === 2) return '#27A19C';
    return '#55AE49';
  }
  if (rayIdx === 4) {
    if (ringIdx === 5) return '#2B4B69';
    if (ringIdx === 4) return '#4E6B64';
    if (ringIdx === 3) return '#58A438';
    if (ringIdx === 2) return '#7BC02E';
    return '#B6C01C';
  }

  // Transition ray (ray 5: green-gold core to coral-rose tip)
  if (rayIdx === 5) {
    if (ringIdx === 5) return '#DC1E5F';
    if (ringIdx === 4) return '#E84D2E';
    if (ringIdx === 3) return '#F18811';
    if (ringIdx === 2) return '#ECA80D';
    return '#93BD28';
  }

  // Central rising sun crown (rays 6..11: golden core -> tangerine -> coral -> vivid magenta)
  if (rayIdx <= 11) {
    if (ringIdx === 5) return '#DF1861';
    if (ringIdx === 4) return rayIdx <= 9 ? '#E73053' : '#E22060';
    if (ringIdx === 3) return rayIdx <= 9 ? '#F06A14' : '#EC4736';
    if (ringIdx === 2) return '#F48C10';
    if (ringIdx === 1) return '#F6A519';
    return '#F7B728';
  }

  // Right crimson-magenta wing (rays 12..16)
  if (rayIdx <= 13) {
    if (ringIdx >= 4) return '#DC155F';
    if (ringIdx === 3) return '#E52957';
    if (ringIdx === 2) return '#EE5727';
    if (ringIdx === 1) return '#F48414';
    return '#F6A31B';
  }

  // Outermost right rays (rays 14..16)
  if (ringIdx >= 3) return '#D9135E';
  if (ringIdx === 2) return '#E62B54';
  if (ringIdx === 1) return '#F06520';
  return '#F49116';
}

function buildEmblemGeometry() {
  const cx = 50;
  const cy = 53;
  const rayCount = 17;
  const rings = [
    { radius: 13.8, dot: 1.05 },
    { radius: 18.0, dot: 1.5 },
    { radius: 22.8, dot: 2.0 },
    { radius: 28.0, dot: 2.45 },
    { radius: 33.6, dot: 2.68 },
    { radius: 39.2, dot: 2.38 }
  ];

  const sunDots: SunDot[] = [];
  for (let i = 0; i < rayCount; i++) {
    const angleDeg = 175 - i * (170 / (rayCount - 1));
    const rad = (angleDeg * Math.PI) / 180;
    for (let rIdx = 0; rIdx < rings.length; rIdx++) {
      // Softly sculpt extreme left/right outer tips for natural domed poise
      if ((i === 0 || i === rayCount - 1) && rIdx === 5) continue;
      const ring = rings[rIdx];
      sunDots.push({
        cx: Number((cx + Math.cos(rad) * ring.radius).toFixed(2)),
        cy: Number((cy - Math.sin(rad) * ring.radius).toFixed(2)),
        r: ring.dot,
        fill: getSunDotColor(i, rIdx)
      });
    }
  }

  // Mirrored underwater halftone reflection grid below bridge arc
  const reflCols = [-22, -16.5, -11, -5.5, 0, 5.5, 11, 16.5, 22];
  const reflRows = [
    { dy: 7.4, baseR: 2.25 },
    { dy: 12.6, baseR: 2.0 },
    { dy: 17.6, baseR: 1.65 },
    { dy: 22.2, baseR: 1.25 }
  ];

  const reflDots: ReflDot[] = [];
  for (const dx of reflCols) {
    for (const row of reflRows) {
      // Elliptical basin mask
      const norm = (dx / 25.5) ** 2 + ((row.dy - 5.5) / 19.5) ** 2;
      if (norm > 0.96) continue;

      const edgeFalloff = Math.max(0.42, 1 - norm * 0.62);
      const r = Number((row.baseR * edgeFalloff).toFixed(2));
      const fill =
        dx <= -5.5
          ? '#163056'
          : dx === 0
            ? '#184A76'
            : dx === 5.5
              ? '#197994'
              : '#24A3AA';
      const opacity = Number(Math.max(0.36, 1 - norm * 0.62).toFixed(2));
      reflDots.push({
        cx: Number((cx + dx).toFixed(2)),
        cy: Number((cy + row.dy).toFixed(2)),
        r,
        fill,
        opacity
      });
    }
  }

  return { sunDots, reflDots };
}

const EMBLEM_GEOMETRY = buildEmblemGeometry();

export function ProwessBridgeEmblem({ className = 'h-9 w-9' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const archGradId = `pb-arch-${uid}`;
  const sheenGradId = `pb-sheen-${uid}`;

  return (
    <svg
      viewBox="0 8 100 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={archGradId} x1="4" y1="56" x2="96" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1B3C63" />
          <stop offset="28%" stopColor="#0B2239" />
          <stop offset="50%" stopColor="#123154" />
          <stop offset="72%" stopColor="#0B2239" />
          <stop offset="100%" stopColor="#1B3C63" />
        </linearGradient>
        <linearGradient id={sheenGradId} x1="16" y1="53" x2="84" y2="53" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
          <stop offset="50%" stopColor="#7DD3FC" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Sunburst Halftone Dome */}
      <g>
        {EMBLEM_GEOMETRY.sunDots.map((dot, idx) => (
          <circle key={`s-${idx}`} cx={dot.cx} cy={dot.cy} r={dot.r} fill={dot.fill} />
        ))}
      </g>

      {/* Tapered Executive Bridge Horizon Arch */}
      <path
        d="M 4 61.5 Q 50 47.2 96 61.5 Q 50 51.8 4 61.5 Z"
        fill={`url(#${archGradId})`}
      />
      {/* Whisper-thin ice-blue specular crest on the bridge arch */}
      <path
        d="M 16 58.2 Q 50 49.4 84 58.2"
        stroke={`url(#${sheenGradId})`}
        strokeWidth="0.9"
        strokeLinecap="round"
      />

      {/* Underwater Halftone Reflection Basin */}
      <g>
        {EMBLEM_GEOMETRY.reflDots.map((dot, idx) => (
          <circle
            key={`r-${idx}`}
            cx={dot.cx}
            cy={dot.cy}
            r={dot.r}
            fill={dot.fill}
            opacity={dot.opacity}
          />
        ))}
      </g>
    </svg>
  );
}

export default function BrandLogo({
  size = 'md',
  showSubtext = true,
  className = ''
}: BrandLogoProps) {
  const styles = {
    sm: {
      gap: 'gap-2.5',
      tile: 'h-9 w-11 rounded-xl px-1.5 py-1',
      svg: 'h-7 w-9',
      word: 'text-[18px]',
      sub: 'text-[7.5px] tracking-[0.22em]',
      rule: 'w-4'
    },
    md: {
      gap: 'gap-3',
      tile: 'h-11 w-[54px] rounded-[13px] px-1.5 py-1',
      svg: 'h-[34px] w-[44px]',
      word: 'text-[21px] sm:text-[22px]',
      sub: 'text-[8.5px] tracking-[0.24em]',
      rule: 'w-5 sm:w-6'
    },
    lg: {
      gap: 'gap-3.5',
      tile: 'h-[52px] w-[64px] rounded-2xl px-2 py-1.5',
      svg: 'h-[40px] w-[52px]',
      word: 'text-[24px] sm:text-[26px]',
      sub: 'text-[9.5px] tracking-[0.26em]',
      rule: 'w-7'
    }
  }[size];

  return (
    <span className={`inline-flex items-center ${styles.gap} select-none ${className}`}>
      {/* Frosted Crystal Emblem Medallion */}
      <span
        className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden border border-[#BBD9F2]/90 bg-gradient-to-br from-white via-[#F8FCFF] to-[#E6F4FD] shadow-[0_8px_20px_-10px_rgba(11,45,82,0.28),inset_0_1px_0_rgba(255,255,255,1)] transition-all duration-300 group-hover:border-[#7CC5EC] group-hover:shadow-[0_10px_24px_-8px_rgba(2,132,199,0.34),inset_0_1px_0_rgba(255,255,255,1)] ${styles.tile}`}
      >
        {/* Soft specular top-left sheen */}
        <span
          className="pointer-events-none absolute -top-3 -left-3 h-8 w-8 rounded-full bg-[#38BDF8]/15 blur-md transition-opacity duration-300 group-hover:opacity-100 opacity-70"
          aria-hidden="true"
        />
        <ProwessBridgeEmblem
          className={`relative z-10 transition-transform duration-300 ease-out group-hover:scale-[1.05] ${styles.svg}`}
        />
      </span>

      {/* Executive Wordmark & Sub-caption */}
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-[-0.03em] leading-[1.05] ${styles.word}`}
        >
          <span className="text-[#0B2239]">Prowess</span>
          <span className="text-[#0D8A93]">B</span>
          <span className="text-[#5BA629]">r</span>
          <span className="text-[#E39600]">i</span>
          <span className="text-[#EB6B0C]">d</span>
          <span className="text-[#DC2260]">g</span>
          <span className="text-[#C91559]">e</span>
        </span>

        {showSubtext && (
          <span className="mt-[4px] flex items-center gap-1.5">
            <span
              className={`h-[1px] bg-gradient-to-r from-transparent to-[#93B9D9] ${styles.rule}`}
              aria-hidden="true"
            />
            <span className={`font-semibold uppercase text-[#4A6885] leading-none ${styles.sub}`}>
              Tech Pvt Ltd
            </span>
            <span
              className={`h-[1px] bg-gradient-to-l from-transparent to-[#93B9D9] ${styles.rule}`}
              aria-hidden="true"
            />
          </span>
        )}
      </span>
    </span>
  );
}
