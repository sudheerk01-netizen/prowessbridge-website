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
    <div className="glass-panel relative overflow-hidden rounded-3xl shadow-[0_32px_90px_-30px_rgba(0,0,0,0.9)]">
      {/* Subtle Ambient Accent Glow */}
      <div
        className={`pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full blur-3xl transition-colors duration-500 ${
          isRose ? 'bg-[#E63973]/18' : 'bg-[#2CAAB0]/18'
        }`}
      />

      {/* Console Top Chrome */}
      <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#060D1A]/90 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span
              className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
                isRose ? 'bg-[#FF5E95]' : 'bg-[#4ADCE2]'
              }`}
            />
            <span
              className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                isRose ? 'bg-[#E63973]' : 'bg-[#2CAAB0]'
              }`}
            />
          </span>
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-slate-300">
            Enterprise Topology Console
          </span>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-slate-400">
          <Activity className="h-3 w-3 text-[#4ADCE2]" />
          {activeNode.protocol}
        </span>
      </div>

      {/* Interactive SVG Topology Canvas */}
      <div className="relative px-4 pt-5 pb-3 sm:px-6">
        <div className="relative mx-auto w-full max-w-[520px]">
          <svg
            viewBox="0 0 520 276"
            className="w-full h-auto select-none"
            role="img"
            aria-label="Interactive ProwessBridge Enterprise Architecture Topology"
          >
            <defs>
              <linearGradient id="tealFlow" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#2CAAB0" stopOpacity="0.25" />
                <stop offset="50%" stopColor="#4ADCE2" stopOpacity="1" />
                <stop offset="100%" stopColor="#2CAAB0" stopOpacity="0.25" />
              </linearGradient>
              <linearGradient id="roseFlow" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#E63973" stopOpacity="0.25" />
                <stop offset="50%" stopColor="#FF5E95" stopOpacity="1" />
                <stop offset="100%" stopColor="#E63973" stopOpacity="0.25" />
              </linearGradient>
              <radialGradient id="hubHalo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={isRose ? '#E63973' : '#2CAAB0'} stopOpacity="0.34" />
                <stop offset="100%" stopColor={isRose ? '#E63973' : '#2CAAB0'} stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Subtle Orbital Guide Ring */}
            <ellipse
              cx={HUB.x}
              cy={HUB.y}
              rx="185"
              ry="96"
              fill="none"
              stroke="rgba(148,163,184,0.1)"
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
                : 'rgba(148,163,184,0.22)';

              return (
                <g key={node.id}>
                  <path
                    d={pathD}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth={selected ? 2.4 : 1.25}
                    className="transition-all duration-300"
                  />
                  {/* Traveling Data Packet */}
                  <circle
                    r={selected ? 3.8 : 2.2}
                    fill={nodeRose ? '#FF5E95' : '#4ADCE2'}
                    opacity={selected ? 1 : 0.45}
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
              fill="#081120"
              stroke={isRose ? 'rgba(255,94,149,0.55)' : 'rgba(74,220,226,0.55)'}
              strokeWidth="1.5"
            />
            <circle
              cx={HUB.x}
              cy={HUB.y}
              r="30"
              fill="rgba(255,255,255,0.03)"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="1"
            />
            <text
              x={HUB.x}
              y={HUB.y - 4}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              UNIFIED
            </text>
            <text
              x={HUB.x}
              y={HUB.y + 10}
              textAnchor="middle"
              fill={isRose ? '#FF5E95' : '#4ADCE2'}
              fontSize="9"
              fontWeight="600"
              fontFamily="JetBrains Mono, monospace"
            >
              DELIVERY
            </text>

            {/* Interactive Clickable / Hoverable Outer Nodes */}
            {ARCHITECTURE_NODES.map((node) => {
              const pos = NODE_POSITIONS[node.id];
              const selected = node.id === activeId;
              const nodeRose = node.accent === 'rose';
              const accentHex = nodeRose ? '#FF5E95' : '#4ADCE2';
              const fillBg = selected
                ? nodeRose
                  ? 'rgba(230,57,115,0.16)'
                  : 'rgba(44,170,176,0.16)'
                : 'rgba(8,17,32,0.94)';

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
                    stroke={selected ? accentHex : 'rgba(148,163,184,0.22)'}
                    strokeWidth={selected ? 1.8 : 1}
                    className="transition-all duration-200"
                  />
                  <circle cx={pos.x - 58} cy={pos.y - 8} r="3.2" fill={accentHex} />
                  <text
                    x={pos.x - 49}
                    y={pos.y - 5}
                    fill={selected ? accentHex : '#94A3B8'}
                    fontSize="8.5"
                    fontWeight="600"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {node.code}
                  </text>
                  <text
                    x={pos.x - 60}
                    y={pos.y + 13}
                    fill="#F8FAFC"
                    fontSize="11.5"
                    fontWeight="700"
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
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-all cursor-pointer ${
                  selected
                    ? nodeRose
                      ? 'bg-[#E63973]/20 text-white border border-[#FF5E95]/50'
                      : 'bg-[#2CAAB0]/20 text-white border border-[#4ADCE2]/50'
                    : 'bg-white/[0.03] text-slate-400 border border-white/[0.07] hover:text-slate-200'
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
      <div className="border-t border-white/[0.08] bg-[#060D1A]/85 p-5 sm:p-6">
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
                    className={`font-mono text-[11px] font-semibold uppercase tracking-[0.14em] ${
                      isRose ? 'text-[#FF5E95]' : 'text-[#4ADCE2]'
                    }`}
                  >
                    {activeNode.code} • LIVE SPECIFICATION
                  </span>
                </div>
                <h3 className="mt-1 text-lg font-bold text-white">{activeNode.label}</h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {activeNode.tagline}
                </p>
              </div>
              <Link
                to={activeNode.route}
                className={`shrink-0 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                  isRose
                    ? 'bg-[#E63973]/18 text-[#FF5E95] border border-[#FF5E95]/30 hover:bg-[#E63973]/30'
                    : 'bg-[#2CAAB0]/18 text-[#4ADCE2] border border-[#4ADCE2]/30 hover:bg-[#2CAAB0]/30'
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
                  className="rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-2.5"
                >
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                    {metric.label}
                  </div>
                  <div className="mt-1 text-xs font-semibold text-slate-100">{metric.value}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Layers className="h-3.5 w-3.5 text-slate-500" />
              {activeNode.capabilities.map((cap) => (
                <span
                  key={cap}
                  className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-slate-300"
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
