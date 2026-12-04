import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  Cloud,
  Database,
  Layers,
  Radar,
  Users
} from 'lucide-react';
import { ARCHITECTURE_NODES, type TopologyNodeSpec } from '../data/siteData';

const NODE_POSITIONS: Record<TopologyNodeSpec['id'], { x: number; y: number }> = {
  sap: { x: 96, y: 72 },
  cloud: { x: 424, y: 72 },
  supply: { x: 96, y: 204 },
  procxel: { x: 424, y: 204 }
};

const HUB = { x: 260, y: 138 };

function getNodeIcon(id: TopologyNodeSpec['id']) {
  switch (id) {
    case 'sap':
      return Database;
    case 'cloud':
      return Cloud;
    case 'supply':
      return Radar;
    case 'procxel':
      return Users;
  }
}

export default function ArchitectureConsole() {
  const [activeId, setActiveId] = useState<TopologyNodeSpec['id']>('sap');
  const activeNode = ARCHITECTURE_NODES.find((n) => n.id === activeId) || ARCHITECTURE_NODES[0];
  const isRose = activeNode.accent === 'rose';

  return (
    <div className="glass-panel relative overflow-hidden rounded-3xl shadow-[0_28px_72px_-26px_rgba(11,55,98,0.22)]">
      {/* Subtle Ambient Glacial Glow */}
      <div
        className={`pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full blur-3xl transition-colors duration-500 ${
          isRose ? 'bg-[#E63973]/16' : 'bg-[#38BDF8]/22'
        }`}
      />

      {/* Console Top Chrome */}
      <div className="flex items-center justify-between border-b border-[#CBE2F6] bg-[#E8F4FD]/90 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span
              className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
                isRose ? 'bg-[#E63973]' : 'bg-[#0284C7]'
              }`}
            />
            <span
              className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                isRose ? 'bg-[#D42461]' : 'bg-[#0E8A91]'
              }`}
            />
          </span>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1D3E5E]">
            Enterprise Topology Console
          </span>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#BBD9F2] bg-white/85 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#355675]">
          <Activity className="h-3 w-3 text-[#0E8A91]" />
          {activeNode.protocol}
        </span>
      </div>

      {/* Interactive SVG Topology Canvas */}
      <div className="relative bg-gradient-to-b from-[#F5FAFF]/90 to-[#ECF6FE]/90 px-4 pt-5 pb-3 sm:px-6">
        <div className="relative mx-auto w-full max-w-[520px]">
          <svg
            viewBox="0 0 520 276"
            className="w-full h-auto select-none"
            role="img"
            aria-label="Interactive ProwessBridge Enterprise Architecture Topology"
          >
            <defs>
              <linearGradient id="tealFlow" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0284C7" stopOpacity="0.35" />
                <stop offset="50%" stopColor="#0E8A91" stopOpacity="1" />
                <stop offset="100%" stopColor="#0284C7" stopOpacity="0.35" />
              </linearGradient>
              <linearGradient id="roseFlow" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#E63973" stopOpacity="0.35" />
                <stop offset="50%" stopColor="#D42461" stopOpacity="1" />
                <stop offset="100%" stopColor="#E63973" stopOpacity="0.35" />
              </linearGradient>
              <radialGradient id="hubHalo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={isRose ? '#E63973' : '#0284C7'} stopOpacity="0.22" />
                <stop offset="100%" stopColor={isRose ? '#E63973' : '#0284C7'} stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Subtle Orbital Guide Ring */}
            <ellipse
              cx={HUB.x}
              cy={HUB.y}
              rx="185"
              ry="96"
              fill="none"
              stroke="rgba(14,116,144,0.18)"
              strokeDasharray="3 6"
            />

            {/* Data Flow Bezier Curves & Animated Packets */}
            {ARCHITECTURE_NODES.map((node) => {
              const pos = NODE_POSITIONS[node.id];
              const selected = node.id === activeId;
              const nodeRose = node.accent === 'rose';
              const midX = (pos.x + HUB.x) / 2;
              const pathD = `M ${pos.x} ${pos.y} Q ${midX} ${pos.y}, ${HUB.x} ${HUB.y}`;
              const strokeColor = selected
                ? nodeRose
                  ? 'url(#roseFlow)'
                  : 'url(#tealFlow)'
                : 'rgba(100,148,190,0.34)';

              return (
                <g key={node.id}>
                  <path
                    d={pathD}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth={selected ? 2.5 : 1.3}
                    className="transition-all duration-300"
                  />
                  {/* Traveling Data Packet */}
                  <circle
                    r={selected ? 4 : 2.4}
                    fill={nodeRose ? '#D42461' : '#0284C7'}
                    opacity={selected ? 1 : 0.55}
                  >
                    <animateMotion
                      dur={selected ? '2.1s' : '4.2s'}
                      repeatCount="indefinite"
                      path={pathD}
                    />
                  </circle>
                </g>
              );
            })}

            {/* Central Unified Governance Hub */}
            <circle cx={HUB.x} cy={HUB.y} r="58" fill="url(#hubHalo)" />
            <circle
              cx={HUB.x}
              cy={HUB.y}
              r="38"
              fill="#FFFFFF"
              stroke={isRose ? '#E63973' : '#0284C7'}
              strokeWidth="1.8"
            />
            <circle
              cx={HUB.x}
              cy={HUB.y}
              r="30"
              fill={isRose ? '#FFF1F6' : '#EBF6FE'}
              stroke={isRose ? 'rgba(230,57,115,0.22)' : 'rgba(2,132,199,0.2)'}
              strokeWidth="1"
            />
            <text
              x={HUB.x}
              y={HUB.y - 4}
              textAnchor="middle"
              fill="#0B2239"
              fontSize="10.5"
              fontWeight="800"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              UNIFIED
            </text>
            <text
              x={HUB.x}
              y={HUB.y + 10}
              textAnchor="middle"
              fill={isRose ? '#C8235D' : '#0E8A91'}
              fontSize="9"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              DELIVERY
            </text>

            {/* Interactive Clickable / Hoverable Outer Nodes */}
            {ARCHITECTURE_NODES.map((node) => {
              const pos = NODE_POSITIONS[node.id];
              const selected = node.id === activeId;
              const nodeRose = node.accent === 'rose';
              const accentHex = nodeRose ? '#D42461' : '#0E8A91';
              const fillBg = selected
                ? nodeRose
                  ? '#FFF0F6'
                  : '#E3F4FD'
                : '#FFFFFF';

              return (
                <g
                  key={node.id}
                  onClick={() => setActiveId(node.id)}
                  onMouseEnter={() => setActiveId(node.id)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${node.label}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveId(node.id);
                    }
                  }}
                >
                  <rect
                    x={pos.x - 76}
                    y={pos.y - 26}
                    width="152"
                    height="52"
                    rx="14"
                    fill={fillBg}
                    stroke={selected ? accentHex : '#B9D7F0'}
                    strokeWidth={selected ? 2 : 1.1}
                    className="transition-all duration-200"
                  />
                  <circle cx={pos.x - 58} cy={pos.y - 8} r="3.4" fill={accentHex} />
                  <text
                    x={pos.x - 49}
                    y={pos.y - 5}
                    fill={selected ? accentHex : '#587492'}
                    fontSize="8.5"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {node.code}
                  </text>
                  <text
                    x={pos.x - 60}
                    y={pos.y + 13}
                    fill="#0B2239"
                    fontSize="11.5"
                    fontWeight="800"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {node.shortLabel}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Accessible Quick-Select Pill Strip */}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5">
          {ARCHITECTURE_NODES.map((node) => {
            const Icon = getNodeIcon(node.id);
            const selected = node.id === activeId;
            const nodeRose = node.accent === 'rose';
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveId(node.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all cursor-pointer border ${
                  selected
                    ? nodeRose
                      ? 'bg-[#FFEAF2] text-[#B81D53] border-[#E63973]/45'
                      : 'bg-[#DCF1FC] text-[#0B2239] border-[#0284C7]/45'
                    : 'bg-white/80 text-[#466380] border-[#CBE2F6] hover:text-[#0B2239] hover:border-[#93C5E8]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {node.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Spec & KPI Readout Panel */}
      <div className="border-t border-[#CBE2F6] bg-white/92 p-5 sm:p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNode.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="space-y-4"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className={`font-mono text-[11px] font-bold uppercase tracking-[0.14em] ${
                      isRose ? 'text-[#C8235D]' : 'text-[#0E8A91]'
                    }`}
                  >
                    {activeNode.code} • LIVE SPECIFICATION
                  </span>
                </div>
                <h3 className="mt-1 text-lg font-extrabold text-[#0B2239]">{activeNode.label}</h3>
                <p className="mt-1 text-xs sm:text-sm text-[#466380] leading-relaxed">
                  {activeNode.tagline}
                </p>
              </div>
              <Link
                to={activeNode.route}
                className={`shrink-0 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                  isRose
                    ? 'bg-[#FFEAF2] text-[#C8235D] border border-[#E63973]/30 hover:bg-[#E63973] hover:text-white'
                    : 'bg-[#E1F4FC] text-[#0E7490] border border-[#0284C7]/30 hover:bg-[#0284C7] hover:text-white'
                }`}
              >
                Inspect
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {activeNode.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-[#D4E6F6] bg-[#F4FAFF] px-3.5 py-2.5"
                >
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#587492]">
                    {metric.label}
                  </div>
                  <div className="mt-1 text-xs font-bold text-[#0B2239]">{metric.value}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Layers className="h-3.5 w-3.5 text-[#587492]" />
              {activeNode.capabilities.map((cap) => (
                <span
                  key={cap}
                  className="rounded-md border border-[#CBE2F6] bg-[#EFF7FD] px-2.5 py-1 text-[11px] font-medium text-[#1F3F5E]"
                >
                  {cap}
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
