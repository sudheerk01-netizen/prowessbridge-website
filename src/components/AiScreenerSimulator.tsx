import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Cpu,
  Sparkles,
  UserCheck
} from 'lucide-react';
import { SIMULATED_CANDIDATES, type SimulatedCandidate } from '../data/siteData';

const RING_RADIUS = 56;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function AiScreenerSimulator() {
  const [selectedId, setSelectedId] = useState<SimulatedCandidate['id']>('sap');
  const candidate =
    SIMULATED_CANDIDATES.find((c) => c.id === selectedId) || SIMULATED_CANDIDATES[0];

  const strokeOffset = RING_CIRCUMFERENCE * (1 - candidate.score / 100);

  return (
    <div
      id="screener-demo"
      className="glass-panel relative overflow-hidden rounded-3xl shadow-[0_28px_72px_-26px_rgba(11,55,98,0.18)]"
    >
      <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#E63973]/12 blur-3xl" />

      {/* Top Simulator Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#CBE2F6] bg-[#E8F4FD]/90 px-6 py-4">
        <div className="flex items-center gap-2.5">
          <Cpu className="h-4 w-4 text-[#D42461]" />
          <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#1D3E5E]">
            Interactive AI Screener Simulator
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E63973]/25 bg-white/85 px-3 py-1 font-mono text-[11px] font-semibold text-[#C8235D]">
          <Sparkles className="h-3 w-3" />
          Live Semantic Match Engine
        </span>
      </div>

      {/* Candidate Switcher Pills */}
      <div className="border-b border-[#D4E6F6] bg-[#F3F9FF]/90 px-6 py-4">
        <p className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#587492]">
          Select Sample Candidate Profile
        </p>
        <div className="flex flex-wrap gap-2">
          {SIMULATED_CANDIDATES.map((item) => {
            const active = item.id === candidate.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`relative rounded-xl px-4 py-2.5 text-left transition-all cursor-pointer border ${
                  active
                    ? 'border-[#E63973]/45 bg-[#FFF0F6] text-[#0B2239] shadow-[0_10px_24px_-12px_rgba(230,57,115,0.35)]'
                    : 'border-[#CBE2F6] bg-white text-[#33506D] hover:border-[#93C5E8] hover:text-[#0B2239]'
                }`}
              >
                <div className="text-xs font-bold">{item.name}</div>
                <div className={`text-[11px] ${active ? 'text-[#C8235D] font-medium' : 'text-[#587492]'}`}>
                  {item.tabLabel}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Evaluation Body */}
      <div className="bg-white/92 p-6 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={candidate.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24 }}
            className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start"
          >
            {/* Left Ring + Candidate Identity */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-5">
                <div className="relative h-32 w-32 shrink-0">
                  <svg className="h-32 w-32 -rotate-90" viewBox="0 0 132 132">
                    <defs>
                      <linearGradient id="procxelRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#D42461" />
                        <stop offset="55%" stopColor="#E63973" />
                        <stop offset="100%" stopColor="#0284C7" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="66"
                      cy="66"
                      r={RING_RADIUS}
                      fill="none"
                      stroke="#DCECF8"
                      strokeWidth="10"
                    />
                    <motion.circle
                      cx="66"
                      cy="66"
                      r={RING_RADIUS}
                      fill="none"
                      stroke="url(#procxelRingGrad)"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray={RING_CIRCUMFERENCE}
                      initial={{ strokeDashoffset: RING_CIRCUMFERENCE }}
                      animate={{ strokeDashoffset: strokeOffset }}
                      transition={{ duration: 0.7, ease: 'easeOut' }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-heading text-2xl font-extrabold text-[#0B2239]">
                      {candidate.score}%
                    </span>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#587492]">
                      Match
                    </span>
                  </div>
                </div>

                <div className="min-w-0 space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                    <UserCheck className="h-3 w-3" />
                    {candidate.verdict}
                  </span>
                  <h4 className="text-xl font-extrabold text-[#0B2239] leading-tight">
                    {candidate.name}
                  </h4>
                  <p className="text-xs font-semibold text-[#C8235D]">{candidate.role}</p>
                  <p className="font-mono text-[11px] text-[#587492]">{candidate.experience}</p>
                </div>
              </div>

              <p className="text-sm text-[#33506D] leading-relaxed rounded-2xl border border-[#D4E6F6] bg-[#F4FAFF] p-4">
                {candidate.summary}
              </p>

              {/* Matched & Gap Chips */}
              <div className="space-y-3">
                <div>
                  <div className="mb-2 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Verified Matched Competencies ({candidate.matchedChips.length})
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {candidate.matchedChips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-700">
                    <AlertCircle className="h-3.5 w-3.5" />
                    Identified Skill Gaps ({candidate.gapChips.length})
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {candidate.gapChips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right 4 Dynamic Weighted Competency Bars */}
            <div className="lg:col-span-7 rounded-2xl border border-[#CBE2F6] bg-[#F4FAFF] p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-[#D4E6F6] pb-3">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#1D3E5E]">
                  Weighted JD Competency Matrix
                </span>
                <span className="font-mono text-[11px] text-[#587492]">4 Core Dimensions</span>
              </div>

              <div className="space-y-4">
                {candidate.skills.map((skill, idx) => (
                  <div key={skill.label} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-4 text-xs sm:text-sm">
                      <span className="font-semibold text-[#1B3A57]">{skill.label}</span>
                      <span className="font-mono font-bold text-[#C8235D]">{skill.score}%</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#DCECF8]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.score}%` }}
                        transition={{ duration: 0.55, delay: idx * 0.06, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-to-r from-[#D42461] via-[#E63973] to-[#0284C7]"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-[#D4E6F6] flex flex-wrap items-center justify-between gap-2 text-xs text-[#4F6D8A]">
                <span>AI Parsing + Semantic JD Alignment + Recruiter Calibration</span>
                <span className="font-mono text-[11px] font-semibold text-[#0E7490]">
                  Latency &lt; 1.2s
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
