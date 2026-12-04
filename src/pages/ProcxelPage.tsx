import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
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
import { PROCXEL_SECTORS, PROCXEL_STAFFING_MODELS } from '../data/siteData';

const SECTOR_ICONS = [Cpu, Building2, Factory, Truck, ShoppingBag, HeartPulse, Landmark];

export default function ProcxelPage() {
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

      {/* BOTTOM HIRING CTA */}
      <section className="border-t border-[#C5DFF3] bg-[#EEF6FC] py-20">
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
