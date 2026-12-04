import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  Layers,
  Mail,
  PackageCheck,
  Radar,
  Server,
  ShieldCheck,
  Truck,
  Users,
  Workflow
} from 'lucide-react';
import { DELIVERY_PHASES, SAP_MODULES } from '../data/siteData';

type ServiceTabId = 'sap' | 'tech' | 'supply-chain' | 'pods';

const SERVICE_TABS: { id: ServiceTabId; label: string; icon: typeof Database }[] = [
  { id: 'sap', label: 'SAP S/4HANA', icon: Database },
  { id: 'tech', label: 'Technology & Cloud', icon: Cloud },
  { id: 'supply-chain', label: 'Supply Chain & Logistics', icon: Radar },
  { id: 'pods', label: 'Offshore Pods & AMS', icon: Users }
];

function parseHashToTab(hash: string): ServiceTabId {
  const clean = hash.replace('#', '').toLowerCase();
  if (clean === 'tech' || clean === 'cloud') return 'tech';
  if (clean === 'supply-chain' || clean === 'supply') return 'supply-chain';
  if (clean === 'pods' || clean === 'ams') return 'pods';
  return 'sap';
}

export default function ServicesPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<ServiceTabId>(() => parseHashToTab(location.hash));

  useEffect(() => {
    if (location.hash) {
      setActiveTab(parseHashToTab(location.hash));
    }
  }, [location.hash]);

  const selectTab = (id: ServiceTabId) => {
    setActiveTab(id);
    navigate(`/services#${id}`, { replace: true });
  };

  return (
    <div className="bg-[#040811]">
      {/* HERO & ANIMATED SLIDING-PILL TABS */}
      <section className="relative overflow-hidden border-b border-white/[0.08] pt-14 pb-16">
        <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-55" />
        <div className="pointer-events-none absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-[#2CAAB0]/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <Link to="/" className="hover:text-[#4ADCE2] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#4ADCE2]">Services</span>
          </div>

          <div className="mt-6 max-w-3xl space-y-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#4ADCE2]">
              Enterprise Capabilities
            </p>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              Technology, SAP &amp; Operations Designed to Move You Forward.
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Comprehensive enterprise consulting across SAP S/4HANA &amp; BRIM, Cloud &amp;
              Software Engineering, Supply Chain Logistics, and Dedicated Offshore Pods.
            </p>
          </div>

          {/* Animated Sliding-Pill Service Tab Switcher */}
          <div
            className="mt-10 inline-flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-[#081120]/90 p-1.5"
            role="tablist"
            aria-label="Enterprise Service Practices"
          >
            {SERVICE_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => selectTab(tab.id)}
                  className={`relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                    isActive ? 'text-[#040811]' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="services-tab-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#2CAAB0] shadow-[0_8px_24px_-6px_rgba(44,170,176,0.65)]"
                    />
                  )}
                  <Icon className="relative h-4 w-4" />
                  <span className="relative">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ACTIVE SERVICE TAB CONTENT */}
      <section className="py-20 bg-[#060D1A]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {activeTab === 'sap' && (
              <motion.div
                key="sap"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="space-y-12"
              >
                <div className="max-w-3xl space-y-2.5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#4ADCE2]">
                    Enterprise ERP
                  </p>
                  <h2 className="text-3xl font-bold text-white">
                    SAP S/4HANA &amp; BRIM Implementation &amp; Functional Modules
                  </h2>
                  <p className="text-slate-400">
                    From Greenfield Clean Core implementations and Brownfield migrations to high-volume
                    BRIM billing, BTP extensions, and 24/7 AMS production support.
                  </p>
                </div>

                {/* Primary SAP Transformation & AMS Pair */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div className="glass-panel rounded-3xl p-7 sm:p-8 space-y-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2CAAB0]/15 border border-[#4ADCE2]/30 text-[#4ADCE2]">
                        <Layers className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#4ADCE2]">
                          Transformation
                        </span>
                        <h3 className="text-xl font-bold text-white">
                          SAP S/4HANA Migration &amp; Implementation
                        </h3>
                      </div>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      End-to-end transformation roadmap, architecture assessment, brownfield system
                      conversion, and clean core implementation with zero business disruption.
                    </p>
                    <ul className="space-y-2.5 text-sm text-slate-300">
                      {[
                        'Assessment, Business Case & Roadmap Formulation',
                        'Brownfield System Conversion & Selective Data Transition',
                        'Greenfield Clean Core Implementation & BRIM Billing',
                        'Custom Code Remediation & Performance Tuning for SAP HANA'
                      ].map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4ADCE2] mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="glass-panel rounded-3xl p-7 sm:p-8 space-y-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2CAAB0]/15 border border-[#4ADCE2]/30 text-[#4ADCE2]">
                        <ShieldCheck className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#4ADCE2]">
                          Operations
                        </span>
                        <h3 className="text-xl font-bold text-white">
                          SAP Application Managed Services (AMS)
                        </h3>
                      </div>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Dedicated Level 1 to Level 3 production support, functional enhancements,
                      quarterly upgrade management, and SLA-guaranteed incident resolution.
                    </p>
                    <ul className="space-y-2.5 text-sm text-slate-300">
                      {[
                        '24/7 Production System Monitoring & Hypercare',
                        'Functional & Technical Change Requests (ABAP / Fiori / BTP)',
                        'Security, Authorization & Patch Management',
                        'Certified SAP Talent Pods On-Demand'
                      ].map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4ADCE2] mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Full 6 SAP Modules Grid */}
                <div className="space-y-5">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h3 className="text-xl font-bold text-white">
                      Supported SAP Functional &amp; Technical Modules
                    </h3>
                    <span className="font-mono text-xs text-slate-400">6 Core Practice Areas</span>
                  </div>
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {SAP_MODULES.map((mod) => (
                      <div
                        key={mod.code}
                        className="glass-panel glass-panel-hover rounded-2xl p-6 space-y-2.5"
                      >
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4ADCE2]">
                          {mod.code}
                        </span>
                        <h4 className="text-lg font-bold text-white">{mod.title}</h4>
                        <p className="text-sm leading-relaxed text-slate-400">{mod.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'tech' && (
              <motion.div
                key="tech"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="space-y-10"
              >
                <div className="max-w-3xl space-y-2.5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#4ADCE2]">
                    Modern Tech Stack
                  </p>
                  <h2 className="text-3xl font-bold text-white">
                    Software Engineering, Multi-Cloud &amp; DevOps
                  </h2>
                  <p className="text-slate-400">
                    Architecting resilient full-stack applications, distributed microservices,
                    multi-cloud infrastructure, and automated quality engineering suites.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                  {[
                    {
                      icon: Code2,
                      tag: 'Engineering',
                      title: 'Full-Stack Application Development',
                      desc: 'Scalable web platforms and microservices engineered in TypeScript, React, Node.js, Python, Java, and Go.',
                      bullets: [
                        'REST & GraphQL API Architecture',
                        'Event-Driven Microservices (Kafka)',
                        'Responsive, High-Performance Portals'
                      ]
                    },
                    {
                      icon: Cloud,
                      tag: 'Cloud & DevOps',
                      title: 'AWS, Azure & Google Cloud',
                      desc: 'Multi-cloud migration, Kubernetes (EKS/AKS/GKE) orchestration, Infrastructure-as-Code (Terraform), and CI/CD.',
                      bullets: [
                        'Cloud Infrastructure Automation',
                        'Kubernetes Cluster Management',
                        'Zero-Downtime Deployment Workflows'
                      ]
                    },
                    {
                      icon: Server,
                      tag: 'Data & Quality',
                      title: 'Data Pipelines & QA Automation',
                      desc: 'Lakehouse analytics architectures (Snowflake/BigQuery), automated regression testing (Playwright/Selenium), and load testing.',
                      bullets: [
                        'ETL / ELT Data Pipelines (dbt)',
                        'End-to-End Test Automation Suites',
                        '24/7 Observability & Telemetry'
                      ]
                    }
                  ].map((card) => {
                    const Icon = card.icon;
                    return (
                      <div key={card.title} className="glass-panel rounded-3xl p-7 space-y-5">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2CAAB0]/15 border border-[#4ADCE2]/30 text-[#4ADCE2]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="font-mono text-[11px] uppercase tracking-wider text-[#4ADCE2]">
                            {card.tag}
                          </span>
                          <h3 className="mt-1 text-xl font-bold text-white">{card.title}</h3>
                        </div>
                        <p className="text-sm text-slate-300 leading-relaxed">{card.desc}</p>
                        <ul className="space-y-2 text-sm text-slate-300">
                          {card.bullets.map((b) => (
                            <li key={b} className="flex items-center gap-2">
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4ADCE2]" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {activeTab === 'supply-chain' && (
              <motion.div
                key="supply-chain"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="space-y-10"
              >
                <div className="max-w-3xl space-y-2.5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#4ADCE2]">
                    Operations &amp; Logistics
                  </p>
                  <h2 className="text-3xl font-bold text-white">
                    Supply Chain Planning &amp; Logistics Execution
                  </h2>
                  <p className="text-slate-400">
                    Connecting enterprise technology with operational logistics to eliminate friction
                    and elevate end-to-end inventory visibility.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {[
                    {
                      icon: Workflow,
                      tag: 'Planning',
                      title: 'Integrated Business Planning (S&OP)',
                      desc: 'Demand-driven supply planning, multi-echelon inventory optimization, and sales & operations alignment.',
                      bullets: [
                        'Statistical & Machine Learning Forecasting',
                        'Inventory Safety Stock Optimization',
                        'Supply Constraint & Capacity Modeling'
                      ]
                    },
                    {
                      icon: PackageCheck,
                      tag: 'Procurement',
                      title: 'Procure-to-Pay (P2P) Automation',
                      desc: 'Automate purchase requisitions, streamline supplier collaboration, and enforce spend compliance.',
                      bullets: [
                        'Supplier Self-Service Onboarding',
                        'Three-Way Automated Invoice Matching',
                        'Spend Analytics & Contract Compliance'
                      ]
                    },
                    {
                      icon: Truck,
                      tag: 'Logistics',
                      title: 'Warehouse Management & Fulfillment',
                      desc: 'Optimize warehouse layouts, pick-pack-ship routing, freight management, and SAP EWM execution.',
                      bullets: [
                        'Dynamic Slotting & Wave Picking Rules',
                        'Fleet Telematics & Route Optimization',
                        'RFID & Barcode Scanner Integration'
                      ]
                    },
                    {
                      icon: Radar,
                      tag: 'Analytics',
                      title: 'Supply Chain Control Tower',
                      desc: 'Real-time operational visibility dashboards, supplier lead-time tracking, and automated bottleneck alerts.',
                      bullets: [
                        'Live Shipment Telemetry & Delay Alerts',
                        'Supplier Performance KPI Scorecards',
                        'Inventory Carrying Cost Dashboards'
                      ]
                    }
                  ].map((card) => {
                    const Icon = card.icon;
                    return (
                      <div key={card.title} className="glass-panel rounded-3xl p-7 space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2CAAB0]/15 border border-[#4ADCE2]/30 text-[#4ADCE2]">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <span className="font-mono text-[11px] uppercase tracking-wider text-[#4ADCE2]">
                              {card.tag}
                            </span>
                            <h3 className="text-xl font-bold text-white">{card.title}</h3>
                          </div>
                        </div>
                        <p className="text-sm text-slate-300 leading-relaxed">{card.desc}</p>
                        <ul className="space-y-2 text-sm text-slate-300">
                          {card.bullets.map((b) => (
                            <li key={b} className="flex items-center gap-2">
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4ADCE2]" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {activeTab === 'pods' && (
              <motion.div
                key="pods"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="space-y-10"
              >
                <div className="max-w-3xl space-y-2.5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#4ADCE2]">
                    Delivery Models
                  </p>
                  <h2 className="text-3xl font-bold text-white">
                    Dedicated Offshore Engineering Pods &amp; 24/7 AMS
                  </h2>
                  <p className="text-slate-400">
                    Flexible engagement models with sprint transparency, time-zone aligned technical
                    leads, and guaranteed production SLAs.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div className="glass-panel rounded-3xl p-8 space-y-5">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4ADCE2]">
                      Agile Sprints
                    </span>
                    <h3 className="text-2xl font-bold text-white">Dedicated Offshore Engineering Pods</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Turnkey remote pods comprising Solution Architects, Senior Full-Stack / SAP
                      Engineers, QA Automation Leads, and Scrum Masters aligned to your timezone.
                    </p>
                    <ul className="space-y-2.5 text-sm text-slate-300">
                      {[
                        'Timezone-Aligned Daily Standups & Sprint Demos',
                        'Direct Slack / Microsoft Teams & Jira Integration',
                        'Transparent Sprint Velocity & Peer Code Reviews',
                        'Zero Overhead Scalability via ProCXel Bench'
                      ].map((pt) => (
                        <li key={pt} className="flex items-center gap-2.5">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4ADCE2]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="glass-panel rounded-3xl p-8 space-y-5">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4ADCE2]">
                      Managed SLA
                    </span>
                    <h3 className="text-2xl font-bold text-white">Application Managed Services (AMS)</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Round-the-clock application operations, incident remediation, security patching,
                      and SLA-backed continuous optimization contracts.
                    </p>
                    <ul className="space-y-2.5 text-sm text-slate-300">
                      {[
                        'Tier 1, Tier 2, and Tier 3 Support Coverage',
                        'SLA-Backed Incident Response & Resolution Timelines',
                        'Continuous Performance & Database Tuning',
                        'Monthly Executive Governance & SLA Scorecards'
                      ].map((pt) => (
                        <li key={pt} className="flex items-center gap-2.5">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4ADCE2]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* CONNECTED 4-PHASE HORIZONTAL DELIVERY STEPPER — LIGHT EDITORIAL CANVAS */}
      <section className="relative bg-[#F6F9FC] text-slate-900 py-24">
        <div className="pointer-events-none absolute inset-0 bg-editorial-grid" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#1E8A90]">
              Governance &amp; Execution
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950">
              Structured Delivery, Guaranteed Outcomes
            </h2>
          </div>

          <div className="relative mt-14">
            {/* Horizontal Connector Line (Desktop) */}
            <div
              className="hidden lg:block absolute top-8 left-10 right-10 h-[2px] bg-gradient-to-r from-[#2CAAB0] via-[#4ADCE2] to-[#244675]"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {DELIVERY_PHASES.map((step, idx) => (
                <div
                  key={step.phase}
                  className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_12px_32px_-20px_rgba(15,23,42,0.18)]"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#040811] font-mono text-sm font-bold text-[#4ADCE2] ring-4 ring-[#F6F9FC]">
                      0{idx + 1}
                    </div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1E8A90]">
                      {step.phase}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-950">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM CONSULTATION CTA */}
      <section className="border-t border-white/[0.08] bg-[#040811] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="glass-panel rounded-3xl p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#4ADCE2]">
                Discuss Your Project
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Need enterprise technology or SAP S/4HANA consulting?
              </h2>
              <p className="text-sm sm:text-base text-slate-400">
                Talk with our solution architects today to receive a tailored transformation blueprint
                and pod estimate.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#2CAAB0] px-6 py-3 text-sm font-semibold text-[#040811] hover:bg-[#4ADCE2] transition-colors"
              >
                Submit Requirements
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href="mailto:info@prowessbridgetech.com"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-medium text-slate-200 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4" />
                info@prowessbridgetech.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
