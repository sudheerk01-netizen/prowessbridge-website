import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Mail,
  PackageCheck,
  Radar,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Truck,
  Users,
  Workflow
} from 'lucide-react';
import {
  CRM_SAAS_PILLARS,
  DATA_AI_MOBILE_PILLARS,
  DELIVERY_PHASES,
  SAP_MODULES
} from '../data/siteData';

type ServiceTabId = 'sap' | 'tech' | 'data-ai' | 'supply-chain' | 'pods';

const SERVICE_TABS: { id: ServiceTabId; label: string; icon: typeof Database }[] = [
  { id: 'sap', label: 'SAP ECC → S/4HANA (All Modules)', icon: Database },
  { id: 'tech', label: 'Salesforce, CRM & SaaS', icon: Cloud },
  { id: 'data-ai', label: 'Data, AI & Mobile', icon: Cpu },
  { id: 'supply-chain', label: 'Supply Chain & Logistics', icon: Radar },
  { id: 'pods', label: 'Offshore Pods & AMS', icon: Users }
];

const CRM_SAAS_ICONS = [Cloud, GitBranch, Code2, Server];
const DATA_AI_ICONS = [Sparkles, Cpu, Database, Smartphone];

function parseHashToTab(hash: string): ServiceTabId {
  const clean = hash.replace('#', '').toLowerCase();
  if (clean === 'tech' || clean === 'cloud' || clean === 'crm' || clean === 'salesforce' || clean === 'saas') {
    return 'tech';
  }
  if (clean === 'data-ai' || clean === 'ai' || clean === 'ml' || clean === 'genai' || clean === 'mobile') {
    return 'data-ai';
  }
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
    <div className="bg-[#EEF6FC] text-[#0B2239]">
      {/* HERO & ANIMATED SLIDING-PILL TABS */}
      <section className="bg-ice-hero relative overflow-hidden border-b border-[#C5DFF3] pt-14 pb-16">
        <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-65" />
        <div className="pointer-events-none absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-[#38BDF8]/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 font-mono text-xs text-[#4F6D8A]">
            <Link to="/" className="hover:text-[#0E7490] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#0E7490]">Services</span>
          </div>

          <div className="mt-6 max-w-4xl space-y-4">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#0E8A91]">
              Enterprise Architecture &amp; Consulting
            </p>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0B2239] leading-tight">
              SAP ECC to S/4HANA, Salesforce CRM &amp; SaaS Built at Architect Depth.
            </h1>
            <p className="text-base sm:text-lg text-[#365472] leading-relaxed">
              Principal architect-led transformation across all SAP modules (ECC 6.0 through
              S/4HANA &amp; BRIM), Salesforce &amp; custom CRM development, multi-tenant SaaS
              product engineering, supply chain execution, and 24/7 AMS.
            </p>
          </div>

          {/* Animated Sliding-Pill Service Tab Switcher */}
          <div
            className="mt-10 inline-flex flex-wrap gap-1.5 rounded-2xl border border-[#BDD9F0] bg-white/85 p-1.5 shadow-sm"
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
                    isActive ? 'text-white' : 'text-[#33506D] hover:text-[#0B2239]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="services-tab-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#0E7490] to-[#0284C7] shadow-[0_8px_22px_-6px_rgba(2,132,199,0.5)]"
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
      <section className="py-20 bg-[#EEF6FC]">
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
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#0E8A91]">
                    Complete SAP Enterprise Architecture
                  </p>
                  <h2 className="text-3xl font-extrabold text-[#0B2239]">
                    All SAP Modules — ECC 6.0 to S/4HANA, BRIM &amp; Clean Core
                  </h2>
                  <p className="text-[#466380]">
                    End-to-end SAP landscape architecture covering legacy ECC support, Greenfield
                    Clean Core builds, Brownfield conversions, Selective Data Transitions, RISE with
                    SAP, and 24/7 SLA-backed AMS across every core functional and technical module.
                  </p>
                </div>

                {/* Architect-Level ECC -> S/4HANA Transformation Track */}
                <div className="glass-panel rounded-3xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#D4E6F6]">
                    <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0E7490]">
                      Architect Blueprint • ECC 6.0 → S/4HANA Migration Path
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#587492]">
                      RISE with SAP &amp; Clean Core Compliant
                    </span>
                  </div>
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      {
                        step: '01 • Readiness',
                        title: 'ECC Landscape & ATC Audit',
                        desc: 'Simplification item check, custom Z-code remediation, and TCO roadmap.'
                      },
                      {
                        step: '02 • Transition',
                        title: 'Greenfield / Brownfield / SDT',
                        desc: 'SUM/DMO system conversion, BODS & EMIGALL data cleansing, and mock cutovers.'
                      },
                      {
                        step: '03 • Clean Core',
                        title: 'SAP BTP, RAP & Fiori UX',
                        desc: 'Side-by-side BTP extensions, OData APIs, and CRM / Salesforce integration.'
                      },
                      {
                        step: '04 • Run & Scale',
                        title: '24/7 Tier 1–3 SAP AMS',
                        desc: 'Continuous Basis/GRC governance, quarterly upgrades, and SLA monitoring.'
                      }
                    ].map((item, idx) => (
                      <div
                        key={item.step}
                        className="relative rounded-2xl border border-[#CBE2F6] bg-[#F5FAFF] p-4 space-y-1.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0E8A91]">
                            {item.step}
                          </span>
                          {idx < 3 && (
                            <ArrowRight className="hidden lg:block h-3.5 w-3.5 text-[#0284C7]" />
                          )}
                        </div>
                        <h3 className="text-sm font-extrabold text-[#0B2239]">{item.title}</h3>
                        <p className="text-xs text-[#466380] leading-relaxed">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Primary SAP Transformation & AMS Pair */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div className="glass-panel rounded-3xl p-7 sm:p-8 space-y-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E3F4FD] border border-[#B0D7F2] text-[#0E7490]">
                        <Layers className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0E8A91]">
                          ECC to S/4HANA Architecture
                        </span>
                        <h3 className="text-xl font-extrabold text-[#0B2239]">
                          End-to-End SAP Transformation &amp; BRIM
                        </h3>
                      </div>
                    </div>
                    <p className="text-sm text-[#365472] leading-relaxed">
                      Solution architect governance across legacy ECC enhancements, S/4HANA
                      conversions, high-volume BRIM subscription billing, and enterprise cutovers.
                    </p>
                    <ul className="space-y-2.5 text-sm text-[#284766]">
                      {[
                        'ECC 6.0 to S/4HANA Readiness, Roadmap & Business Case',
                        'Brownfield Conversion, Greenfield Clean Core & Selective Data Transition',
                        'SAP BRIM (SOM, Convergent Mediation, CC, CI, FI-CA) Architecture',
                        'BODS, EMIGALL & Migration Cockpit Reconciliation & Cutover'
                      ].map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0E8A91] mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="glass-panel rounded-3xl p-7 sm:p-8 space-y-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E3F4FD] border border-[#B0D7F2] text-[#0E7490]">
                        <ShieldCheck className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0E8A91]">
                          Managed Operations
                        </span>
                        <h3 className="text-xl font-extrabold text-[#0B2239]">
                          SAP Application Managed Services (AMS)
                        </h3>
                      </div>
                    </div>
                    <p className="text-sm text-[#365472] leading-relaxed">
                      Dedicated Level 1 to Level 3 production support across ECC and S/4HANA,
                      functional enhancements, quarterly upgrades, and SLA-guaranteed resolution.
                    </p>
                    <ul className="space-y-2.5 text-sm text-[#284766]">
                      {[
                        '24/7 Production System Monitoring, Basis & Hypercare',
                        'Functional & Technical Enhancements (ABAP RAP / Fiori / BTP)',
                        'SAP Security, GRC Access Control & Patch Governance',
                        'Certified Cross-Module SAP Specialist Pods On-Demand'
                      ].map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0E8A91] mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Complete 9-Suite All-SAP-Modules Matrix */}
                <div className="space-y-5">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h3 className="text-xl font-extrabold text-[#0B2239]">
                      Complete SAP Functional, Technical &amp; Cloud Module Coverage (ECC → S/4HANA)
                    </h3>
                    <span className="font-mono text-xs font-semibold text-[#0E7490]">
                      9 Enterprise Suites • All SAP Modules
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {SAP_MODULES.map((mod) => (
                      <div
                        key={mod.code}
                        className="glass-panel glass-panel-hover rounded-2xl p-6 space-y-2.5"
                      >
                        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0E7490]">
                          {mod.code}
                        </span>
                        <h4 className="text-lg font-bold text-[#0B2239]">{mod.title}</h4>
                        <p className="text-sm leading-relaxed text-[#466380]">{mod.description}</p>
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
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#0E8A91]">
                    CRM, SaaS &amp; Cloud Enterprise Architecture
                  </p>
                  <h2 className="text-3xl font-extrabold text-[#0B2239]">
                    Salesforce, Custom CRM Development &amp; Multi-Tenant SaaS
                  </h2>
                  <p className="text-[#466380]">
                    Architect-level engineering for Salesforce enterprise clouds, bespoke CRM
                    ecosystems integrated directly with SAP S/4HANA, and scalable cloud-native SaaS
                    products.
                  </p>
                </div>

                {/* Architect Reference Stack Banner */}
                <div className="glass-panel rounded-3xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#D4E6F6]">
                    <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0E7490]">
                      Reference Architecture • CRM ↔ ERP ↔ Multi-Tenant SaaS Mesh
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#587492]">
                      API-First • Event-Driven • SOC2-Ready
                    </span>
                  </div>
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="rounded-2xl border border-[#CBE2F6] bg-[#F5FAFF] p-4">
                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0E8A91]">
                        Engagement Layer
                      </div>
                      <div className="mt-1 text-sm font-extrabold text-[#0B2239]">
                        Salesforce Clouds &amp; Custom CRM
                      </div>
                      <p className="mt-1 text-xs text-[#466380]">
                        Sales, Service, Experience &amp; CPQ Clouds, Apex/LWC, and custom React CRM
                        portals.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#CBE2F6] bg-[#F5FAFF] p-4">
                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0E8A91]">
                        Integration Fabric
                      </div>
                      <div className="mt-1 text-sm font-extrabold text-[#0B2239]">
                        MuleSoft, SAP BTP &amp; Event Mesh
                      </div>
                      <p className="mt-1 text-xs text-[#466380]">
                        Real-time bidirectional SAP ECC/S/4HANA ↔ Salesforce sync for customers,
                        orders, and billing.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#CBE2F6] bg-[#F5FAFF] p-4">
                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0E8A91]">
                        SaaS Platform Core
                      </div>
                      <div className="mt-1 text-sm font-extrabold text-[#0B2239]">
                        Multi-Tenant Cloud &amp; Subscription Core
                      </div>
                      <p className="mt-1 text-xs text-[#466380]">
                        Tenant isolation, SAML/OIDC SSO, usage metering, Kubernetes (EKS/AKS/GKE),
                        and CI/CD.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  {CRM_SAAS_PILLARS.map((card, idx) => {
                    const Icon = CRM_SAAS_ICONS[idx % CRM_SAAS_ICONS.length];
                    return (
                      <div key={card.title} className="glass-panel rounded-3xl p-7 space-y-5">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E3F4FD] border border-[#B0D7F2] text-[#0E7490]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0E8A91]">
                            {card.tag}
                          </span>
                          <h3 className="mt-1 text-xl font-extrabold text-[#0B2239]">{card.title}</h3>
                        </div>
                        <p className="text-sm text-[#365472] leading-relaxed">{card.desc}</p>
                        <ul className="space-y-2 text-sm text-[#284766]">
                          {card.bullets.map((b) => (
                            <li key={b} className="flex items-start gap-2">
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0E8A91] mt-0.5" />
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

            {activeTab === 'data-ai' && (
              <motion.div
                key="data-ai"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="space-y-10"
              >
                <div className="max-w-3xl space-y-2.5">
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#0E8A91]">
                    Data, AI, GenAI &amp; Mobile Engineering
                  </p>
                  <h2 className="text-3xl font-extrabold text-[#0B2239]">
                    Production GenAI, MLOps, Lakehouse Data &amp; Web/Mobile Apps
                  </h2>
                  <p className="text-[#466380]">
                    End-to-end engineering for enterprise RAG copilots, machine learning and MLOps
                    pipelines, Snowflake/BigQuery/Datasphere analytics, and React, Angular, Flutter,
                    iOS, and Android applications.
                  </p>
                </div>

                {/* Reference AI, Data & Product Stack Banner */}
                <div className="glass-panel rounded-3xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#D4E6F6]">
                    <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0E7490]">
                      Reference Architecture • AI &amp; LLM ↔ Data Platform ↔ Web &amp; Mobile Apps
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#587492]">
                      Guardrailed • Evaluated • Production-Ready
                    </span>
                  </div>
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="rounded-2xl border border-[#CBE2F6] bg-[#F5FAFF] p-4">
                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0E8A91]">
                        AI &amp; LLM Application Layer
                      </div>
                      <div className="mt-1 text-sm font-extrabold text-[#0B2239]">
                        RAG, Copilots &amp; Evaluation
                      </div>
                      <p className="mt-1 text-xs text-[#466380]">
                        Vector retrieval, prompt guardrails, fine-tuned models, and automated eval
                        suites for enterprise workflows.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#CBE2F6] bg-[#F5FAFF] p-4">
                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0E8A91]">
                        Data &amp; MLOps Platform
                      </div>
                      <div className="mt-1 text-sm font-extrabold text-[#0B2239]">
                        Lakehouse, Streaming &amp; Model Ops
                      </div>
                      <p className="mt-1 text-xs text-[#466380]">
                        Snowflake, BigQuery, SAP Datasphere, Kafka event streams, TensorFlow /
                        PyTorch serving, and drift alerts.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#CBE2F6] bg-[#F5FAFF] p-4">
                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0E8A91]">
                        Web &amp; Mobile Delivery Stack
                      </div>
                      <div className="mt-1 text-sm font-extrabold text-[#0B2239]">
                        Full-Stack &amp; Cross-Platform Mobile
                      </div>
                      <p className="mt-1 text-xs text-[#466380]">
                        React, Angular, Node.js, Java, and MERN/MEAN web portals paired with SwiftUI,
                        Kotlin, Flutter, and React Native apps.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  {DATA_AI_MOBILE_PILLARS.map((card, idx) => {
                    const Icon = DATA_AI_ICONS[idx % DATA_AI_ICONS.length];
                    return (
                      <div key={card.title} className="glass-panel rounded-3xl p-7 space-y-5">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E3F4FD] border border-[#B0D7F2] text-[#0E7490]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0E8A91]">
                            {card.tag}
                          </span>
                          <h3 className="mt-1 text-xl font-extrabold text-[#0B2239]">{card.title}</h3>
                        </div>
                        <p className="text-sm text-[#365472] leading-relaxed">{card.desc}</p>
                        <ul className="space-y-2 text-sm text-[#284766]">
                          {card.bullets.map((b) => (
                            <li key={b} className="flex items-start gap-2">
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0E8A91] mt-0.5" />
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
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#0E8A91]">
                    Operations &amp; Logistics
                  </p>
                  <h2 className="text-3xl font-extrabold text-[#0B2239]">
                    Supply Chain Planning &amp; Logistics Execution
                  </h2>
                  <p className="text-[#466380]">
                    Connecting enterprise technology with operational logistics to eliminate friction
                    and elevate end-to-end inventory visibility.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {[
                    {
                      icon: Workflow,
                      tag: 'Planning',
                      title: 'Integrated Business Planning (S&OP / SAP IBP)',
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
                      title: 'Procure-to-Pay (P2P) & SAP Ariba Automation',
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
                      title: 'Warehouse Management & SAP EWM / TM Fulfillment',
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
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E3F4FD] border border-[#B0D7F2] text-[#0E7490]">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0E8A91]">
                              {card.tag}
                            </span>
                            <h3 className="text-xl font-extrabold text-[#0B2239]">{card.title}</h3>
                          </div>
                        </div>
                        <p className="text-sm text-[#365472] leading-relaxed">{card.desc}</p>
                        <ul className="space-y-2 text-sm text-[#284766]">
                          {card.bullets.map((b) => (
                            <li key={b} className="flex items-center gap-2">
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0E8A91]" />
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
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#0E8A91]">
                    Delivery Models
                  </p>
                  <h2 className="text-3xl font-extrabold text-[#0B2239]">
                    Dedicated Offshore Engineering Pods &amp; 24/7 AMS
                  </h2>
                  <p className="text-[#466380]">
                    Flexible engagement models with sprint transparency, time-zone aligned technical
                    leads, and guaranteed production SLAs.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <div className="glass-panel rounded-3xl p-8 space-y-5">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0E8A91]">
                      Agile Sprints
                    </span>
                    <h3 className="text-2xl font-extrabold text-[#0B2239]">
                      Dedicated Offshore Engineering Pods
                    </h3>
                    <p className="text-sm text-[#365472] leading-relaxed">
                      Turnkey remote pods comprising Solution Architects, Senior SAP / Salesforce /
                      SaaS Engineers, QA Automation Leads, and Scrum Masters aligned to your
                      timezone.
                    </p>
                    <ul className="space-y-2.5 text-sm text-[#284766]">
                      {[
                        'Timezone-Aligned Daily Standups & Sprint Demos',
                        'Direct Slack / Microsoft Teams & Jira Integration',
                        'Transparent Sprint Velocity & Peer Code Reviews',
                        'Zero Overhead Scalability via ProCXel Bench'
                      ].map((pt) => (
                        <li key={pt} className="flex items-center gap-2.5">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0E8A91]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="glass-panel rounded-3xl p-8 space-y-5">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0E8A91]">
                      Managed SLA
                    </span>
                    <h3 className="text-2xl font-extrabold text-[#0B2239]">
                      Application Managed Services (AMS)
                    </h3>
                    <p className="text-sm text-[#365472] leading-relaxed">
                      Round-the-clock application operations across SAP ECC/S/4HANA, Salesforce CRM,
                      and custom SaaS platforms with SLA-backed continuous optimization.
                    </p>
                    <ul className="space-y-2.5 text-sm text-[#284766]">
                      {[
                        'Tier 1, Tier 2, and Tier 3 Support Coverage',
                        'SLA-Backed Incident Response & Resolution Timelines',
                        'Continuous Performance & Database Tuning',
                        'Monthly Executive Governance & SLA Scorecards'
                      ].map((pt) => (
                        <li key={pt} className="flex items-center gap-2.5">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0E8A91]" />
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

      {/* CONNECTED 4-PHASE HORIZONTAL DELIVERY STEPPER */}
      <section className="relative border-t border-[#C5DFF3] bg-[#F6FAFF] py-24">
        <div className="pointer-events-none absolute inset-0 bg-editorial-grid" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#0E8A91]">
              Governance &amp; Execution
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2239]">
              Structured Delivery, Guaranteed Outcomes
            </h2>
          </div>

          <div className="relative mt-14">
            <div
              className="hidden lg:block absolute top-8 left-10 right-10 h-[2px] bg-gradient-to-r from-[#0E8A91] via-[#0284C7] to-[#1F4E82]"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {DELIVERY_PHASES.map((step, idx) => (
                <div
                  key={step.phase}
                  className="relative rounded-3xl border border-[#CBE2F6] bg-white p-6 shadow-[0_12px_32px_-20px_rgba(11,45,82,0.16)]"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#0E7490] to-[#0284C7] font-mono text-sm font-bold text-white ring-4 ring-[#F6FAFF]">
                      0{idx + 1}
                    </div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0E7490]">
                      {step.phase}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#0B2239]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#466380]">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM CONSULTATION CTA */}
      <section className="border-t border-[#C5DFF3] bg-[#E8F4FD] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="glass-panel rounded-3xl p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#0E8A91]">
                Discuss Your Architecture
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2239]">
                Planning an SAP ECC → S/4HANA, Salesforce CRM, or SaaS initiative?
              </h2>
              <p className="text-sm sm:text-base text-[#466380]">
                Talk with our enterprise solution architects today for a tailored transformation
                blueprint and pod estimate.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/#contact"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0E7490] to-[#0284C7] px-6 py-3 text-sm font-semibold text-white hover:brightness-110 transition-all"
              >
                Submit Requirements
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href="mailto:info@prowessbridgetech.com"
                className="inline-flex items-center gap-2 rounded-full border border-[#B8D7F0] bg-white px-5 py-3 text-sm font-semibold text-[#0B2239] hover:border-[#0284C7] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#0E7490]" />
                info@prowessbridgetech.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
