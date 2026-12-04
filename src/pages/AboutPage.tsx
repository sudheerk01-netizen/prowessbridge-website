import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Compass,
  Globe2,
  Layers,
  Mail,
  ShieldCheck,
  Sparkles,
  Target,
  Users
} from 'lucide-react';
import GlobalDeliveryMap from '../components/GlobalDeliveryMap';
import { ABOUT_FAQS, CORE_ADVANTAGES } from '../data/siteData';

const ADVANTAGE_ICONS = [Globe2, Target, Users, Layers, ShieldCheck, CheckCircle2];

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-[#040811]">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/[0.08] pt-14 pb-20">
        <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-55" />
        <div className="pointer-events-none absolute -top-20 right-0 h-80 w-80 rounded-full bg-[#2CAAB0]/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <Link to="/" className="hover:text-[#4ADCE2] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#4ADCE2]">About Us</span>
          </div>

          <div className="mt-6 max-w-3xl space-y-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#4ADCE2]">
              About ProwessBridge Tech
            </p>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              Bridging Technology with Domain Expertise.
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              ProwessBridge Tech Pvt Ltd is an IT Solutions and Consulting partner built on trust,
              architectural rigor, and measurable business outcomes for global enterprises.
            </p>
          </div>

          {/* Philosophy & Unified Governance */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="glass-panel rounded-3xl p-7 sm:p-8 space-y-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#4ADCE2]/30 bg-[#2CAAB0]/15 text-[#4ADCE2]">
                <Compass className="h-5 w-5" />
              </div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4ADCE2]">
                Our Philosophy
              </p>
              <h2 className="text-2xl font-bold text-white">Business Context First</h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                We believe enterprise technology is only as effective as the operational problem it
                resolves. Our consultants immerse themselves in your industry landscape so that SAP
                S/4HANA rollouts, cloud architectures, and delivery pods produce tangible ROI.
              </p>
            </div>

            <div className="glass-panel rounded-3xl p-7 sm:p-8 space-y-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#FF5E95]/30 bg-[#E63973]/15 text-[#FF5E95]">
                <Sparkles className="h-5 w-5" />
              </div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF5E95]">
                Unified Governance
              </p>
              <h2 className="text-2xl font-bold text-white">One Partner Across Multiple Needs</h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Eliminate vendor fragmentation. ProwessBridge unites software engineering, SAP ERP
                expertise, supply chain optimization, and ProCXel talent recruitment under a single
                accountable leadership structure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* GLOBAL DELIVERY NETWORK SVG ARC MAP */}
      <section className="py-20 bg-[#060D1A] border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#4ADCE2]">
              Global Footprint
            </p>
            <h2 className="text-3xl font-bold text-white">
              India Engineering Hub Connected Worldwide
            </h2>
            <p className="text-sm sm:text-base text-slate-400">
              Time-zone aligned delivery pods and 24/7 SLA operations serving enterprise clients
              across four global regions.
            </p>
          </div>

          <GlobalDeliveryMap />
        </div>
      </section>

      {/* 6 CORE ADVANTAGES — LIGHT EDITORIAL CANVAS */}
      <section className="relative bg-[#F6F9FC] text-slate-900 py-24">
        <div className="pointer-events-none absolute inset-0 bg-editorial-grid" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#1E8A90]">
              Core Advantages
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950">
              Why Forward-Thinking Enterprises Choose ProwessBridge
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CORE_ADVANTAGES.map((adv, index) => {
              const Icon = ADVANTAGE_ICONS[index % ADVANTAGE_ICONS.length];
              return (
                <motion.div
                  key={adv.pillar}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="rounded-3xl border border-slate-200 bg-white p-7 shadow-[0_10px_30px_-20px_rgba(15,23,42,0.18)] hover:border-[#2CAAB0]/55 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1E8A90]">
                      {adv.pillar}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2CAAB0]/10 text-[#1E8A90]">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-950">{adv.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{adv.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INTERACTIVE FAQ ACCORDION */}
      <section className="border-t border-white/[0.08] bg-[#040811] py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#4ADCE2]">
              Frequently Asked Questions
            </p>
            <h2 className="text-3xl font-bold text-white">
              Everything You Need to Know About ProwessBridge
            </h2>
          </div>

          <div className="mt-12 space-y-3.5">
            {ABOUT_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? 'border-[#4ADCE2]/40 bg-[#081120]'
                      : 'border-white/[0.08] bg-[#081120]/60 hover:border-white/20'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-semibold text-white">{faq.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#4ADCE2] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 text-sm leading-relaxed text-slate-300 border-t border-white/[0.06] pt-4">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Executive CTA Banner */}
          <div className="mt-16 glass-panel rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4ADCE2]">
                Ready to Collaborate
              </p>
              <h3 className="text-2xl font-bold text-white">
                Partner with our consulting &amp; talent leads.
              </h3>
              <p className="text-sm text-slate-400">
                Discuss your transformation roadmap or staffing requirements directly.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#2CAAB0] px-5 py-3 text-sm font-semibold text-[#040811] hover:bg-[#4ADCE2] transition-colors"
              >
                Contact Us
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href="mailto:info@prowessbridgetech.com"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-medium text-slate-200 hover:border-white/30 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4" />
                Email Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
