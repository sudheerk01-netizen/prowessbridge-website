import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  Factory,
  HeartPulse,
  Landmark,
  Lock,
  Mail,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  Users
} from 'lucide-react';
import AiScreenerSimulator from '../components/AiScreenerSimulator';
import {
  ENGAGEMENT_COMPARISON_ROWS,
  HIRE_BY_TECH_CATEGORIES,
  OWNERSHIP_SPLIT,
  PRE_SEARCH_CHECKLIST,
  PROCXEL_SECTORS,
  PROCXEL_STAFFING_MODELS
} from '../data/siteData';

const SECTOR_ICONS = [Cpu, Building2, Factory, Truck, ShoppingBag, HeartPulse, Landmark];

export default function ProcxelPage() {
  const [selectedTechCat, setSelectedTechCat] = useState<string>(HIRE_BY_TECH_CATEGORIES[0].id);
  const activeTechCategory =
    HIRE_BY_TECH_CATEGORIES.find((cat) => cat.id === selectedTechCat) || HIRE_BY_TECH_CATEGORIES[0];
  return (
    <div className="bg-[#EEF6FC] text-[#0B2239]">
      {/* HERO */}
      <section className="bg-ice-hero relative overflow-hidden border-b border-[#C5DFF3] pt-14 pb-20">
        <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-65" />
        <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#E63973]/12 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 font-mono text-xs text-[#4F6D8A]">
            <Link to="/" className="hover:text-[#C8235D] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#C8235D]">ProCXel Recruitment</span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FBC7DA] bg-white/85 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#C8235D] shadow-xs">
                <Sparkles className="h-3.5 w-3.5" />
                ProCXel by ProwessBridge Tech
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0B2239] leading-tight">
                Workforce Solutions Built for{' '}
                <span className="bg-gradient-to-r from-[#C8235D] via-[#E63973] to-[#0284C7] bg-clip-text text-transparent">
                  Speed &amp; Quality.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-[#365472] leading-relaxed max-w-2xl">
                ProCXel is the specialized recruitment and staffing consultancy of ProwessBridge
                Tech—connecting high-growth enterprises with certified IT, SAP, engineering, and
                leadership talent across global markets.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <Link
                to="/#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#E63973] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(230,57,115,0.5)] hover:bg-[#D42461] transition-colors"
              >
                Hire with ProCXel
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href="#screener-demo"
                className="inline-flex items-center gap-2 rounded-full border border-[#B8D7F0] bg-white/85 px-5 py-3.5 text-sm font-semibold text-[#0B2239] hover:border-[#E63973]/50 hover:bg-white transition-colors"
              >
                Try AI Screener
              </a>
            </div>
          </div>

          {/* Staffing Models & Precision Matching Pair */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="glass-panel lg:col-span-7 rounded-3xl p-7 sm:p-8 space-y-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FBC7DA] bg-[#FFF0F6] text-[#C8235D]">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C8235D]">
                    Flexible Engagement Models
                  </span>
                  <h2 className="text-xl font-extrabold text-[#0B2239]">
                    Workforce &amp; Staffing Solutions
                  </h2>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {PROCXEL_STAFFING_MODELS.map((model) => (
                  <div
                    key={model}
                    className="flex items-center gap-2.5 rounded-xl border border-[#D4E6F6] bg-[#F4FAFF] px-4 py-3 text-sm font-medium text-[#1D3E5E]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D42461]" />
                    <span>{model}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-panel lg:col-span-5 rounded-3xl p-7 sm:p-8 flex flex-col justify-between space-y-5 border-t-4 border-t-[#E63973]">
              <div className="space-y-3">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C8235D]">
                  Why ProCXel
                </span>
                <h2 className="text-2xl font-extrabold text-[#0B2239]">
                  Precision Matching &amp; Rapid Turnaround
                </h2>
                <p className="text-sm text-[#365472] leading-relaxed">
                  We combine an extensive pre-vetted candidate network with hands-on domain
                  screening by practicing architects. Hiring managers receive calibrated shortlists
                  aligned with technical depth, compensation bands, and culture fit within days.
                </p>
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-mono text-[#4F6D8A]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#0B2239]">
                  <ShieldCheck className="h-4 w-4 text-[#0E8A91]" />
                  Architect-Vetted Shortlists
                </span>
                <span>•</span>
                <span className="font-semibold text-[#C8235D]">info@procxel.com</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7-SECTOR RECRUITMENT PRACTICE GRID — SNOW-ICE CANVAS (FULLY RESPONSIVE) */}
      <section id="sectors" className="relative bg-[#F6FAFF] py-24">
        <div className="pointer-events-none absolute inset-0 bg-editorial-grid" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#C8235D]">
              Domain Recruitment Practice
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2239]">
              7 Core Industries We Staff For
            </h2>
            <p className="text-sm sm:text-base text-[#466380]">
              Dedicated specialist desks placing verified functional, technical, and executive
              talent across mission-critical sectors.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROCXEL_SECTORS.map((sector, idx) => {
              const Icon = SECTOR_ICONS[idx % SECTOR_ICONS.length];
              const isFeatured = Boolean(sector.featured);

              return (
                <motion.article
                  key={sector.code}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.24) }}
                  className={`rounded-3xl border border-[#CBE2F6] bg-white p-7 shadow-[0_12px_34px_-22px_rgba(11,45,82,0.18)] transition-colors hover:border-[#E63973]/50 ${
                    isFeatured ? 'md:col-span-2 lg:col-span-3' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C8235D]">
                      {sector.code}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF0F6] text-[#C8235D]">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <h3 className="mt-4 text-xl font-extrabold text-[#0B2239]">{sector.title}</h3>
                  <p className="mt-2 text-sm text-[#466380] leading-relaxed max-w-3xl">
                    {sector.summary}
                  </p>

                  <ul
                    className={`mt-5 gap-2.5 text-sm text-[#284766] ${
                      isFeatured
                        ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                        : 'space-y-2'
                    }`}
                  >
                    {sector.roles.map((role) => (
                      <li key={role} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E63973]" />
                        <span>{role}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* INTERACTIVE AI SCREENER SIMULATOR */}
      <section className="border-t border-[#C5DFF3] bg-[#E8F4FD] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#C8235D]">
              Talent Tech Innovation
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2239]">
              ProCXel Screener AI (ATS)
            </h2>
            <p className="text-sm sm:text-base text-[#466380] leading-relaxed">
              Our proprietary candidate intelligence engine parses resumes, evaluates semantic JD
              alignment, flags skill gaps, and generates ranked shortlists in minutes. Explore live
              simulated scoring across three practice domains below.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {[
                'AI Resume Parsing',
                'JD Semantic Matching',
                'Weighted Skill Scoring',
                'Skill Gap Heatmaps',
                'Automated Ranking Reports'
              ].map((cap) => (
                <span
                  key={cap}
                  className="rounded-full border border-[#BDD9F0] bg-white/85 px-3 py-1 text-xs font-semibold text-[#1D3E5E]"
                >
                  {cap}
                </span>
              ))}
            </div>
          </div>

          <AiScreenerSimulator />

          {/* Clean Compact Internal HR & Directors Portal Handoff */}
          <div className="rounded-2xl border border-[#BDD9F0] bg-white/85 p-5 sm:p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 shadow-xs">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#CBE2F6] bg-[#EFF7FD] text-[#33506D]">
                <Lock className="h-4 w-4" />
              </div>
              <div>
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#587492]">
                  Restricted Internal Access • HR &amp; Directors Only
                </div>
                <p className="mt-0.5 text-sm text-[#365472]">
                  Authorized ProwessBridge &amp; ProCXel staff can access batch CV screening and
                  workforce publishing tools via our separate internal portals.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                to="/ats"
                className="inline-flex items-center gap-2 rounded-xl border border-[#0284C7]/35 bg-[#E3F4FD] px-4 py-2.5 text-xs font-semibold text-[#0E7490] hover:bg-[#0284C7] hover:text-white transition-colors"
              >
                <ShieldCheck className="h-4 w-4" />
                Open Internal ATS Console
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href="https://hrms.procxel.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E63973]/30 bg-[#FFF0F6] px-4 py-2.5 text-xs font-semibold text-[#C8235D] hover:bg-[#E63973] hover:text-white transition-colors"
              >
                ProCXel HRMS Portal
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE HIRE BY TECHNOLOGY & ROLE EXPLORER */}
      <section id="hire-by-tech" className="border-t border-[#C5DFF3] bg-[#F6FAFF] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#0E8A91]">
                Role-Based Specialist Sourcing
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2239]">
                Hire Specialists by Technology &amp; Role
              </h2>
              <p className="text-sm sm:text-base text-[#466380] leading-relaxed">
                Explore pre-calibrated specialist role families across SAP, AI/Data, Web, Mobile,
                Salesforce/Cloud, and Non-IT domain leadership. Select a stack to inspect core
                screening depth or brief a mandate directly.
              </p>
            </div>
            <Link
              to="/#contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#0E7490] to-[#0284C7] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(2,132,199,0.45)] hover:brightness-110 transition-all"
            >
              Brief a Role Now
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Interactive Category Filter Pills */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Technology and Role Categories"
          >
            {HIRE_BY_TECH_CATEGORIES.map((cat) => {
              const active = cat.id === activeTechCategory.id;
              const isNonIt = cat.id === 'non-it';
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTechCat(cat.id)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                    active
                      ? isNonIt
                        ? 'bg-[#E63973] text-white border-[#E63973] shadow-[0_8px_20px_-6px_rgba(230,57,115,0.45)]'
                        : 'bg-gradient-to-r from-[#0E7490] to-[#0284C7] text-white border-transparent shadow-[0_8px_20px_-6px_rgba(2,132,199,0.45)]'
                      : 'bg-white text-[#33506D] border-[#CBE2F6] hover:border-[#0284C7]/50 hover:text-[#0B2239]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Role Cards Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {activeTechCategory.roles.map((role) => (
              <div
                key={role.name}
                className="rounded-2xl border border-[#CBE2F6] bg-white p-6 flex flex-col justify-between gap-4 shadow-[0_12px_28px_-20px_rgba(11,45,82,0.16)] hover:border-[#0E8A91]/50 transition-colors"
              >
                <div className="space-y-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0E8A91]">
                    {activeTechCategory.label}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#0B2239]">{role.name}</h3>
                  <p className="text-sm text-[#466380] leading-relaxed">{role.focus}</p>
                </div>
                <Link
                  to="/#contact"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0E7490] hover:text-[#0284C7] transition-colors"
                >
                  Brief this role
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENGAGEMENT COMPARISON MATRIX, WHO OWNS WHAT & 6-POINT ROLE MAP */}
      <section id="governance-matrix" className="border-t border-[#C5DFF3] bg-[#EEF6FC] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Engagement Matrix */}
          <div className="space-y-6">
            <div className="max-w-3xl space-y-2.5">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#C8235D]">
                Staffing Transparency
              </p>
              <h2 className="text-3xl font-extrabold text-[#0B2239]">
                Compare Engagement Models Side-by-Side
              </h2>
              <p className="text-sm sm:text-base text-[#466380]">
                Clear commercial paths, screening bar, and security obligations agreed in writing
                before search begins.
              </p>
            </div>

            <div className="glass-panel overflow-x-auto rounded-3xl">
              <table className="w-full min-w-[760px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#CBE2F6] bg-[#E3F1FC]/70 text-xs font-bold uppercase tracking-wider text-[#0B2239]">
                    <th className="py-4 px-5">Dimension</th>
                    <th className="py-4 px-5">Full-Time</th>
                    <th className="py-4 px-5">Contract / C2H</th>
                    <th className="py-4 px-5 text-[#C8235D]">Specialist Data &amp; AI</th>
                    <th className="py-4 px-5 text-[#0E7490]">Managed Teams / Pods</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D6E8F7] text-sm text-[#284766]">
                  {ENGAGEMENT_COMPARISON_ROWS.map((row) => (
                    <tr key={row.aspect} className="hover:bg-white/60 transition-colors">
                      <td className="py-4 px-5 font-bold text-[#0B2239]">{row.aspect}</td>
                      <td className="py-4 px-5">{row.fullTime}</td>
                      <td className="py-4 px-5">{row.contract}</td>
                      <td className="py-4 px-5">{row.dataAi}</td>
                      <td className="py-4 px-5">{row.managedPods}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Who Owns What Governance Split */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="glass-panel rounded-3xl p-7 sm:p-8 space-y-5">
              <div className="space-y-1">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0E7490]">
                  Shared Governance
                </span>
                <h3 className="text-xl font-extrabold text-[#0B2239]">What Your Team Owns</h3>
              </div>
              <ul className="space-y-2.5 text-sm text-[#284766]">
                {OWNERSHIP_SPLIT.clientOwns.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0E8A91] mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-panel rounded-3xl p-7 sm:p-8 space-y-5 border-t-4 border-t-[#E63973]">
              <div className="space-y-1">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C8235D]">
                  Accountable Execution
                </span>
                <h3 className="text-xl font-extrabold text-[#0B2239]">
                  What ProwessBridge &amp; ProCXel Own
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm text-[#284766]">
                {OWNERSHIP_SPLIT.prowessOwns.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E63973] mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 6-Point Pre-Search Role Map */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#B0D7F2] bg-[#E3F4FD] text-[#0E7490]">
                <ClipboardCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0E8A91]">
                  Brief Calibration
                </p>
                <h3 className="text-2xl font-extrabold text-[#0B2239]">
                  What We Lock in Writing Before Sourcing Begins
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PRE_SEARCH_CHECKLIST.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-[#CBE2F6] bg-white/90 p-5 space-y-2 shadow-xs"
                >
                  <span className="font-mono text-xs font-bold text-[#0E7490]">{item.step}</span>
                  <h4 className="text-base font-extrabold text-[#0B2239]">{item.title}</h4>
                  <p className="text-xs sm:text-sm text-[#466380] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM HIRING CTA */}
      <section className="border-t border-[#C5DFF3] bg-[#E8F4FD] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="glass-panel rounded-3xl p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#C8235D]">
                Hire Specialist Talent
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2239]">
                Looking for qualified professionals in your sector?
              </h2>
              <p className="text-sm sm:text-base text-[#466380]">
                Submit your hiring mandate or dedicated pod requirements directly to our ProCXel
                recruitment desk.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="mailto:info@procxel.com"
                className="inline-flex items-center gap-2 rounded-full bg-[#E63973] px-6 py-3 text-sm font-semibold text-white hover:bg-[#D42461] transition-colors"
              >
                <Mail className="h-4 w-4" />
                Email info@procxel.com
              </a>
              <Link
                to="/#contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#B8D7F0] bg-white px-5 py-3 text-sm font-semibold text-[#0B2239] hover:border-[#0284C7] transition-colors"
              >
                Use Smart Contact Form
                <ArrowUpRight className="h-4 w-4 text-[#0284C7]" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
