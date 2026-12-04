import { useState } from 'react';
import { Globe2, Radio } from 'lucide-react';

interface RegionNode {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  timezoneOverlap: string;
  focus: string;
}

const INDIA_HUB = { x: 486, y: 178 };

const REGIONS: RegionNode[] = [
  {
    id: 'na',
    label: 'North America',
    sub: 'US & Canada Enterprise Accounts',
    x: 158,
    y: 122,
    timezoneOverlap: 'EST / CST / PST Aligned Pods',
    focus: 'SAP S/4HANA & BRIM Transformation, Cloud Modernization'
  },
  {
    id: 'eu',
    label: 'Europe',
    sub: 'UK, DACH & Nordics',
    x: 344,
    y: 102,
    timezoneOverlap: 'GMT / CET Full-Day Overlap',
    focus: 'Clean Core ERP, Supply Chain Control Towers, GCC Staffing'
  },
  {
    id: 'me',
    label: 'Middle East',
    sub: 'UAE, Saudi Arabia & GCC',
    x: 416,
    y: 162,
    timezoneOverlap: 'GST Real-Time Collaboration',
    focus: 'Digital Infrastructure, SAP FICO/MM/SD, Enterprise Talent'
  },
  {
    id: 'apac',
    label: 'Asia-Pacific',
    sub: 'Singapore, ANZ & East Asia',
    x: 618,
    y: 204,
    timezoneOverlap: 'SGT / AEST Seamless Sprints',
    focus: 'Omnichannel Retail, Warehouse EWM & 24/7 AMS Coverage'
  }
];

export default function GlobalDeliveryMap() {
  const [selectedId, setSelectedId] = useState<string>('na');
  const activeRegion = REGIONS.find((r) => r.id === selectedId) || REGIONS[0];

  return (
    <div className="glass-panel overflow-hidden rounded-3xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#060D1A]/90 px-6 py-4">
        <div className="flex items-center gap-2.5">
          <Globe2 className="h-4 w-4 text-[#4ADCE2]" />
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-slate-300">
            Global Delivery Network • India Hub
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#4ADCE2]/25 bg-[#2CAAB0]/10 px-3 py-1 font-mono text-[11px] text-[#4ADCE2]">
          <Radio className="h-3 w-3" />
          24/7 Follow-the-Sun SLA
        </span>
      </div>

      <div className="relative p-4 sm:p-6">
        <svg
          viewBox="0 0 740 310"
          className="w-full h-auto select-none"
          role="img"
          aria-label="Global Delivery Network connecting India Hub to North America, Europe, Middle East, and Asia-Pacific"
        >
          <defs>
            <linearGradient id="arcTeal" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2CAAB0" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#4ADCE2" stopOpacity="1" />
              <stop offset="100%" stopColor="#2CAAB0" stopOpacity="0.3" />
            </linearGradient>
            <radialGradient id="indiaGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#4ADCE2" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#2CAAB0" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle Stylized Latitude / Longitude Grid */}
          {[65, 125, 185, 245].map((y) => (
            <line
              key={y}
              x1="24"
              y1={y}
              x2="716"
              y2={y}
              stroke="rgba(148,163,184,0.08)"
              strokeDasharray="2 6"
            />
          ))}
          {[120, 240, 360, 480, 600].map((x) => (
            <line
              key={x}
              x1={x}
              y1="24"
              x2={x}
              y2="286"
              stroke="rgba(148,163,184,0.08)"
              strokeDasharray="2 6"
            />
          ))}

          {/* Abstract Minimalist Continental Silhouettes */}
          <g fill="rgba(148,163,184,0.09)" stroke="rgba(148,163,184,0.14)" strokeWidth="1">
            {/* North America */}
            <path d="M 74 74 L 188 64 L 228 96 L 204 152 L 154 166 L 114 140 Z" />
            {/* South America */}
            <path d="M 192 184 L 238 192 L 252 246 L 220 284 L 194 248 Z" />
            {/* Europe */}
            <path d="M 314 70 L 392 66 L 414 108 L 368 128 L 320 116 Z" />
            {/* Africa & Middle East */}
            <path d="M 326 138 L 414 134 L 444 168 L 408 242 L 352 246 L 322 184 Z" />
            {/* Asia & India */}
            <path d="M 424 72 L 598 76 L 622 152 L 548 186 L 486 206 L 456 164 L 424 134 Z" />
            {/* APAC / Australia */}
            <path d="M 580 206 L 656 200 L 672 248 L 622 262 L 578 238 Z" />
          </g>

          {/* Curved Delivery Arcs from India Hub */}
          {REGIONS.map((region) => {
            const isSelected = region.id === selectedId;
            const ctrlX = (INDIA_HUB.x + region.x) / 2;
            const ctrlY = Math.min(INDIA_HUB.y, region.y) - 62;
            const pathD = `M ${INDIA_HUB.x} ${INDIA_HUB.y} Q ${ctrlX} ${ctrlY} ${region.x} ${region.y}`;
            return (
              <g key={region.id}>
                <path
                  d={pathD}
                  fill="none"
                  stroke={isSelected ? 'url(#arcTeal)' : 'rgba(74,220,226,0.28)'}
                  strokeWidth={isSelected ? 2.6 : 1.4}
                  strokeDasharray={isSelected ? undefined : '4 4'}
                />
                <circle
                  r={isSelected ? 4 : 2.5}
                  fill={isSelected ? '#4ADCE2' : '#94A3B8'}
                >
                  <animateMotion
                    dur={isSelected ? '2.4s' : '4.5s'}
                    repeatCount="indefinite"
                    path={pathD}
                  />
                </circle>
              </g>
            );
          })}

          {/* Primary India Delivery Hub */}
          <circle cx={INDIA_HUB.x} cy={INDIA_HUB.y} r="36" fill="url(#indiaGlow)" />
          <circle
            cx={INDIA_HUB.x}
            cy={INDIA_HUB.y}
            r="9"
            fill="#040811"
            stroke="#4ADCE2"
            strokeWidth="2.5"
          />
          <circle cx={INDIA_HUB.x} cy={INDIA_HUB.y} r="3.5" fill="#4ADCE2" />
          <rect
            x={INDIA_HUB.x - 58}
            y={INDIA_HUB.y + 14}
            width="116"
            height="24"
            rx="12"
            fill="#081120"
            stroke="rgba(74,220,226,0.55)"
            strokeWidth="1"
          />
          <text
            x={INDIA_HUB.x}
            y={INDIA_HUB.y + 30}
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="10"
            fontWeight="700"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            INDIA HUB (HQ)
          </text>

          {/* Regional Client Nodes */}
          {REGIONS.map((region) => {
            const isSelected = region.id === selectedId;
            return (
              <g
                key={region.id}
                onClick={() => setSelectedId(region.id)}
                onMouseEnter={() => setSelectedId(region.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${region.label} delivery region`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(region.id);
                  }
                }}
              >
                <circle
                  cx={region.x}
                  cy={region.y}
                  r={isSelected ? 14 : 10}
                  fill={isSelected ? 'rgba(44,170,176,0.22)' : 'rgba(148,163,184,0.1)'}
                />
                <circle
                  cx={region.x}
                  cy={region.y}
                  r="5.5"
                  fill={isSelected ? '#4ADCE2' : '#CBD5E1'}
                  stroke="#040811"
                  strokeWidth="2"
                />
                <text
                  x={region.x}
                  y={region.y - 16}
                  textAnchor="middle"
                  fill={isSelected ? '#FFFFFF' : '#94A3B8'}
                  fontSize="11"
                  fontWeight={isSelected ? '700' : '600'}
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {region.label}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Region Telemetry Selector Bar */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {REGIONS.map((region) => {
            const active = region.id === activeRegion.id;
            return (
              <button
                key={region.id}
                type="button"
                onClick={() => setSelectedId(region.id)}
                className={`text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                  active
                    ? 'border-[#4ADCE2]/50 bg-[#2CAAB0]/12 shadow-[0_12px_30px_-14px_rgba(44,170,176,0.45)]'
                    : 'border-white/[0.07] bg-white/[0.02] hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-white">{region.label}</span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      active ? 'bg-[#4ADCE2]' : 'bg-slate-600'
                    }`}
                  />
                </div>
                <p className="mt-1 text-xs text-slate-400">{region.sub}</p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-[#4ADCE2]">
                  {region.timezoneOverlap}
                </p>
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-xl border border-white/[0.07] bg-[#060D1A]/80 px-4 py-3 text-xs text-slate-300 flex flex-wrap items-center justify-between gap-2">
          <span>
            <strong className="text-white">{activeRegion.label} Engagement Focus:</strong>{' '}
            {activeRegion.focus}
          </span>
          <span className="font-mono text-[11px] text-[#4ADCE2]">India Hub → {activeRegion.label}</span>
        </div>
      </div>
    </div>
  );
}
