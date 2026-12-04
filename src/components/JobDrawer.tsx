import { useEffect, useRef, useState, type DragEvent, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Clock,
  FileText,
  Mail,
  MapPin,
  Send,
  Sparkles,
  Upload,
  X
} from 'lucide-react';
import type { JobOpening } from '../data/jobsData';
import { submitCareerApplication, type CareerApplicationResult } from '../utils/hrmsApi';
import { formatBytes } from '../utils/atsEngine';

interface JobDrawerProps {
  job: JobOpening | null;
  initialTab?: 'overview' | 'apply';
  onClose: () => void;
}

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_EXTS = ['pdf', 'docx', 'doc'];

export default function JobDrawer({ job, initialTab = 'overview', onClose }: JobDrawerProps) {
  const [tab, setTab] = useState<'overview' | 'apply'>(initialTab);
  const [domain, setDomain] = useState('SAP Practice (BRIM, S/4HANA, FI-CA, CC, CI, Mediation, ABAP, BODS)');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [experience, setExperience] = useState('');
  const [noticePeriod, setNoticePeriod] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [currentCompany, setCurrentCompany] = useState('');
  const [consent, setConsent] = useState(true);

  const [cvFile, setCvFile] = useState<File | null>(null);
  const [cvError, setCvError] = useState('');
  const [clFile, setClFile] = useState<File | null>(null);
  const [clError, setClError] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<CareerApplicationResult | null>(null);

  const cvInputRef = useRef<HTMLInputElement>(null);
  const clInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTab(initialTab);
    setResult(null);
    setCvError('');
    setClError('');
  }, [job, initialTab]);

  useEffect(() => {
    if (!job) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [job, onClose]);

  const validateAndSetFile = (file: File | undefined, kind: 'cv' | 'cl') => {
    if (!file) return;
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    const setErr = kind === 'cv' ? setCvError : setClError;
    const setTarget = kind === 'cv' ? setCvFile : setClFile;

    if (!ALLOWED_EXTS.includes(ext)) {
      setErr('Only PDF, DOCX, or DOC formats are accepted.');
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setErr(`File size (${formatBytes(file.size)}) exceeds the 5 MB limit.`);
      return;
    }

    setErr('');
    setTarget(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>, kind: 'cv' | 'cl') => {
    e.preventDefault();
    validateAndSetFile(e.dataTransfer.files[0], kind);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!job) return;
    if (!cvFile) {
      setCvError('Please attach your Curriculum Vitae (CV) / Resume.');
      return;
    }

    setSubmitting(true);
    const res = await submitCareerApplication({
      jobId: job.id,
      jobTitle: job.title,
      domain,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      location: location.trim(),
      experience,
      noticePeriod,
      linkedinUrl: linkedinUrl.trim(),
      currentCompany: currentCompany.trim(),
      cvFile,
      coverLetterFile: clFile
    });
    setResult(res);
    setSubmitting(false);
  };

  return (
    <AnimatePresence>
      {job && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#02050B]/80 backdrop-blur-sm"
          />

          {/* Slide-Over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 36 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-white/10 bg-[#060D1A] text-slate-200 shadow-2xl"
          >
            {/* Sticky Header */}
            <div className="border-b border-white/[0.08] bg-[#040811]/95 px-6 py-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4ADCE2]">
                      #{job.id}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-slate-300">
                      {job.department}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-slate-300">
                      {job.employmentType}
                    </span>
                  </div>
                  <h3 className="mt-2 text-xl font-bold text-white leading-snug">{job.title}</h3>
                  <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#4ADCE2]" />
                      {job.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="h-3.5 w-3.5 text-[#4ADCE2]" />
                      {job.experience}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close role drawer"
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-2 text-slate-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Drawer Mode Tabs */}
              <div className="mt-5 grid grid-cols-2 rounded-xl border border-white/[0.08] bg-[#081120] p-1">
                {(['overview', 'apply'] as const).map((t) => {
                  const active = tab === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTab(t)}
                      className={`relative rounded-lg py-2 text-xs font-semibold transition-colors cursor-pointer ${
                        active ? 'text-[#040811]' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="drawer-tab-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          className="absolute inset-0 rounded-lg bg-[#2CAAB0]"
                        />
                      )}
                      <span className="relative">
                        {t === 'overview' ? 'Role Overview & Scope' : 'Quick Apply & Upload CV'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {tab === 'overview' ? (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="rounded-xl border border-white/[0.08] bg-[#081120] p-3.5">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        Overall Experience
                      </div>
                      <div className="mt-1 text-sm font-semibold text-white">{job.expOverall}</div>
                    </div>
                    <div className="rounded-xl border border-white/[0.08] bg-[#081120] p-3.5">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        Specialization
                      </div>
                      <div className="mt-1 text-sm font-semibold text-white">{job.expSpecial}</div>
                    </div>
                    <div className="rounded-xl border border-white/[0.08] bg-[#081120] p-3.5">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        Engagement Model
                      </div>
                      <div className="mt-1 text-sm font-semibold text-white">{job.employmentType}</div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-slate-300">
                      Role Summary
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{job.description}</p>
                  </div>

                  {job.responsibilities.length > 0 && (
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-slate-300">
                        Key Responsibilities &amp; Integration Scope
                      </h4>
                      <ul className="mt-3 space-y-2.5">
                        {job.responsibilities.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4ADCE2]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {job.preferred && (
                    <div className="rounded-2xl border border-[#4ADCE2]/25 bg-[#2CAAB0]/10 p-4">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4ADCE2]">
                        <Sparkles className="h-3.5 w-3.5" />
                        Preferred &amp; Advantageous
                      </div>
                      <p className="mt-1.5 text-sm text-slate-200">{job.preferred}</p>
                    </div>
                  )}

                  {job.tags.length > 0 && (
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Complete Skill Stack
                      </h4>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {job.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-slate-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setTab('apply')}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#2CAAB0] px-5 py-3.5 text-sm font-semibold text-[#040811] hover:bg-[#4ADCE2] transition-colors cursor-pointer"
                    >
                      Proceed to Application Form
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ) : result ? (
                <div className="rounded-2xl border border-white/10 bg-[#081120] p-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white">
                        {result.deliveredToHrms
                          ? 'Application Transmitted to ProCXel HRMS'
                          : 'Application Prepared — Direct Email Fallback'}
                      </h4>
                      <p className="mt-1 font-mono text-xs text-[#4ADCE2]">
                        Reference ID: #{result.referenceId}
                      </p>
                      <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                        {result.deliveredToHrms ? (
                          <>
                            Thank you for applying for <strong className="text-white">{job.title}</strong>.
                            Your profile has been logged directly in our ProCXel HRMS careers inbox.
                          </>
                        ) : (
                          <>
                            We could not reach the live ProCXel HRMS endpoint from this network.
                            Click below to send your pre-filled application directly to{' '}
                            <strong className="text-white">careers@prowessbridgetech.com</strong> and
                            attach your CV file.
                          </>
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/[0.08] bg-[#040811] p-4 flex items-start gap-3 text-xs text-slate-300">
                    <Clock className="h-4 w-4 text-[#4ADCE2] shrink-0 mt-0.5" />
                    <span>
                      <strong>Next Steps:</strong> Our technical recruiting panel reviews incoming
                      applications within <strong>48 to 72 business hours</strong>. Shortlisted
                      candidates are contacted directly by email or phone.
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {!result.deliveredToHrms && (
                      <a
                        href={result.mailtoFallbackUrl}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#2CAAB0] px-5 py-2.5 text-sm font-semibold text-[#040811] hover:bg-[#4ADCE2] transition-colors"
                      >
                        <Mail className="h-4 w-4" />
                        Send via Email Now
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={onClose}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
                    >
                      Browse More Openings
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      Primary Practice Domain *
                    </label>
                    <select
                      value={domain}
                      onChange={(e) => setDomain(e.target.value)}
                      className="w-full rounded-xl border border-white/12 bg-[#081120] px-3.5 py-2.5 text-sm text-white focus:border-[#4ADCE2] focus:outline-none"
                    >
                      <option value="SAP Practice (BRIM, S/4HANA, FI-CA, CC, CI, Mediation, ABAP, BODS)">
                        SAP Practice (BRIM, S/4HANA, FI-CA, CC, CI, Mediation, ABAP, BODS)
                      </option>
                      <option value="Cloud & Software Engineering (React, Node, Python, AWS, DevOps)">
                        Cloud &amp; Software Engineering (React, Node, Python, AWS, DevOps)
                      </option>
                      <option value="Supply Chain & Operations (S&OP, P2P Automation, Logistics)">
                        Supply Chain &amp; Operations (S&amp;OP, P2P Automation, Logistics)
                      </option>
                      <option value="ProCXel Talent Acquisition & Recruitment">
                        ProCXel Talent Acquisition &amp; Recruitment
                      </option>
                      <option value="Other Specialized Enterprise Consulting">
                        Other Specialized Enterprise Consulting
                      </option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-white/12 bg-[#081120] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#4ADCE2] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@email.com"
                        className="w-full rounded-xl border border-white/12 bg-[#081120] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#4ADCE2] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-xl border border-white/12 bg-[#081120] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#4ADCE2] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                        Current Location / City *
                      </label>
                      <input
                        type="text"
                        required
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="e.g. Hyderabad, Bengaluru"
                        className="w-full rounded-xl border border-white/12 bg-[#081120] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#4ADCE2] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                        Total Relevant Experience *
                      </label>
                      <select
                        required
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        className="w-full rounded-xl border border-white/12 bg-[#081120] px-3.5 py-2.5 text-sm text-white focus:border-[#4ADCE2] focus:outline-none"
                      >
                        <option value="">Select experience</option>
                        <option value="0-3 Years">0–3 Years</option>
                        <option value="4-6 Years">4–6 Years</option>
                        <option value="7-9 Years">7–9 Years</option>
                        <option value="10+ Years (Senior / Lead / Architect)">
                          10+ Years (Senior / Lead / Architect)
                        </option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                        Notice Period *
                      </label>
                      <select
                        required
                        value={noticePeriod}
                        onChange={(e) => setNoticePeriod(e.target.value)}
                        className="w-full rounded-xl border border-white/12 bg-[#081120] px-3.5 py-2.5 text-sm text-white focus:border-[#4ADCE2] focus:outline-none"
                      >
                        <option value="">Select notice period</option>
                        <option value="Immediate Joiner">Immediate Joiner</option>
                        <option value="15 Days">15 Days</option>
                        <option value="30 Days">30 Days</option>
                        <option value="45 Days">45 Days</option>
                        <option value="60+ Days">60+ Days</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                        LinkedIn Profile URL
                      </label>
                      <input
                        type="url"
                        value={linkedinUrl}
                        onChange={(e) => setLinkedinUrl(e.target.value)}
                        placeholder="https://linkedin.com/in/..."
                        className="w-full rounded-xl border border-white/12 bg-[#081120] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#4ADCE2] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                        Current Company / CTC
                      </label>
                      <input
                        type="text"
                        value={currentCompany}
                        onChange={(e) => setCurrentCompany(e.target.value)}
                        placeholder="Optional"
                        className="w-full rounded-xl border border-white/12 bg-[#081120] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#4ADCE2] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* CV Dropzone */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      Curriculum Vitae (CV) / Resume * (PDF, DOCX, DOC • Max 5MB)
                    </label>
                    <div
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => handleDrop(e, 'cv')}
                      onClick={() => cvInputRef.current?.click()}
                      className="rounded-2xl border border-dashed border-white/20 bg-[#081120]/90 p-4 text-center hover:border-[#4ADCE2]/60 transition-colors cursor-pointer"
                    >
                      <input
                        ref={cvInputRef}
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="hidden"
                        onChange={(e) => validateAndSetFile(e.target.files?.[0], 'cv')}
                      />
                      {cvFile ? (
                        <div className="flex items-center justify-between gap-3 text-left">
                          <div className="flex items-center gap-3 min-w-0">
                            <FileText className="h-5 w-5 text-[#4ADCE2] shrink-0" />
                            <div className="min-w-0">
                              <div className="truncate text-sm font-semibold text-white">
                                {cvFile.name}
                              </div>
                              <div className="text-xs text-slate-400">{formatBytes(cvFile.size)}</div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setCvFile(null);
                              if (cvInputRef.current) cvInputRef.current.value = '';
                            }}
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
                            aria-label="Remove CV file"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-1">
                          <Upload className="mx-auto h-5 w-5 text-[#4ADCE2]" />
                          <p className="text-xs font-medium text-slate-200">
                            Click to browse or drag &amp; drop your CV here
                          </p>
                          <p className="text-[11px] text-slate-500">PDF, DOCX, or DOC up to 5 MB</p>
                        </div>
                      )}
                    </div>
                    {cvError && <p className="mt-1.5 text-xs text-rose-400">{cvError}</p>}
                  </div>

                  {/* Cover Letter Dropzone */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      Cover Letter (Optional • PDF, DOCX, DOC • Max 5MB)
                    </label>
                    <div
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => handleDrop(e, 'cl')}
                      onClick={() => clInputRef.current?.click()}
                      className="rounded-2xl border border-dashed border-white/15 bg-[#081120]/60 p-3.5 text-center hover:border-white/30 transition-colors cursor-pointer"
                    >
                      <input
                        ref={clInputRef}
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="hidden"
                        onChange={(e) => validateAndSetFile(e.target.files?.[0], 'cl')}
                      />
                      {clFile ? (
                        <div className="flex items-center justify-between gap-3 text-left">
                          <div className="flex items-center gap-3 min-w-0">
                            <FileText className="h-4 w-4 text-slate-300 shrink-0" />
                            <div className="min-w-0">
                              <div className="truncate text-xs font-semibold text-white">
                                {clFile.name}
                              </div>
                              <div className="text-[11px] text-slate-400">
                                {formatBytes(clFile.size)}
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setClFile(null);
                              if (clInputRef.current) clInputRef.current.value = '';
                            }}
                            className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
                            aria-label="Remove cover letter"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ) : (
                        <p className="text-xs text-slate-400">
                          Click or drop optional cover letter (PDF / Word)
                        </p>
                      )}
                    </div>
                    {clError && <p className="mt-1.5 text-xs text-rose-400">{clError}</p>}
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-slate-400 leading-relaxed cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      required
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 rounded border-white/20 bg-[#081120] accent-[#2CAAB0]"
                    />
                    <span>
                      I certify that the information provided is accurate and consent to ProwessBridge
                      Tech &amp; ProCXel processing my application for recruitment evaluation.
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#2CAAB0] px-5 py-3.5 text-sm font-semibold text-[#040811] hover:bg-[#4ADCE2] transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? 'Transmitting to ProCXel HRMS...' : 'Submit Application'}
                  </button>
                </form>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
