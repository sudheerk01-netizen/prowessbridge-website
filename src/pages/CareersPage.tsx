import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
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
import { FALLBACK_JOBS, type JobOpening } from '../data/jobsData';
import { fetchLiveJobs } from '../utils/hrmsApi';

const CULTURE_PILLARS = [
  {
    icon: Zap,
    title: 'High-Velocity Projects',
    desc: 'Deliver enterprise cloud systems, SAP BRIM & S/4HANA migrations, and control towers for global leaders.'
  },
  {
    icon: GraduationCap,
    title: 'Continuous Upskilling',
    desc: 'Sponsored technical certifications across SAP BTP, AWS, Azure, Google Cloud, and AI engineering.'
  },
  {
    icon: Scale,
    title: 'Hybrid Flexibility',
    desc: 'Modern work models blending India delivery hub collaboration with remote flexibility and balance.'
  },
  {
    icon: TrendingUp,
    title: 'Fast-Track Growth',
    desc: 'Transparent leadership pathways, mentorship by veteran solution architects, and merit-based progression.'
  }
];

type QuickFilterKey = 'all' | 'sap' | 'tech' | 'supply' | 'hybrid' | 'remote';

const QUICK_FILTERS: { key: QuickFilterKey; label: string }[] = [
  { key: 'all', label: 'All Openings' },
  { key: 'sap', label: 'SAP BRIM & S/4HANA' },
  { key: 'tech', label: 'Cloud & Engineering' },
  { key: 'supply', label: 'Supply Chain' },
  { key: 'hybrid', label: 'Hybrid (India Hub)' },
  { key: 'remote', label: 'Remote' }
];

const TALENT_POOL_JOB: JobOpening = {
  id: 'PB-TALENT-POOL',
  title: 'General Application — Enterprise Consulting Talent Pool',
  department: 'ProwessBridge & ProCXel Practice',
  deptKey: 'sap',
  location: 'India Delivery Hub / Hybrid / Remote',
  locKey: 'hybrid',
  employmentType: 'Full-Time / C2H',
  experience: 'All Seniority Levels (3–18+ Years)',
  expOverall: '3–18+ Years',
  expSpecial: 'SAP / Cloud / Supply Chain / BFSI',
  urgent: false,
  description:
    'We are constantly expanding our consulting pods across SAP S/4HANA & BRIM, Multi-Cloud Architecture, Data Engineering, Supply Chain, and ProCXel Recruitment. Submit your resume and our practice leads will reach out when matching client mandates open.',
  responsibilities: [
    'Priority matching against upcoming SAP S/4HANA, BRIM, BTP, and Cloud client requisitions',
    'Direct evaluation by ProwessBridge solution architects and ProCXel sector leads',
    'Access to permanent, contract-to-hire (C2H), and dedicated offshore pod roles'
  ],
  preferred: 'SAP S/4HANA | SAP BRIM | SAP BTP | AWS / Azure / GCP | React / Node / Python | S&OP',
  tags: ['SAP S/4HANA', 'SAP BRIM', 'Cloud Engineering', 'Supply Chain', 'Offshore Pods']
};

export default function CareersPage() {
  const [jobs, setJobs] = useState<JobOpening[]>(FALLBACK_JOBS);
  const [dataSource, setDataSource] = useState<'syncing' | 'live' | 'fallback'>('syncing');
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<QuickFilterKey>('all');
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

  const filteredJobs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((job) => {
      const matchesQuery =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.department.toLowerCase().includes(q) ||
        job.description.toLowerCase().includes(q) ||
        job.id.toLowerCase().includes(q) ||
        job.tags.some((t) => t.toLowerCase().includes(q));

      if (!matchesQuery) return false;
      if (activeFilter === 'all') return true;
      if (activeFilter === 'hybrid' || activeFilter === 'remote') {
        return job.locKey === activeFilter || job.location.toLowerCase().includes(activeFilter);
      }
      return job.deptKey === activeFilter;
    });
  }, [jobs, query, activeFilter]);

  const openDrawer = (job: JobOpening, tab: 'overview' | 'apply') => {
    setDrawerJob(job);
    setDrawerTab(tab);
  };

  return (
    <div className="bg-[#EEF6FC] text-[#0B2239]">
      {/* HERO & CULTURE VALUES */}
      <section className="bg-ice-hero relative overflow-hidden border-b border-[#C5DFF3] pt-14 pb-20">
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
              Current &amp; Urgent Openings
            </p>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0B2239] leading-tight">
              Work with Global Enterprises. Make a Measurable Impact.
            </h1>
            <p className="text-base sm:text-lg text-[#365472] leading-relaxed">
              Explore active requisitions across our certified SAP S/4HANA &amp; BRIM transformation
              pods and enterprise engineering practice. Apply directly to our ProCXel HRMS hiring
              desk.
            </p>
          </div>

          {/* 4 Culture Pillars */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CULTURE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="glass-panel rounded-2xl p-6 space-y-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#B0D7F2] bg-[#E3F4FD] text-[#0E7490]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="text-base font-bold text-[#0B2239]">{pillar.title}</h2>
                  <p className="text-xs leading-relaxed text-[#466380]">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ACTIVE OPENINGS BOARD */}
      <section className="py-20 bg-[#EEF6FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#0E8A91]">
                Active Requirements
              </p>
              <h2 className="mt-1.5 text-3xl font-extrabold text-[#0B2239]">
                Current &amp; Priority Requisitions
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

          {/* Search Bar & Quick Filter Pills */}
          <div className="glass-panel rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#587492]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by role, SAP module (BRIM, ABAP, BODS, EMIGALL, FI-CA), or ref code..."
                className="w-full rounded-xl border border-[#BDD9F0] bg-white pl-11 pr-4 py-3 text-sm text-[#0B2239] placeholder-[#89A4BE] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {QUICK_FILTERS.map((f) => {
                  const active = activeFilter === f.key;
                  return (
                    <button
                      key={f.key}
                      type="button"
                      onClick={() => setActiveFilter(f.key)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer border ${
                        active
                          ? 'border-[#0284C7] bg-[#0B2239] text-white'
                          : 'border-[#CBE2F6] bg-white text-[#33506D] hover:border-[#0284C7]/60 hover:text-[#0B2239]'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>

              <span className="font-mono text-xs text-[#4F6D8A]">
                Showing <strong className="text-[#0B2239]">{filteredJobs.length}</strong> Active Opening
                {filteredJobs.length === 1 ? '' : 's'}
              </span>
            </div>
          </div>

          {/* Scannable Job Cards Grid or 0-Results Empty State */}
          {filteredJobs.length === 0 ? (
            <div className="glass-panel rounded-3xl p-12 text-center space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#CBE2F6] bg-[#E8F4FD] text-[#0E7490]">
                <Search className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold text-[#0B2239]">No openings match your current filter</h3>
              <p className="text-sm text-[#466380] max-w-md mx-auto">
                Try clearing your search or switching practice filters—or submit your resume to our
                general consulting talent pool below.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveFilter('all');
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#0284C7]/40 bg-[#E3F4FD] px-5 py-2.5 text-xs font-semibold text-[#0E7490] hover:bg-[#0284C7] hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {filteredJobs.map((job, idx) => {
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
                      {/* Top Meta Badges */}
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

                      {/* Title & Summary */}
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

                      {/* Clean Scannable Skill Chips */}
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

                    {/* Footer Action Strip */}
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

          {/* Talent Pool General Application Banner */}
          <div className="glass-panel rounded-3xl p-7 sm:p-9 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border-l-4 border-l-[#E63973]">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#C8235D]">
                <Sparkles className="h-3.5 w-3.5" />
                Talent Pool Invitation
              </div>
              <h3 className="text-2xl font-extrabold text-[#0B2239]">
                Looking for another SAP module or Cloud leadership role?
              </h3>
              <p className="text-sm text-[#365472] leading-relaxed">
                We continuously expand our consulting pods. Submit your resume to our ProCXel talent
                pool and practice leads will reach out immediately when aligned client mandates
                open.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openDrawer(TALENT_POOL_JOB, 'apply')}
              className="shrink-0 inline-flex items-center gap-2 rounded-full bg-[#E63973] px-6 py-3 text-sm font-semibold text-white hover:bg-[#D42461] transition-colors cursor-pointer"
            >
              Submit General Profile
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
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
