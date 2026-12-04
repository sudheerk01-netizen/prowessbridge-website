import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  Cpu,
  GraduationCap,
  MapPin,
  Radio,
  RotateCcw,
  Scale,
  Search,
  Sparkles,
  TrendingUp,
  Zap
} from 'lucide-react';
import JobDrawer from '../components/JobDrawer';
import { FALLBACK_JOBS, type CareerTrack, type JobOpening } from '../data/jobsData';
import { fetchLiveJobs } from '../utils/hrmsApi';

const CULTURE_PILLARS = [
  {
    icon: Zap,
    title: 'High-Velocity Programs',
    desc: 'Deliver SAP ECC-to-S/4HANA, Salesforce CRM, SaaS platforms, and enterprise operations globally.'
  },
  {
    icon: GraduationCap,
    title: 'Sponsored Certifications',
    desc: 'Continuous upskilling across SAP BTP, S/4HANA, Salesforce, AWS, Azure, and industry credentials.'
  },
  {
    icon: Scale,
    title: 'Hybrid Flexibility',
    desc: 'Modern work models blending India delivery hub collaboration with remote autonomy.'
  },
  {
    icon: TrendingUp,
    title: 'Fast-Track Growth',
    desc: 'Transparent career ladders, mentorship by principal architects, and merit-based progression.'
  }
];

const IT_POOL_JOB: JobOpening = {
  id: 'PB-IT-TALENT-POOL',
  title: 'IT & Technology Talent Pool — SAP / Salesforce / CRM / SaaS / Cloud',
  track: 'it',
  department: 'IT & Enterprise Technology Practice',
  deptKey: 'sap',
  location: 'India Delivery Hub / Hybrid / Remote',
  locKey: 'hybrid',
  employmentType: 'Full-Time / C2H',
  experience: 'All Seniority Levels (3–18+ Years)',
  expOverall: '3–18+ Years',
  expSpecial: 'SAP ECC–S/4HANA • Salesforce • CRM • SaaS • Cloud',
  urgent: false,
  description:
    'Submit your profile to our IT & Technology talent bench across all SAP modules (ECC to S/4HANA & BRIM), Salesforce & CRM development, multi-tenant SaaS engineering, Cloud/DevOps, and Data/QA.',
  responsibilities: [
    'Priority matching against SAP ECC/S/4HANA, BRIM, Salesforce, CRM, and SaaS mandates',
    'Direct technical evaluation by ProwessBridge enterprise architects',
    'Access to permanent, contract-to-hire (C2H), and dedicated offshore pod roles'
  ],
  preferred: 'SAP S/4HANA | SAP ECC | BRIM | Salesforce Apex/LWC/CPQ | React/Node/Python | AWS/Azure/GCP',
  tags: ['SAP ECC–S/4HANA', 'SAP BRIM', 'Salesforce CRM', 'SaaS Engineering', 'Multi-Cloud']
};

const NON_IT_POOL_JOB: JobOpening = {
  id: 'PB-NONIT-TALENT-POOL',
  title: 'Non-IT & Domain Talent Pool — Supply Chain / Industrial / BFSI / Ops',
  track: 'non-it',
  department: 'ProCXel Non-IT Recruitment Desk',
  deptKey: 'ops',
  location: 'India / Hybrid / Global Client Sites',
  locKey: 'hybrid',
  employmentType: 'Permanent / Contract',
  experience: 'Mid to Executive Leadership (3–20+ Years)',
  expOverall: '3–20+ Years',
  expSpecial: 'Supply Chain • Manufacturing • BFSI • Healthcare • Retail • HR',
  urgent: false,
  description:
    'Submit your resume to our dedicated Non-IT sector desks covering Supply Chain & Logistics, Manufacturing & Plant Operations, Banking & Financial Services (BFSI), Healthcare/Pharma, Retail/FMCG, and Corporate Functions.',
  responsibilities: [
    'Direct alignment with ProCXel Non-IT hiring mandates across India and GCC enterprises',
    'Dedicated sector specialist screening for functional and leadership roles',
    'Priority shortlisting for permanent lateral and executive placements'
  ],
  preferred: 'S&OP | Procurement (P2P) | Plant Operations | Six Sigma | BFSI Risk/Compliance | Pharma Ops | HRBP',
  tags: ['Supply Chain & Logistics', 'Manufacturing & Ops', 'BFSI & Finance', 'Healthcare & Pharma', 'Retail & HR']
};

const NON_IT_DOMAINS = [
  'Supply Chain, Logistics & S&OP Planning',
  'Manufacturing, Plant Ops & Industrial Quality',
  'Banking, Financial Services, Risk & Audit (BFSI)',
  'Healthcare, Life Sciences & Pharma Operations',
  'Retail, Merchandising & Category Management',
  'Human Resources, Talent Acquisition & Corporate Ops'
];

export default function CareersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get('track');
  const [selectedTrack, setSelectedTrack] = useState<CareerTrack | null>(
    initialParam === 'it' || initialParam === 'non-it' ? initialParam : null
  );

  const [jobs, setJobs] = useState<JobOpening[]>(FALLBACK_JOBS);
  const [dataSource, setDataSource] = useState<'syncing' | 'live' | 'fallback'>('syncing');
  const [query, setQuery] = useState('');
  const [locFilter, setLocFilter] = useState<'all' | 'hybrid' | 'remote'>('all');
  const [drawerJob, setDrawerJob] = useState<JobOpening | null>(null);
  const [drawerTab, setDrawerTab] = useState<'overview' | 'apply'>('overview');

  useEffect(() => {
    let mounted = true;
    fetchLiveJobs().then(({ jobs: fetched, source }) => {
      if (!mounted) return;
      setJobs(fetched);
      setDataSource(source);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const itJobs = useMemo(() => jobs.filter((j) => j.track === 'it'), [jobs]);
  const nonItJobs = useMemo(() => jobs.filter((j) => j.track === 'non-it'), [jobs]);

  const activeTrackJobs = useMemo(() => {
    if (!selectedTrack) return [];
    const base = selectedTrack === 'it' ? itJobs : nonItJobs;
    const q = query.trim().toLowerCase();
    return base.filter((job) => {
      const matchesQuery =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.department.toLowerCase().includes(q) ||
        job.description.toLowerCase().includes(q) ||
        job.id.toLowerCase().includes(q) ||
        job.tags.some((t) => t.toLowerCase().includes(q));
      const matchesLoc =
        locFilter === 'all' ||
        job.locKey === locFilter ||
        job.location.toLowerCase().includes(locFilter);
      return matchesQuery && matchesLoc;
    });
  }, [selectedTrack, itJobs, nonItJobs, query, locFilter]);

  const chooseTrack = (track: CareerTrack | null) => {
    setSelectedTrack(track);
    setQuery('');
    setLocFilter('all');
    if (track) {
      setSearchParams({ track }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const openDrawer = (job: JobOpening, tab: 'overview' | 'apply') => {
    setDrawerJob(job);
    setDrawerTab(tab);
  };

  return (
    <div className="bg-[#EEF6FC] text-[#0B2239]">
      {/* HERO & CULTURE VALUES */}
      <section className="bg-ice-hero relative overflow-hidden border-b border-[#C5DFF3] pt-14 pb-16">
        <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-65" />
        <div className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-[#38BDF8]/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 font-mono text-xs text-[#4F6D8A]">
            <Link to="/" className="hover:text-[#0E7490] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#0E7490]">Careers</span>
          </div>

          <div className="mt-6 max-w-3xl space-y-4">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#0E8A91]">
              Careers at ProwessBridge &amp; ProCXel
            </p>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0B2239] leading-tight">
              Explore Current Openings by Career Track.
            </h1>
            <p className="text-base sm:text-lg text-[#365472] leading-relaxed">
              Select either <strong className="text-[#0B2239]">IT &amp; Technology</strong> or{' '}
              <strong className="text-[#0B2239]">Non-IT &amp; Functional Domains</strong> below to
              open only the current requisitions tailored to your background.
            </p>
          </div>

          {/* 4 Culture Pillars */}
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CULTURE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="glass-panel rounded-2xl p-5 space-y-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#B0D7F2] bg-[#E3F4FD] text-[#0E7490]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h2 className="text-sm font-bold text-[#0B2239]">{pillar.title}</h2>
                  <p className="text-xs leading-relaxed text-[#466380]">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INTERACTIVE IT vs NON-IT CAREERS GATEWAY & TRACK VIEW */}
      <section className="py-20 bg-[#EEF6FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Header + Live HRMS Sync Indicator */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#0E8A91]">
                {selectedTrack
                  ? selectedTrack === 'it'
                    ? 'IT & Technology Openings'
                    : 'Non-IT & Domain Openings'
                  : 'Step 1 • Choose Your Track'}
              </p>
              <h2 className="mt-1.5 text-3xl font-extrabold text-[#0B2239]">
                {selectedTrack
                  ? selectedTrack === 'it'
                    ? 'Current IT & Technology Requisitions'
                    : 'Current Non-IT & Functional Requisitions'
                  : 'Select IT or Non-IT Openings'}
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#BDD9F0] bg-white/85 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#1D3E5E] self-start sm:self-auto">
              <Radio
                className={`h-3.5 w-3.5 ${
                  dataSource === 'live'
                    ? 'text-emerald-600'
                    : dataSource === 'syncing'
                      ? 'text-[#0284C7] animate-pulse'
                      : 'text-[#587492]'
                }`}
              />
              {dataSource === 'live'
                ? 'Synced Live with ProCXel HRMS'
                : dataSource === 'syncing'
                  ? 'Syncing Live Openings...'
                  : 'Verified Practice Requisitions'}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {!selectedTrack ? (
              /* GATEWAY VIEW: ONLY SHOWS THE 2 CLEAN TRACK SELECTION CARDS (NO MIXED DUMP!) */
              <motion.div
                key="track-selector"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 gap-6 lg:grid-cols-2"
              >
                {/* IT TRACK CARD */}
                <button
                  type="button"
                  onClick={() => chooseTrack('it')}
                  className="group text-left glass-panel glass-panel-hover rounded-3xl p-8 sm:p-9 space-y-6 cursor-pointer border-t-4 border-t-[#0284C7]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#B0D7F2] bg-[#E3F4FD] text-[#0E7490] group-hover:bg-[#0284C7] group-hover:text-white transition-colors">
                      <Cpu className="h-7 w-7" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BDE0F7] bg-[#E3F4FD] px-3.5 py-1 font-mono text-xs font-bold text-[#0E7490]">
                      {itJobs.length} Current Opening{itJobs.length === 1 ? '' : 's'}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#0E8A91]">
                      Technology &amp; Engineering Track
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B2239]">
                      IT Openings
                    </h3>
                    <p className="text-sm sm:text-base text-[#466380] leading-relaxed">
                      Open roles across SAP ECC &amp; S/4HANA (all modules &amp; BRIM), Salesforce
                      &amp; CRM development, multi-tenant SaaS engineering, Cloud/DevOps, and Data.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {[
                      'SAP ECC → S/4HANA',
                      'SAP BRIM / FI-CA',
                      'Salesforce & CRM',
                      'SaaS & Full-Stack',
                      'Cloud & DevOps'
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-[#D4E6F6] bg-[#F4FAFF] px-2.5 py-1 text-xs font-semibold text-[#1D3E5E]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 flex items-center justify-between border-t border-[#D4E6F6]">
                    <span className="text-sm font-bold text-[#0E7490] group-hover:text-[#0284C7] transition-colors">
                      Open IT Current Openings
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E3F4FD] text-[#0E7490] group-hover:bg-[#0284C7] group-hover:text-white transition-colors">
                      <ArrowRight className="h-5 w-5" />
                    </span>
                  </div>
                </button>

                {/* NON-IT TRACK CARD */}
                <button
                  type="button"
                  onClick={() => chooseTrack('non-it')}
                  className="group text-left glass-panel glass-panel-hover rounded-3xl p-8 sm:p-9 space-y-6 cursor-pointer border-t-4 border-t-[#E63973]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#FBC7DA] bg-[#FFF0F6] text-[#C8235D] group-hover:bg-[#E63973] group-hover:text-white transition-colors">
                      <Building2 className="h-7 w-7" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FBC7DA] bg-[#FFF0F6] px-3.5 py-1 font-mono text-xs font-bold text-[#C8235D]">
                      {nonItJobs.length > 0
                        ? `${nonItJobs.length} Current Opening${nonItJobs.length === 1 ? '' : 's'}`
                        : 'Talent Desk Open'}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#C8235D]">
                      Business &amp; Functional Track
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B2239]">
                      Non-IT Openings
                    </h3>
                    <p className="text-sm sm:text-base text-[#466380] leading-relaxed">
                      Specialized opportunities across Supply Chain &amp; Logistics, Manufacturing
                      &amp; Plant Ops, Banking/BFSI, Healthcare &amp; Pharma, Retail, and HR/Ops.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {[
                      'Supply Chain & S&OP',
                      'Manufacturing & Plant',
                      'BFSI & Finance',
                      'Healthcare & Pharma',
                      'Retail & HR Ops'
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-[#F8D6E4] bg-[#FFF8FB] px-2.5 py-1 text-xs font-semibold text-[#7A2043]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 flex items-center justify-between border-t border-[#D4E6F6]">
                    <span className="text-sm font-bold text-[#C8235D] group-hover:text-[#A61B4C] transition-colors">
                      Open Non-IT Current Openings
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF0F6] text-[#C8235D] group-hover:bg-[#E63973] group-hover:text-white transition-colors">
                      <ArrowRight className="h-5 w-5" />
                    </span>
                  </div>
                </button>
              </motion.div>
            ) : (
              /* SELECTED TRACK OPENINGS VIEW (ONLY IT OR ONLY NON-IT!) */
              <motion.div
                key={`track-${selectedTrack}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.25 }}
                className="space-y-7"
              >
                {/* Track Navigation & Switcher Strip */}
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#CBE2F6] bg-white/85 px-4 py-3 shadow-xs">
                  <button
                    type="button"
                    onClick={() => chooseTrack(null)}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#33506D] hover:text-[#0B2239] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4 text-[#0284C7]" />
                    Back to IT / Non-IT Selection
                  </button>

                  <div className="inline-flex rounded-xl border border-[#CBE2F6] bg-[#EFF7FD] p-1">
                    <button
                      type="button"
                      onClick={() => chooseTrack('it')}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                        selectedTrack === 'it'
                          ? 'bg-gradient-to-r from-[#0E7490] to-[#0284C7] text-white'
                          : 'text-[#33506D] hover:text-[#0B2239]'
                      }`}
                    >
                      <Cpu className="h-3.5 w-3.5" />
                      IT Openings ({itJobs.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => chooseTrack('non-it')}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                        selectedTrack === 'non-it'
                          ? 'bg-[#E63973] text-white'
                          : 'text-[#33506D] hover:text-[#0B2239]'
                      }`}
                    >
                      <Building2 className="h-3.5 w-3.5" />
                      Non-IT Openings ({nonItJobs.length})
                    </button>
                  </div>
                </div>

                {/* Search & Location Filter (shown when the chosen track has live roles) */}
                {(selectedTrack === 'it' ? itJobs.length : nonItJobs.length) > 0 && (
                  <div className="glass-panel rounded-2xl p-4 sm:p-5 space-y-4">
                    <div className="relative">
                      <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#587492]" />
                      <input
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder={
                          selectedTrack === 'it'
                            ? 'Search IT roles, SAP BRIM, S/4HANA, ABAP, BODS, Salesforce, SaaS...'
                            : 'Search Non-IT roles, Supply Chain, Manufacturing, BFSI, Pharma...'
                        }
                        className="w-full rounded-xl border border-[#BDD9F0] bg-white pl-11 pr-4 py-3 text-sm text-[#0B2239] placeholder-[#89A4BE] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-2">
                        {(['all', 'hybrid', 'remote'] as const).map((loc) => (
                          <button
                            key={loc}
                            type="button"
                            onClick={() => setLocFilter(loc)}
                            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer border ${
                              locFilter === loc
                                ? 'border-[#0284C7] bg-[#0B2239] text-white'
                                : 'border-[#CBE2F6] bg-white text-[#33506D] hover:border-[#0284C7]/60'
                            }`}
                          >
                            {loc === 'all'
                              ? 'All Work Models'
                              : loc === 'hybrid'
                                ? 'Hybrid (India Hub)'
                                : 'Remote'}
                          </button>
                        ))}
                      </div>
                      <span className="font-mono text-xs text-[#4F6D8A]">
                        Showing <strong className="text-[#0B2239]">{activeTrackJobs.length}</strong>{' '}
                        {selectedTrack === 'it' ? 'IT' : 'Non-IT'} Opening
                        {activeTrackJobs.length === 1 ? '' : 's'}
                      </span>
                    </div>
                  </div>
                )}

                {/* Track Openings List OR Clean Dedicated Empty/Talent State */}
                {activeTrackJobs.length === 0 ? (
                  (selectedTrack === 'it' ? itJobs.length : nonItJobs.length) > 0 ? (
                    <div className="glass-panel rounded-3xl p-12 text-center space-y-4">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#CBE2F6] bg-[#E8F4FD] text-[#0E7490]">
                        <Search className="h-5 w-5" />
                      </div>
                      <h3 className="text-xl font-bold text-[#0B2239]">
                        No {selectedTrack === 'it' ? 'IT' : 'Non-IT'} roles match your search
                      </h3>
                      <button
                        type="button"
                        onClick={() => {
                          setQuery('');
                          setLocFilter('all');
                        }}
                        className="inline-flex items-center gap-2 rounded-full border border-[#0284C7]/40 bg-[#E3F4FD] px-5 py-2.5 text-xs font-semibold text-[#0E7490] hover:bg-[#0284C7] hover:text-white transition-colors cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Clear Search &amp; Filters
                      </button>
                    </div>
                  ) : (
                    /* Dedicated Non-IT (or empty track) Priority Talent Desk */
                    <div className="glass-panel rounded-3xl p-8 sm:p-10 space-y-6 border-l-4 border-l-[#E63973]">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="space-y-2 max-w-2xl">
                          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#C8235D]">
                            <Sparkles className="h-3.5 w-3.5" />
                            ProCXel Non-IT Recruiting Desk • Live Intake Open
                          </div>
                          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B2239]">
                            No Public Non-IT Requisitions Posted Today — Priority Bench Open
                          </h3>
                          <p className="text-sm sm:text-base text-[#365472] leading-relaxed">
                            Many of our Non-IT executive and client mandates are filled directly
                            from our pre-screened ProCXel HRMS talent bench before public posting.
                            Submit your profile once to be matched immediately when new client
                            mandates go live.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => openDrawer(NON_IT_POOL_JOB, 'apply')}
                          className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#E63973] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(230,57,115,0.45)] hover:bg-[#D42461] transition-colors cursor-pointer"
                        >
                          Submit Non-IT Profile
                          <ArrowUpRight className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2 border-t border-[#D4E6F6]">
                        {NON_IT_DOMAINS.map((domain) => (
                          <div
                            key={domain}
                            className="rounded-xl border border-[#CBE2F6] bg-[#F4FAFF] px-4 py-3 text-xs font-semibold text-[#1D3E5E]"
                          >
                            {domain}
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                ) : (
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {activeTrackJobs.map((job, idx) => {
                      const visibleTags = job.tags.slice(0, 5);
                      const extraTagCount = Math.max(0, job.tags.length - 5);

                      return (
                        <motion.article
                          key={job.id}
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: idx * 0.04 }}
                          className="glass-panel glass-panel-hover flex flex-col justify-between rounded-3xl p-6 sm:p-7 space-y-6"
                        >
                          <div className="space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-2">
                                {job.urgent && (
                                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FBC7DA] bg-[#FFF0F6] px-2.5 py-0.5 text-[11px] font-bold text-[#C8235D]">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#E63973]" />
                                    Priority
                                  </span>
                                )}
                                <span className="rounded-full border border-[#BDE0F7] bg-[#E3F4FD] px-2.5 py-0.5 text-[11px] font-bold text-[#0E7490]">
                                  {job.department}
                                </span>
                                <span className="rounded-full border border-[#D4E6F6] bg-[#F4FAFF] px-2.5 py-0.5 text-[11px] font-medium text-[#33506D]">
                                  {job.employmentType}
                                </span>
                              </div>
                              <span className="font-mono text-[11px] font-semibold text-[#587492]">
                                #{job.id}
                              </span>
                            </div>

                            <div>
                              <h3 className="text-xl font-extrabold text-[#0B2239] leading-snug">
                                {job.title}
                              </h3>
                              <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#4F6D8A]">
                                <span className="inline-flex items-center gap-1.5">
                                  <MapPin className="h-3.5 w-3.5 text-[#0E8A91]" />
                                  {job.location}
                                </span>
                                <span className="inline-flex items-center gap-1.5">
                                  <Briefcase className="h-3.5 w-3.5 text-[#0E8A91]" />
                                  {job.experience}
                                </span>
                              </div>
                              <p className="mt-3 text-sm leading-relaxed text-[#365472] line-clamp-3">
                                {job.description}
                              </p>
                            </div>

                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {visibleTags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-lg border border-[#D4E6F6] bg-[#F4FAFF] px-2.5 py-1 text-xs font-semibold text-[#1D3E5E]"
                                >
                                  {tag}
                                </span>
                              ))}
                              {extraTagCount > 0 && (
                                <button
                                  type="button"
                                  onClick={() => openDrawer(job, 'overview')}
                                  className="rounded-lg border border-[#BDE0F7] bg-[#E3F4FD] px-2.5 py-1 text-xs font-bold text-[#0E7490] hover:bg-[#0284C7] hover:text-white transition-colors cursor-pointer"
                                >
                                  +{extraTagCount} more
                                </button>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D4E6F6] pt-5">
                            <button
                              type="button"
                              onClick={() => openDrawer(job, 'overview')}
                              className="text-xs font-bold text-[#33506D] hover:text-[#0E7490] transition-colors cursor-pointer"
                            >
                              View Scope &amp; Responsibilities →
                            </button>
                            <button
                              type="button"
                              onClick={() => openDrawer(job, 'apply')}
                              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0E7490] to-[#0284C7] px-4 py-2 text-xs font-semibold text-white hover:brightness-110 transition-all cursor-pointer"
                            >
                              Quick Apply
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </motion.article>
                      );
                    })}
                  </div>
                )}

                {/* Track-Specific General Talent Pool Card (only for active track when roles exist) */}
                {activeTrackJobs.length > 0 && (
                  <div
                    className={`glass-panel rounded-3xl p-7 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border-l-4 ${
                      selectedTrack === 'it' ? 'border-l-[#0284C7]' : 'border-l-[#E63973]'
                    }`}
                  >
                    <div className="space-y-1.5 max-w-2xl">
                      <div
                        className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] ${
                          selectedTrack === 'it' ? 'text-[#0E7490]' : 'text-[#C8235D]'
                        }`}
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        {selectedTrack === 'it' ? 'IT Talent Bench' : 'Non-IT Talent Bench'}
                      </div>
                      <h3 className="text-xl font-extrabold text-[#0B2239]">
                        {selectedTrack === 'it'
                          ? 'Looking for another SAP module, Salesforce CRM, or SaaS engineering role?'
                          : 'Looking for another Non-IT leadership or operations mandate?'}
                      </h3>
                      <p className="text-sm text-[#466380]">
                        Submit your CV directly to our{' '}
                        {selectedTrack === 'it' ? 'IT Architecture' : 'Non-IT Domain'} talent pool
                        for priority matching.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        openDrawer(selectedTrack === 'it' ? IT_POOL_JOB : NON_IT_POOL_JOB, 'apply')
                      }
                      className={`shrink-0 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-all cursor-pointer ${
                        selectedTrack === 'it'
                          ? 'bg-gradient-to-r from-[#0E7490] to-[#0284C7] hover:brightness-110'
                          : 'bg-[#E63973] hover:bg-[#D42461]'
                      }`}
                    >
                      Submit {selectedTrack === 'it' ? 'IT' : 'Non-IT'} Profile
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* SLIDE-OVER JOB DETAILS & QUICK APPLY DRAWER */}
      <JobDrawer
        job={drawerJob}
        initialTab={drawerTab}
        onClose={() => setDrawerJob(null)}
      />
    </div>
  );
}
