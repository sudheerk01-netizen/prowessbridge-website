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
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#CBE2F6] bg-[#E8F4FD]/90 px-6 py-4">
        <div className="flex items-center gap-2.5">
          <Globe2 className="h-4 w-4 text-[#0E8A91]" />
          <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#1D3E5E]">
            Global Delivery Network • India Hub
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0284C7]/25 bg-white/85 px-3 py-1 font-mono text-[11px] font-semibold text-[#0E7490]">
          <Radio className="h-3 w-3" />
          24/7 Follow-the-Sun SLA
        </span>
      </div>

      <div className="relative bg-gradient-to-b from-[#F5FAFF] to-[#ECF6FE] p-4 sm:p-6">
        <svg
          viewBox="0 0 740 310"
          className="w-full h-auto select-none"
          role="img"
          aria-label="Global Delivery Network connecting India Hub to North America, Europe, Middle East, and Asia-Pacific"
        >
          <defs>
            <linearGradient id="arcTeal" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0284C7" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#0E8A91" stopOpacity="1" />
              <stop offset="100%" stopColor="#0284C7" stopOpacity="0.4" />
            </linearGradient>
            <radialGradient id="indiaGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0284C7" stopOpacity="0.3" />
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
              stroke="rgba(14,116,144,0.12)"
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
              stroke="rgba(14,116,144,0.12)"
              strokeDasharray="2 6"
            />
          ))}

          {/* Arctic Blue Continental Silhouettes */}
          <g fill="#D1E7F8" stroke="#9FC7E8" strokeWidth="1">
            <path d="M 74 74 L 188 64 L 228 96 L 204 152 L 154 166 L 114 140 Z" />
            <path d="M 192 184 L 238 192 L 252 246 L 220 284 L 194 248 Z" />
            <path d="M 314 70 L 392 66 L 414 108 L 368 128 L 320 116 Z" />
            <path d="M 326 138 L 414 134 L 444 168 L 408 242 L 352 246 L 322 184 Z" />
            <path d="M 424 72 L 598 76 L 622 152 L 548 186 L 486 206 L 456 164 L 424 134 Z" />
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
                  stroke={isSelected ? 'url(#arcTeal)' : 'rgba(2,132,199,0.34)'}
                  strokeWidth={isSelected ? 2.6 : 1.4}
                  strokeDasharray={isSelected ? undefined : '4 4'}
                />
                <circle r={isSelected ? 4 : 2.5} fill={isSelected ? '#0284C7' : '#6492B8'}>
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
            fill="#FFFFFF"
            stroke="#0284C7"
            strokeWidth="2.5"
          />
          <circle cx={INDIA_HUB.x} cy={INDIA_HUB.y} r="3.5" fill="#0E8A91" />
          <rect
            x={INDIA_HUB.x - 58}
            y={INDIA_HUB.y + 14}
            width="116"
            height="24"
            rx="12"
            fill="#0B2239"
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
                  fill={isSelected ? 'rgba(2,132,199,0.2)' : 'rgba(100,148,190,0.16)'}
                />
                <circle
                  cx={region.x}
                  cy={region.y}
                  r="5.5"
                  fill={isSelected ? '#0284C7' : '#587492'}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <text
                  x={region.x}
                  y={region.y - 16}
                  textAnchor="middle"
                  fill={isSelected ? '#0B2239' : '#466380'}
                  fontSize="11"
                  fontWeight={isSelected ? '800' : '600'}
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
                    ? 'border-[#0284C7]/55 bg-white shadow-[0_14px_30px_-16px_rgba(2,132,199,0.3)]'
                    : 'border-[#CBE2F6] bg-white/70 hover:bg-white hover:border-[#93C5E8]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#0B2239]">{region.label}</span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      active ? 'bg-[#0284C7]' : 'bg-[#B5D2EA]'
                    }`}
                  />
                </div>
                <p className="mt-1 text-xs text-[#4F6D8A]">{region.sub}</p>
                <p className="mt-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0E8A91]">
                  {region.timezoneOverlap}
                </p>
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-xl border border-[#CBE2F6] bg-white/85 px-4 py-3 text-xs text-[#33506D] flex flex-wrap items-center justify-between gap-2">
          <span>
            <strong className="text-[#0B2239]">{activeRegion.label} Engagement Focus:</strong>{' '}
            {activeRegion.focus}
          </span>
          <span className="font-mono text-[11px] font-semibold text-[#0E7490]">
            India Hub → {activeRegion.label}
          </span>
        </div>
      </div>
    </div>
  );
}
