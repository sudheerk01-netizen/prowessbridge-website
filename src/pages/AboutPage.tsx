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
import { ABOUT_FAQS, CORE_ADVANTAGES, SECURITY_COMPLIANCE_PILLARS } from '../data/siteData';

const ADVANTAGE_ICONS = [Globe2, Target, Users, Layers, ShieldCheck, CheckCircle2];

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-[#EEF6FC] text-[#0B2239]">
      {/* HERO */}
      <section className="bg-ice-hero relative overflow-hidden border-b border-[#C5DFF3] pt-14 pb-20">
        <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-65" />
        <div className="pointer-events-none absolute -top-20 right-0 h-80 w-80 rounded-full bg-[#38BDF8]/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 font-mono text-xs text-[#4F6D8A]">
            <Link to="/" className="hover:text-[#0E7490] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#0E7490]">About Us</span>
          </div>

          <div className="mt-6 max-w-3xl space-y-5">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#0E8A91]">
              About ProwessBridge Tech
            </p>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0B2239] leading-tight">
              Bridging Technology with Domain Expertise.
            </h1>
            <p className="text-base sm:text-lg text-[#365472] leading-relaxed">
              ProwessBridge Tech Pvt Ltd is an IT Solutions and Consulting partner built on trust,
              architectural rigor, and measurable business outcomes for global enterprises.
            </p>
          </div>

          {/* Philosophy & Unified Governance */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="glass-panel rounded-3xl p-7 sm:p-8 space-y-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#B0D7F2] bg-[#E3F4FD] text-[#0E7490]">
                <Compass className="h-5 w-5" />
              </div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0E8A91]">
                Our Philosophy
              </p>
              <h2 className="text-2xl font-extrabold text-[#0B2239]">Business Context First</h2>
              <p className="text-sm sm:text-base text-[#365472] leading-relaxed">
                We believe enterprise technology is only as effective as the operational problem it
                resolves. Our consultants immerse themselves in your industry landscape so that SAP
                S/4HANA rollouts, cloud architectures, and delivery pods produce tangible ROI.
              </p>
            </div>

            <div className="glass-panel rounded-3xl p-7 sm:p-8 space-y-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#FBC7DA] bg-[#FFF0F6] text-[#C8235D]">
                <Sparkles className="h-5 w-5" />
              </div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#C8235D]">
                Unified Governance
              </p>
              <h2 className="text-2xl font-extrabold text-[#0B2239]">One Partner Across Multiple Needs</h2>
              <p className="text-sm sm:text-base text-[#365472] leading-relaxed">
                Eliminate vendor fragmentation. ProwessBridge unites software engineering, SAP ERP
                expertise, supply chain optimization, and ProCXel talent recruitment under a single
                accountable leadership structure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* GLOBAL DELIVERY NETWORK SVG ARC MAP */}
      <section className="py-20 bg-[#E5F2FC] border-b border-[#C5DFF3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#0E8A91]">
              Global Footprint
            </p>
            <h2 className="text-3xl font-extrabold text-[#0B2239]">
              India Engineering Hub Connected Worldwide
            </h2>
            <p className="text-sm sm:text-base text-[#466380]">
              Time-zone aligned delivery pods and 24/7 SLA operations serving enterprise clients
              across four global regions.
            </p>
          </div>

          <GlobalDeliveryMap />
        </div>
      </section>

      {/* 6 CORE ADVANTAGES — SNOW-ICE CANVAS */}
      <section className="relative bg-[#F6FAFF] py-24">
        <div className="pointer-events-none absolute inset-0 bg-editorial-grid" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#0E8A91]">
              Core Advantages
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2239]">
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
                  className="rounded-3xl border border-[#CBE2F6] bg-white p-7 shadow-[0_12px_32px_-20px_rgba(11,45,82,0.16)] hover:border-[#0284C7]/55 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0E7490]">
                      {adv.pillar}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E3F4FD] text-[#0E7490]">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#0B2239]">{adv.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#466380]">{adv.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ENTERPRISE SECURITY, NDA & COMPLIANCE TRUST */}
      <section id="security" className="border-t border-[#C5DFF3] bg-[#EEF6FC] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#0E8A91]">
              Enterprise Security &amp; Governance
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2239]">
              Enterprise Security, NDA &amp; Compliance Governance
            </h2>
            <p className="text-sm sm:text-base text-[#466380] leading-relaxed">
              Your architecture blueprints, candidate data, and regional compliance obligations are
              protected with documented operational controls and clear written SLAs across every
              consulting and staffing engagement.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SECURITY_COMPLIANCE_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="glass-panel rounded-3xl p-7 space-y-3 hover:border-[#0284C7]/50 transition-colors"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0E7490]">
                    {pillar.tag}
                  </span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E3F4FD] text-[#0E7490]">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                </div>
                <h3 className="text-xl font-extrabold text-[#0B2239]">{pillar.title}</h3>
                <p className="text-sm leading-relaxed text-[#466380]">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE FAQ ACCORDION */}
      <section className="border-t border-[#C5DFF3] bg-[#EAF5FD] py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#0E8A91]">
              Frequently Asked Questions
            </p>
            <h2 className="text-3xl font-extrabold text-[#0B2239]">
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
                      ? 'border-[#0284C7]/45 bg-white shadow-[0_14px_30px_-18px_rgba(2,132,199,0.22)]'
                      : 'border-[#CBE2F6] bg-white/80 hover:border-[#93C5E8]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-bold text-[#0B2239]">{faq.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#0284C7] transition-transform duration-200 ${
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
                        <div className="px-6 pb-5 text-sm leading-relaxed text-[#365472] border-t border-[#E1EFFA] pt-4">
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
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0E8A91]">
                Ready to Collaborate
              </p>
              <h3 className="text-2xl font-extrabold text-[#0B2239]">
                Partner with our consulting &amp; talent leads.
              </h3>
              <p className="text-sm text-[#466380]">
                Discuss your transformation roadmap or staffing requirements directly.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/#contact"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0E7490] to-[#0284C7] px-5 py-3 text-sm font-semibold text-white hover:brightness-110 transition-all"
              >
                Contact Us
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href="mailto:info@prowessbridgetech.com"
                className="inline-flex items-center gap-2 rounded-full border border-[#B8D7F0] bg-white px-5 py-3 text-sm font-semibold text-[#0B2239] hover:border-[#0284C7] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#0E7490]" />
                Email Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
