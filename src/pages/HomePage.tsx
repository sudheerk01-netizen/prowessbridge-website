import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cloud,
  Cpu,
  Database,
  Globe2,
  Layers,
  Radar,
  ShieldCheck,
  Sparkles,
  Users
} from 'lucide-react';
import ArchitectureConsole from '../components/ArchitectureConsole';
import SmartContactSection from '../components/SmartContactSection';
import { PLATFORM_MARQUEE, SIMULATED_CANDIDATES } from '../data/siteData';

const HERO_METRICS = [
  { value: '4', label: 'Core Solution Pillars' },
  { value: '360°', label: 'Full Lifecycle Support' },
  { value: 'India', label: 'Global Delivery Hub' },
  { value: '1', label: 'Accountable Partner' }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' as const } }
};

export default function HomePage() {
  const [miniCandIdx, setMiniCandIdx] = useState(0);
  const miniCand = SIMULATED_CANDIDATES[miniCandIdx];

  return (
    <div className="bg-[#EEF6FC] text-[#0B2239]">
      {/* SPLIT HERO SECTION — LUMINOUS ICE BLUE ATMOSPHERE */}
      <section className="bg-ice-hero relative overflow-hidden pt-14 pb-20 lg:pt-20 lg:pb-28">
        <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-70" />
        <div className="pointer-events-none absolute -top-28 -left-24 h-[28rem] w-[28rem] rounded-full bg-[#38BDF8]/22 blur-3xl animate-aurora" />
        <div className="pointer-events-none absolute top-32 -right-24 h-[26rem] w-[26rem] rounded-full bg-[#2CAAB0]/16 blur-3xl animate-aurora-delayed" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Value Proposition */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#B0D7F2] bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-[#0E7490] shadow-xs">
                <Globe2 className="h-3.5 w-3.5 text-[#0284C7]" />
                ProwessBridge Tech Pvt Ltd • India Global Delivery Hub
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.45rem] font-extrabold tracking-tight text-[#0B2239] leading-[1.08]">
                Bridging Technology with{' '}
                <span className="bg-gradient-to-r from-[#0C4A6E] via-[#0E8A91] to-[#0284C7] bg-clip-text text-transparent">
                  Domain Expertise.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#365472] leading-relaxed max-w-xl">
                Enterprise architect-led delivery across all SAP modules (ECC to S/4HANA &amp;
                BRIM), Salesforce &amp; custom CRM development, multi-tenant SaaS platforms, supply
                chain operations, and ProCXel IT &amp; Non-IT recruitment.
              </p>

              {/* Disciplined 1 Primary + 1 Quiet Secondary CTA */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0E7490] to-[#0284C7] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-8px_rgba(2,132,199,0.5)] transition-all hover:brightness-110"
                >
                  Start a Conversation
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-[#B8D7F0] bg-white/85 px-6 py-3.5 text-sm font-semibold text-[#0B2239] shadow-xs transition-colors hover:border-[#0284C7] hover:bg-white"
                >
                  Explore Capabilities
                  <ArrowRight className="h-4 w-4 text-[#0284C7]" />
                </Link>
              </div>

              {/* Compact Executive KPI Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#C5DFF3]">
                {HERO_METRICS.map((item) => (
                  <div key={item.label}>
                    <div className="font-heading text-2xl font-extrabold text-[#0B2239]">
                      {item.value}
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-[#4F6D8A]">{item.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Interactive Enterprise Architecture Topology Console */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <ArchitectureConsole />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SEAMLESS ENTERPRISE PLATFORM MARQUEE — GLACIAL RIBBON */}
      <section className="border-y border-[#C5DFF3] bg-[#E3F1FC] py-5 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-3 flex items-center justify-between">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#284E73]">
            Enterprise Ecosystem &amp; Cloud Platforms
          </span>
          <span className="hidden sm:inline font-mono text-[11px] text-[#4F6D8A]">
            Production-Proven Architectures
          </span>
        </div>
        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#E3F1FC] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#E3F1FC] to-transparent" />

          <div className="animate-marquee flex items-center gap-4">
            {[...PLATFORM_MARQUEE, ...PLATFORM_MARQUEE].map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="flex shrink-0 items-center gap-3 rounded-full border border-[#BEDAF1] bg-white/85 px-5 py-2.5 shadow-[0_6px_16px_-10px_rgba(11,45,82,0.16)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#0284C7]" />
                <span className="text-sm font-bold text-[#0B2239] whitespace-nowrap">
                  {item.name}
                </span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#4F6D8A] whitespace-nowrap">
                  {item.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SNOW-ICE EDITORIAL SECTION — ASYMMETRIC BENTO CAPABILITIES */}
      <section className="relative bg-[#F6FAFF] text-[#0B2239] py-24">
        <div className="pointer-events-none absolute inset-0 bg-editorial-grid" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#0E8A91]">
                Core Capabilities
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2239] leading-tight">
                A technology partner built around measurable business outcomes.
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm sm:text-base text-[#466380] leading-relaxed">
                ProwessBridge combines India-based global delivery agility with deep functional
                consulting across SAP S/4HANA, multi-cloud engineering, supply chain execution, and
                ProCXel recruitment.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E7490] hover:text-[#0B2239] transition-colors"
              >
                Discover Our Story &amp; Governance
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Asymmetric Bento Grid — Unified Frosted White Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12"
          >
            {/* Card 1: SAP S/4HANA & BRIM (Wide 7-col) */}
            <motion.article
              variants={cardVariants}
              className="group relative lg:col-span-7 overflow-hidden rounded-3xl border border-[#CBE2F6] bg-white p-7 sm:p-8 shadow-[0_14px_40px_-24px_rgba(11,45,82,0.18)] transition-all duration-300 hover:border-[#0284C7]/60 hover:shadow-[0_24px_56px_-24px_rgba(2,132,199,0.24)]"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#E3F4FD] border border-[#BDE0F7] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0E7490]">
                  <Database className="h-3.5 w-3.5" />
                  01 • ERP Suite
                </span>
                <Link
                  to="/services#sap"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#466380] group-hover:text-[#0E7490] transition-colors"
                >
                  Explore SAP
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <h3 className="mt-5 text-2xl font-extrabold text-[#0B2239]">
                All SAP Modules — ECC to S/4HANA &amp; BRIM
              </h3>
              <p className="mt-2.5 text-sm text-[#466380] leading-relaxed max-w-xl">
                Principal architect-led ECC 6.0 to S/4HANA migrations (Greenfield, Brownfield, SDT),
                RISE with SAP, Clean Core BTP extensions, BRIM billing, and 24/7 SLA-backed AMS.
              </p>

              <div className="mt-6 rounded-2xl border border-[#D4E6F6] bg-[#F2F9FF] p-4">
                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#587492] mb-3">
                  <span>Complete ECC → S/4HANA Module Coverage</span>
                  <span className="text-[#0E8A91] font-bold">Clean Core Ready</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    'FI / CO / TRM • Finance',
                    'SD & BRIM • O2C / FI-CA',
                    'MM & Ariba • P2P',
                    'PP / PM / QM • Ops',
                    'WM / EWM / TM / IBP',
                    'HCM • ABAP • BTP • Basis'
                  ].map((mod) => (
                    <div
                      key={mod}
                      className="rounded-xl border border-[#D4E6F6] bg-white px-3 py-2 text-xs font-semibold text-[#1D3E5E]"
                    >
                      {mod}
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>

            {/* Card 2: Salesforce, CRM & Multi-Tenant SaaS (5-col) */}
            <motion.article
              variants={cardVariants}
              className="group relative lg:col-span-5 overflow-hidden rounded-3xl border border-[#CBE2F6] bg-white p-7 sm:p-8 shadow-[0_14px_40px_-24px_rgba(11,45,82,0.18)] transition-all duration-300 hover:border-[#0284C7]/60 hover:shadow-[0_24px_56px_-24px_rgba(2,132,199,0.24)]"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#E3F4FD] border border-[#BDE0F7] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0E7490]">
                  <Cloud className="h-3.5 w-3.5" />
                  02 • CRM, SaaS &amp; Cloud
                </span>
                <Link
                  to="/services#tech"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#466380] group-hover:text-[#0E7490] transition-colors"
                >
                  Explore CRM &amp; SaaS
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <h3 className="mt-5 text-2xl font-extrabold text-[#0B2239]">
                Salesforce, CRM &amp; SaaS Engineering
              </h3>
              <p className="mt-2.5 text-sm text-[#466380] leading-relaxed">
                Salesforce Sales/Service/CPQ architecture, custom Apex/LWC CRM development,
                MuleSoft SAP–CRM integration, and multi-tenant cloud SaaS platforms.
              </p>

              <div className="mt-6 rounded-2xl border border-[#D4E6F6] bg-[#F2F9FF] p-4 space-y-2.5">
                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#587492]">
                  <span>Enterprise Architecture Mesh</span>
                  <span className="text-emerald-600 font-bold">API-First</span>
                </div>
                {[
                  { stage: 'Salesforce Clouds (Apex / LWC / CPQ)', status: 'Architected' },
                  { stage: 'SAP S/4HANA ↔ CRM Sync (MuleSoft)', status: 'Real-Time' },
                  { stage: 'Multi-Tenant SaaS (AWS / Azure / K8s)', status: 'Scalable' }
                ].map((row) => (
                  <div
                    key={row.stage}
                    className="flex items-center justify-between rounded-xl border border-[#D4E6F6] bg-white px-3 py-2 text-xs"
                  >
                    <span className="font-semibold text-[#1D3E5E]">{row.stage}</span>
                    <span className="font-mono text-[11px] font-bold text-[#0E8A91]">
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </motion.article>

            {/* Card 3: Supply Chain & Control Tower (5-col) */}
            <motion.article
              variants={cardVariants}
              className="group relative lg:col-span-5 overflow-hidden rounded-3xl border border-[#CBE2F6] bg-white p-7 sm:p-8 shadow-[0_14px_40px_-24px_rgba(11,45,82,0.18)] transition-all duration-300 hover:border-[#0284C7]/60 hover:shadow-[0_24px_56px_-24px_rgba(2,132,199,0.24)]"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#E3F4FD] border border-[#BDE0F7] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0E7490]">
                  <Radar className="h-3.5 w-3.5" />
                  03 • Logistics &amp; Planning
                </span>
                <Link
                  to="/services#supply-chain"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#466380] group-hover:text-[#0E7490] transition-colors"
                >
                  Explore Ops
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <h3 className="mt-5 text-2xl font-extrabold text-[#0B2239]">
                Supply Chain Control Tower
              </h3>
              <p className="mt-2.5 text-sm text-[#466380] leading-relaxed">
                Statistical S&amp;OP demand planning, automated three-way Procure-to-Pay (P2P),
                dynamic warehouse slotting, and real-time freight telemetry.
              </p>

              <div className="mt-6 rounded-2xl border border-[#D4E6F6] bg-[#F2F9FF] p-4 space-y-3">
                {[
                  { label: 'Forecast Precision (S&OP)', pct: 94 },
                  { label: 'Automated 3-Way P2P Match', pct: 98 },
                  { label: 'On-Time Fulfillment Telemetry', pct: 96 }
                ].map((bar) => (
                  <div key={bar.label} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold text-[#1D3E5E]">
                      <span>{bar.label}</span>
                      <span className="font-mono font-bold text-[#0E7490]">{bar.pct}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#D8EBF9] overflow-hidden">
                      <div
                        style={{ width: `${bar.pct}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-[#0E8A91] to-[#0284C7]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.article>

            {/* Card 4: ProCXel Talent & Offshore Pods (Wide 7-col, Rose Accent) */}
            <motion.article
              variants={cardVariants}
              className="group relative lg:col-span-7 overflow-hidden rounded-3xl border border-[#CBE2F6] bg-white p-7 sm:p-8 shadow-[0_14px_40px_-24px_rgba(11,45,82,0.18)] transition-all duration-300 hover:border-[#E63973]/55 hover:shadow-[0_24px_56px_-24px_rgba(230,57,115,0.2)]"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF0F6] border border-[#FBC7DA] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#C8235D]">
                  <Users className="h-3.5 w-3.5" />
                  04 • Recruitment Brand
                </span>
                <Link
                  to="/procxel"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#466380] group-hover:text-[#C8235D] transition-colors"
                >
                  Explore ProCXel
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <h3 className="mt-5 text-2xl font-extrabold text-[#0B2239]">
                ProCXel Recruitment &amp; Dedicated Pods
              </h3>
              <p className="mt-2.5 text-sm text-[#466380] leading-relaxed max-w-xl">
                Specialized recruitment consultancy across 7 core enterprise sectors—staffing lateral
                specialists, executive leaders, and turnkey offshore pods powered by our ProCXel AI
                Screener ATS.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { title: '7 Core Sectors', sub: 'IT, SAP, BFSI/GCC, Industrial & more' },
                  { title: 'AI Screener ATS', sub: 'Semantic JD matching & skill heatmaps' },
                  { title: 'Flexible Models', sub: 'Permanent, C2H & India Offshore Pods' }
                ].map((stat) => (
                  <div
                    key={stat.title}
                    className="rounded-2xl border border-[#D4E6F6] bg-[#F2F9FF] p-4"
                  >
                    <div className="text-sm font-bold text-[#0B2239]">{stat.title}</div>
                    <p className="mt-1 text-xs text-[#466380]">{stat.sub}</p>
                  </div>
                ))}
              </div>
            </motion.article>
          </motion.div>
        </div>
      </section>

      {/* PROCXEL TALENT SPOTLIGHT — FROSTED ICE BLUE WITH ROSE ACCENT */}
      <section className="relative overflow-hidden border-t border-[#C5DFF3] bg-gradient-to-b from-[#E5F2FC] to-[#EEF6FC] py-24">
        <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#E63973]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FBC7DA] bg-white/85 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#C8235D]">
                <Sparkles className="h-3.5 w-3.5" />
                ProCXel by ProwessBridge Tech
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2239] leading-tight">
                Specialist talent vetted by domain architects and AI precision.
              </h2>

              <p className="text-base text-[#365472] leading-relaxed">
                From SAP S/4HANA &amp; BRIM leads to cloud-native engineers and BFSI Global Capability
                Center teams, ProCXel accelerates hiring with structured competency scoring.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-medium text-[#1D3E5E]">
                {[
                  'IT & Multi-Cloud Engineering',
                  'SAP Certified S/4HANA & BRIM',
                  'Manufacturing & Supply Chain',
                  'AI Screener Candidate Ranking'
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D42461]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/procxel"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E63973] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(230,57,115,0.5)] hover:bg-[#D42461] transition-colors"
                >
                  Explore ProCXel Practice
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/careers"
                  className="inline-flex items-center gap-2 rounded-full border border-[#B8D7F0] bg-white/85 px-5 py-3 text-sm font-semibold text-[#0B2239] hover:border-[#0284C7] hover:bg-white transition-colors"
                >
                  View Urgent SAP Openings
                </Link>
              </div>
            </div>

            {/* Interactive Mini AI Screener Preview Card */}
            <div className="lg:col-span-6">
              <div className="glass-panel rounded-3xl p-6 sm:p-7 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#CBE2F6] pb-4">
                  <div className="flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-[#D42461]" />
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1D3E5E]">
                      ProCXel Screener AI • Quick Preview
                    </span>
                  </div>
                  <Link
                    to="/procxel#screener-demo"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#C8235D] hover:text-[#0B2239] transition-colors"
                  >
                    Full Simulator
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                {/* Role Switcher */}
                <div className="flex flex-wrap gap-2">
                  {SIMULATED_CANDIDATES.map((cand, idx) => (
                    <button
                      key={cand.id}
                      type="button"
                      onClick={() => setMiniCandIdx(idx)}
                      className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer border ${
                        idx === miniCandIdx
                          ? 'border-[#E63973]/45 bg-[#FFF0F6] text-[#B81D53]'
                          : 'border-[#CBE2F6] bg-white text-[#466380] hover:text-[#0B2239]'
                      }`}
                    >
                      {cand.tabLabel}
                    </button>
                  ))}
                </div>

                {/* Mini Score Display */}
                <div className="rounded-2xl border border-[#CBE2F6] bg-[#F4FAFF] p-5 space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="text-base font-extrabold text-[#0B2239]">{miniCand.name}</div>
                      <div className="text-xs text-[#C8235D] font-semibold">{miniCand.role}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-heading text-3xl font-extrabold text-[#0B2239]">
                        {miniCand.score}%
                      </div>
                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                        {miniCand.verdict}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {miniCand.skills.slice(0, 3).map((sk) => (
                      <div key={sk.label} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="font-medium text-[#1D3E5E]">{sk.label}</span>
                          <span className="font-mono font-bold text-[#C8235D]">{sk.score}%</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-[#DCECF8] overflow-hidden">
                          <motion.div
                            key={`${miniCand.id}-${sk.label}`}
                            initial={{ width: 0 }}
                            animate={{ width: `${sk.score}%` }}
                            transition={{ duration: 0.45 }}
                            className="h-full rounded-full bg-gradient-to-r from-[#D42461] to-[#0284C7]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#D4E6F6] text-[11px] text-[#4F6D8A]">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#0E8A91]" />
                      {miniCand.matchedChips.length} verified skills matched
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[#587492]">
                      <Layers className="h-3 w-3" />
                      Semantic ATS
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SMART CONTACT SECTION */}
      <SmartContactSection />
    </div>
  );
}
