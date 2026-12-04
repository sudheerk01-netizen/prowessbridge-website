import { useEffect, useMemo, useRef, useState, type DragEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  FileText,
  Lock,
  LogOut,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  X
} from 'lucide-react';
import { authenticateHrUser, type HrAuthSession } from '../utils/hrmsApi';
import {
  evaluateSingleResume,
  exportCandidatesCsv,
  extractContactMetadata,
  extractTargetKeywords,
  extractTextFromFile,
  formatBytes,
  type QueuedCvItem,
  type ScreenedCandidate
} from '../utils/atsEngine';

const SESSION_STORAGE_KEY = 'procxel_hr_auth_session_v2';

function loadSession(): HrAuthSession | null {
  try {
    const raw = sessionStorage.getItem(SESSION_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as HrAuthSession) : null;
  } catch {
    return null;
  }
}

export default function AtsConsolePage() {
  const [session, setSession] = useState<HrAuthSession | null>(() => loadSession());
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  // ATS Workbench State
  const [jobProfile, setJobProfile] = useState('');
  const [jdText, setJdText] = useState('');
  const [jdFileMeta, setJdFileMeta] = useState<{ name: string; size: number } | null>(null);
  const [jdParsing, setJdParsing] = useState(false);

  const [queuedCvs, setQueuedCvs] = useState<QueuedCvItem[]>([]);
  const [parsingCount, setParsingCount] = useState(0);
  const [pastedResume, setPastedResume] = useState('');

  const [candidates, setCandidates] = useState<ScreenedCandidate[]>([]);
  const [activeBatch, setActiveBatch] = useState<ScreenedCandidate[]>([]);
  const [activeBatchRole, setActiveBatchRole] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [notice, setNotice] = useState('');

  const jdFileRef = useRef<HTMLInputElement>(null);
  const cvFileRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Add robots noindex while on internal /ats route
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  const flashNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => {
      setNotice((prev) => (prev === msg ? '' : prev));
    }, 4000);
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    const res = await authenticateHrUser(email, password);
    setAuthLoading(false);

    if (!res.success) {
      setAuthError(res.error);
      return;
    }

    sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(res.session));
    setSession(res.session);
    setPassword('');
    flashNotice(`Welcome, ${res.session.displayIdentity} — ProCXel-Screener Unlocked.`);
  };

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
    setSession(null);
    setEmail('');
    setPassword('');
    flashNotice('HR session locked securely.');
  };

  const handleJdFile = async (file: File | undefined) => {
    if (!file) return;
    setJdParsing(true);
    try {
      const extracted = await extractTextFromFile(file);
      setJdText(extracted);
      setJdFileMeta({ name: file.name, size: file.size });
      if (!jobProfile.trim()) {
        const suggested = file.name
          .replace(/\.[^/.]+$/, '')
          .replace(/[-_]+/g, ' ')
          .replace(/\b(jd|job description)\b/gi, '')
          .replace(/\s+/g, ' ')
          .trim();
        if (suggested) {
          setJobProfile(suggested.replace(/\b\w/g, (l) => l.toUpperCase()));
        }
      }
      flashNotice(`Loaded JD "${file.name}" (${extracted.length} chars).`);
    } catch {
      flashNotice(`Could not parse "${file.name}". Please paste the JD text directly.`);
    } finally {
      setJdParsing(false);
    }
  };

  const handleAddCvFiles = async (fileList: FileList | File[]) => {
    const files = Array.from(fileList || []);
    if (!files.length) return;

    setParsingCount((c) => c + files.length);
    const added: QueuedCvItem[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      try {
        const text = await extractTextFromFile(file);
        const meta = extractContactMetadata(text, file.name);
        added.push({
          id: `cv_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 6)}`,
          fileName: file.name,
          fileSize: file.size,
          text,
          candidateName: meta.name,
          email: meta.email,
          phone: meta.phone,
          charCount: text.trim().length,
          status: text.trim().length > 25 ? 'Ready' : 'Low Text'
        });
      } catch {
        added.push({
          id: `cv_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 6)}`,
          fileName: file.name,
          fileSize: file.size,
          text: file.name,
          candidateName: file.name.replace(/\.[^/.]+$/, ''),
          email: 'Not found in CV',
          phone: 'Not found in CV',
          charCount: 0,
          status: 'Parse Warning'
        });
      } finally {
        setParsingCount((c) => Math.max(0, c - 1));
      }
    }

    setQueuedCvs((prev) => {
      const deduped = added.filter(
        (item) => !prev.some((p) => p.fileName === item.fileName && p.fileSize === item.fileSize)
      );
      return [...prev, ...deduped];
    });
    flashNotice(`Queued ${added.length} CV${added.length === 1 ? '' : 's'} for batch screening.`);
  };

  const handleRunScreening = () => {
    if (parsingCount > 0) {
      flashNotice('Please wait while uploaded CVs finish parsing.');
      return;
    }
    if (!jobProfile.trim()) {
      flashNotice('Enter the Job Profile / Position Title first.');
      return;
    }
    if (jdText.trim().length < 15) {
      flashNotice('Upload a JD file or paste at least 15 characters of Job Description text.');
      return;
    }

    const batchItems = [...queuedCvs];
    if (pastedResume.trim().length > 20) {
      const meta = extractContactMetadata(pastedResume, 'Pasted Resume');
      batchItems.push({
        id: `paste_${Date.now()}`,
        fileName: 'Pasted Text',
        fileSize: pastedResume.length,
        text: pastedResume,
        candidateName: meta.name,
        email: meta.email,
        phone: meta.phone,
        charCount: pastedResume.length,
        status: 'Ready'
      });
    }

    if (batchItems.length === 0) {
      flashNotice('Upload one or more Candidate CVs (or paste resume text) first.');
      return;
    }

    const targetTerms = extractTargetKeywords(jdText, jobProfile);
    const newlyScreened = batchItems.map((item, idx) =>
      evaluateSingleResume(
        item.text,
        { name: item.candidateName, email: item.email, phone: item.phone },
        targetTerms,
        jdText,
        jobProfile.trim(),
        item.fileName,
        idx
      )
    );

    newlyScreened.sort((a, b) => b.score - a.score);

    setCandidates((prev) => {
      const merged = [...prev];
      newlyScreened.forEach((res) => {
        const idx = merged.findIndex(
          (c) => c.fileName === res.fileName && c.role.toLowerCase() === res.role.toLowerCase()
        );
        if (idx >= 0) merged[idx] = res;
        else merged.push(res);
      });
      return merged.sort((a, b) => b.score - a.score);
    });

    setActiveBatch(newlyScreened);
    setActiveBatchRole(jobProfile.trim());
    setQueuedCvs([]);
    setPastedResume('');
    flashNotice(`Screened ${newlyScreened.length} CV${newlyScreened.length === 1 ? '' : 's'} against "${jobProfile.trim()}".`);

    window.setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const filteredLeaderboard = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return candidates;
    return candidates.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.role.toLowerCase().includes(q) ||
        c.fileName.toLowerCase().includes(q) ||
        c.recommendation.toLowerCase().includes(q)
    );
  }, [candidates, searchQuery]);

  const stats = useMemo(() => {
    const total = candidates.length;
    const strong = candidates.filter((c) => c.score >= 85).length;
    const avg = total
      ? Math.round(candidates.reduce((sum, c) => sum + c.score, 0) / total)
      : 0;
    return { total, strong, avg };
  }, [candidates]);

  const onDropJd = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    handleJdFile(e.dataTransfer.files[0]);
  };

  const onDropCvs = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    handleAddCvFiles(e.dataTransfer.files);
  };

  return (
    <div className="min-h-[82vh] bg-[#040811] py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Breadcrumb & Portal Title */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
              <Link to="/procxel" className="hover:text-[#FF5E95] transition-colors">
                ProCXel
              </Link>
              <span>/</span>
              <span className="text-[#4ADCE2]">Internal ATS Console</span>
            </div>
            <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2.5">
              <ShieldCheck className="h-7 w-7 text-[#4ADCE2]" />
              ProCXel-Screener Enterprise ATS
            </h1>
          </div>

          <a
            href="https://hrms.procxel.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[#FF5E95]/30 bg-[#E63973]/12 px-4 py-2.5 text-xs font-semibold text-[#FF5E95] hover:bg-[#E63973]/22 transition-colors"
          >
            Open ProCXel HRMS Portal
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Transient Toast Notification */}
        {notice && (
          <div className="rounded-xl border border-[#4ADCE2]/35 bg-[#2CAAB0]/12 px-4 py-3 text-sm text-slate-100 flex items-center gap-2.5">
            <Sparkles className="h-4 w-4 text-[#4ADCE2] shrink-0" />
            <span>{notice}</span>
          </div>
        )}

        {/* AUTHENTICATION GATE (STRICT LIVE HRMS VERIFICATION ONLY) */}
        {!session ? (
          <div className="mx-auto max-w-lg py-6">
            <div className="glass-panel rounded-3xl p-7 sm:p-9 space-y-6">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                  <Lock className="h-3 w-3" />
                  Restricted • Internal HR &amp; Directors Only
                </span>
                <h2 className="text-2xl font-bold text-white">ProCXel HRMS Sign In</h2>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Authenticate directly with your live ProCXel HRMS credentials (
                  <code className="text-slate-200">@procxel.com</code> or{' '}
                  <code className="text-slate-200">@prowessbridgetech.com</code>) to unlock batch
                  CV screening and shortlist export.
                </p>
              </div>

              {authError && (
                <div className="rounded-xl border border-rose-500/35 bg-rose-500/12 p-3.5 text-xs text-rose-200 flex items-start gap-2.5">
                  <AlertCircle className="h-4 w-4 shrink-0 text-rose-400 mt-0.5" />
                  <span>{authError}</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label
                    htmlFor="hr-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5"
                  >
                    Official Email / HRMS Username *
                  </label>
                  <input
                    id="hr-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@procxel.com"
                    className="w-full rounded-xl border border-white/12 bg-[#060D1A] px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-[#4ADCE2] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="hr-password"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5"
                  >
                    HRMS Password *
                  </label>
                  <div className="relative">
                    <input
                      id="hr-password"
                      type={showPass ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your HRMS password"
                      className="w-full rounded-xl border border-white/12 bg-[#060D1A] px-4 pr-11 py-3 text-sm text-white placeholder-slate-500 focus:border-[#4ADCE2] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((v) => !v)}
                      aria-label={showPass ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                    >
                      {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#2CAAB0] px-5 py-3.5 text-sm font-semibold text-[#040811] hover:bg-[#4ADCE2] transition-colors disabled:opacity-60 cursor-pointer"
                >
                  <ShieldCheck className="h-4 w-4" />
                  {authLoading ? 'Verifying with ProCXel HRMS...' : 'Unlock ATS Console'}
                </button>
              </form>

              <p className="text-[11px] text-slate-500 border-t border-white/[0.08] pt-4">
                Credentials are verified directly against{' '}
                <span className="font-mono text-slate-400">hrms.procxel.com/api/auth/login</span>.
                No passwords are stored in client code.
              </p>
            </div>
          </div>
        ) : (
          /* AUTHENTICATED MULTI-CV BATCH SCREENING WORKBENCH */
          <div className="space-y-8">
            {/* Active Session & Actions Bar */}
            <div className="glass-panel rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <div className="text-sm">
                  <span className="text-slate-400">Authorized Session: </span>
                  <strong className="text-white">{session.displayIdentity}</strong>
                  <span className="ml-2 font-mono text-xs text-slate-500">
                    (Signed in {session.loginTime})
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => exportCandidatesCsv(candidates)}
                  disabled={candidates.length === 0}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#4ADCE2]/35 bg-[#2CAAB0]/12 px-3.5 py-2 text-xs font-semibold text-[#4ADCE2] hover:bg-[#2CAAB0]/22 disabled:opacity-40 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export Shortlist CSV
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10 cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Lock &amp; Sign Out
                </button>
              </div>
            </div>

            {/* KPI Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="glass-panel rounded-2xl p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Screened CVs
                </div>
                <div className="mt-1 font-heading text-3xl font-extrabold text-white">
                  {stats.total}
                </div>
              </div>
              <div className="glass-panel rounded-2xl p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Strong Fit (≥ 85%)
                </div>
                <div className="mt-1 font-heading text-3xl font-extrabold text-emerald-400">
                  {stats.strong}
                </div>
              </div>
              <div className="glass-panel rounded-2xl p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Average Match Score
                </div>
                <div className="mt-1 font-heading text-3xl font-extrabold text-[#4ADCE2]">
                  {stats.avg}%
                </div>
              </div>
            </div>

            {/* Two-Column JD & Multi-CV Input Workbench */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Step 1: Job Profile & Target JD */}
              <div className="glass-panel rounded-3xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-white">1. Job Profile &amp; Target JD</h2>
                  <button
                    type="button"
                    onClick={() => {
                      setJobProfile('');
                      setJdText('');
                      setJdFileMeta(null);
                    }}
                    className="text-xs font-medium text-slate-400 hover:text-white cursor-pointer"
                  >
                    Clear JD
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                    Job Profile / Position Title *
                  </label>
                  <input
                    type="text"
                    value={jobProfile}
                    onChange={(e) => setJobProfile(e.target.value)}
                    placeholder="e.g. SAP BRIM Convergent Mediation Lead"
                    className="w-full rounded-xl border border-white/12 bg-[#060D1A] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#4ADCE2] focus:outline-none"
                  />
                </div>

                <div
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={onDropJd}
                  onClick={() => jdFileRef.current?.click()}
                  className="rounded-2xl border border-dashed border-white/20 bg-[#060D1A]/80 p-4 text-center hover:border-[#4ADCE2]/60 transition-colors cursor-pointer"
                >
                  <input
                    ref={jdFileRef}
                    type="file"
                    accept=".pdf,.docx,.doc,.txt"
                    className="hidden"
                    onChange={(e) => {
                      handleJdFile(e.target.files?.[0]);
                      e.target.value = '';
                    }}
                  />
                  <Upload className="mx-auto h-5 w-5 text-[#4ADCE2]" />
                  <p className="mt-1.5 text-xs font-semibold text-slate-200">
                    {jdParsing
                      ? 'Parsing Job Description...'
                      : 'Upload Job Description (PDF, DOCX, TXT)'}
                  </p>
                  {jdFileMeta && (
                    <p className="mt-1 font-mono text-[11px] text-emerald-400">
                      Loaded: {jdFileMeta.name} ({formatBytes(jdFileMeta.size)})
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                    Job Description Text *
                  </label>
                  <textarea
                    rows={6}
                    value={jdText}
                    onChange={(e) => setJdText(e.target.value)}
                    placeholder="Paste target Job Description requirements, skills, and module scope..."
                    className="w-full rounded-xl border border-white/12 bg-[#060D1A] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#4ADCE2] focus:outline-none resize-y"
                  />
                </div>
              </div>

              {/* Step 2: Upload Multiple Candidate CVs */}
              <div className="glass-panel rounded-3xl p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-white">2. Upload Multiple Candidate CVs</h2>
                    <span className="font-mono text-xs text-[#4ADCE2]">
                      {queuedCvs.length} CV{queuedCvs.length === 1 ? '' : 's'} Queued
                    </span>
                  </div>

                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={onDropCvs}
                    onClick={() => cvFileRef.current?.click()}
                    className="rounded-2xl border border-dashed border-white/20 bg-[#060D1A]/80 p-5 text-center hover:border-[#FF5E95]/60 transition-colors cursor-pointer"
                  >
                    <input
                      ref={cvFileRef}
                      type="file"
                      multiple
                      accept=".pdf,.docx,.doc,.txt"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files) handleAddCvFiles(e.target.files);
                        e.target.value = '';
                      }}
                    />
                    <FileText className="mx-auto h-6 w-6 text-[#FF5E95]" />
                    <p className="mt-2 text-sm font-semibold text-white">
                      {parsingCount > 0
                        ? `Parsing uploaded CVs (${parsingCount} remaining)...`
                        : 'Click or drag & drop multiple CVs here'}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Select multiple PDF, DOCX, or TXT files simultaneously
                    </p>
                  </div>

                  {queuedCvs.length > 0 && (
                    <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                      <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-slate-400">
                        <span>Queued Files</span>
                        <button
                          type="button"
                          onClick={() => setQueuedCvs([])}
                          className="text-rose-400 hover:text-rose-300 cursor-pointer"
                        >
                          Clear Queue
                        </button>
                      </div>
                      {queuedCvs.map((cv, idx) => (
                        <div
                          key={cv.id}
                          className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#060D1A] px-3 py-2 text-xs"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="font-mono text-[#4ADCE2]">#{idx + 1}</span>
                            <span className="truncate font-medium text-white">{cv.fileName}</span>
                            <span className="text-slate-500">{formatBytes(cv.fileSize)}</span>
                            <span
                              className={`font-mono text-[10px] ${
                                cv.status === 'Ready' ? 'text-emerald-400' : 'text-amber-400'
                              }`}
                            >
                              {cv.status}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setQueuedCvs((prev) => prev.filter((item) => item.id !== cv.id))
                            }
                            className="text-slate-400 hover:text-white cursor-pointer"
                            aria-label={`Remove ${cv.fileName}`}
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      Or Paste Resume Text Directly (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={pastedResume}
                      onChange={(e) => setPastedResume(e.target.value)}
                      placeholder="Paste plain resume text to include in the batch..."
                      className="w-full rounded-xl border border-white/12 bg-[#060D1A] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#4ADCE2] focus:outline-none resize-y"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  disabled={parsingCount > 0}
                  onClick={handleRunScreening}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2CAAB0] to-[#4ADCE2] px-5 py-3.5 text-sm font-bold text-[#040811] hover:opacity-95 transition-opacity disabled:opacity-50 cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" />
                  {parsingCount > 0
                    ? `Reading CVs (${queuedCvs.length} ready)...`
                    : queuedCvs.length > 1
                      ? `Run AI Batch Screening (${queuedCvs.length} CVs)`
                      : 'Run AI Batch Screening'}
                </button>
              </div>
            </div>

            {/* Batch Results Detail Cards */}
            {activeBatch.length > 0 && (
              <div ref={resultsRef} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4ADCE2]">
                      Batch Screening Report
                    </span>
                    <h3 className="text-xl font-bold text-white">
                      Evaluated {activeBatch.length} CV{activeBatch.length === 1 ? '' : 's'} for
                      &ldquo;{activeBatchRole}&rdquo;
                    </h3>
                  </div>
                  <span className="text-xs text-slate-400">Sorted by Highest Match Score</span>
                </div>

                <div className="grid grid-cols-1 gap-5">
                  {activeBatch.map((cand, idx) => {
                    const radius = 44;
                    const circ = 2 * Math.PI * radius;
                    const offset = circ - (cand.score / 100) * circ;
                    return (
                      <div
                        key={cand.id}
                        className="glass-panel rounded-3xl p-6 space-y-5"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                          <div className="relative h-24 w-24 shrink-0">
                            <svg className="h-24 w-24 -rotate-90" viewBox="0 0 104 104">
                              <circle
                                cx="52"
                                cy="52"
                                r={radius}
                                fill="none"
                                stroke="rgba(148,163,184,0.14)"
                                strokeWidth="8"
                              />
                              <circle
                                cx="52"
                                cy="52"
                                r={radius}
                                fill="none"
                                stroke={
                                  cand.score >= 85
                                    ? '#34D399'
                                    : cand.score >= 65
                                      ? '#4ADCE2'
                                      : '#FB7185'
                                }
                                strokeWidth="8"
                                strokeLinecap="round"
                                strokeDasharray={circ}
                                strokeDashoffset={offset}
                              />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                              <span className="font-heading text-xl font-extrabold text-white">
                                {cand.score}%
                              </span>
                            </div>
                          </div>

                          <div className="space-y-1.5 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                                RANK #{idx + 1}
                              </span>
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                  cand.score >= 85
                                    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                                    : cand.score >= 65
                                      ? 'bg-[#2CAAB0]/15 text-[#4ADCE2] border border-[#4ADCE2]/30'
                                      : 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                                }`}
                              >
                                {cand.recommendation}
                              </span>
                            </div>
                            <h4 className="text-lg font-bold text-white">{cand.name}</h4>
                            <p className="text-xs text-slate-400">
                              Role: <strong className="text-slate-200">{cand.role}</strong> • File:{' '}
                              {cand.fileName} • {cand.email} • {cand.phone}
                            </p>
                          </div>
                        </div>

                        <div className="rounded-2xl border border-white/[0.07] bg-[#060D1A]/80 p-4 space-y-3">
                          <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
                            <span>JD SKILL &amp; KEYWORD MATCH BREAKDOWN</span>
                            <span>
                              {cand.matchedSkills.length} Matched • {cand.missingSkills.length} Gaps
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {cand.matchedSkills.map((s) => (
                              <span
                                key={`m-${s}`}
                                className="inline-flex items-center gap-1 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-xs text-emerald-200"
                              >
                                <CheckCircle2 className="h-3 w-3" />
                                {s}
                              </span>
                            ))}
                            {cand.missingSkills.map((s) => (
                              <span
                                key={`g-${s}`}
                                className="inline-flex items-center gap-1 rounded-md border border-rose-500/25 bg-rose-500/10 px-2 py-0.5 text-xs text-rose-200"
                              >
                                <X className="h-3 w-3" />
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 3: Ranked Candidate Leaderboard */}
            <div className="glass-panel rounded-3xl p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="text-lg font-bold text-white">3. Ranked Candidate Shortlist</h3>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Filter shortlist..."
                      className="rounded-xl border border-white/12 bg-[#060D1A] pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:border-[#4ADCE2] focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCandidates([]);
                      setActiveBatch([]);
                      flashNotice('Candidate shortlist reset.');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-rose-300 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Reset List
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/[0.08] font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      <th className="py-3 pr-4">Rank</th>
                      <th className="py-3 pr-4">Candidate</th>
                      <th className="py-3 pr-4">Job Profile</th>
                      <th className="py-3 pr-4">Match</th>
                      <th className="py-3 pr-4">Status</th>
                      <th className="py-3 pr-4">Top Matched Skills</th>
                      <th className="py-3">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {filteredLeaderboard.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-10 text-center text-xs text-slate-400">
                          {candidates.length === 0
                            ? 'No CVs screened yet. Enter a Job Profile, upload a JD, attach CVs, and run batch screening.'
                            : 'No candidates match your filter query.'}
                        </td>
                      </tr>
                    ) : (
                      filteredLeaderboard.map((c, idx) => (
                        <tr key={c.id} className="hover:bg-white/[0.02]">
                          <td className="py-3.5 pr-4 font-mono text-xs text-[#4ADCE2]">
                            #{idx + 1}
                          </td>
                          <td className="py-3.5 pr-4">
                            <div className="font-semibold text-white">{c.name}</div>
                            <div className="text-xs text-slate-500">{c.fileName}</div>
                          </td>
                          <td className="py-3.5 pr-4 text-xs text-slate-300">{c.role}</td>
                          <td className="py-3.5 pr-4 font-mono font-bold text-white">{c.score}%</td>
                          <td className="py-3.5 pr-4 text-xs text-slate-200">{c.recommendation}</td>
                          <td className="py-3.5 pr-4 text-xs text-slate-400 max-w-xs truncate">
                            {c.matchedSkills.slice(0, 4).join(', ')}
                            {c.matchedSkills.length > 4 ? '…' : ''}
                          </td>
                          <td className="py-3.5">
                            <button
                              type="button"
                              onClick={() => {
                                setActiveBatch([c]);
                                setActiveBatchRole(c.role);
                                resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
                              }}
                              className="rounded-lg border border-white/15 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-slate-200 hover:border-[#4ADCE2]/50 hover:text-white cursor-pointer"
                            >
                              Inspect
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
