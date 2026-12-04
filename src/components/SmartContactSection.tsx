import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Copy,
  Mail,
  Send,
  Sparkles,
  Users
} from 'lucide-react';
import { submitContactEnquiry, type ContactEnquiryResult } from '../utils/hrmsApi';

const CATEGORIES = [
  { value: 'sap', label: 'SAP S/4HANA & BRIM Services', desk: 'tech' as const },
  { value: 'cloud', label: 'Technology & Cloud Engineering', desk: 'tech' as const },
  { value: 'supply', label: 'Supply Chain & Logistics Consulting', desk: 'tech' as const },
  { value: 'pods', label: 'Dedicated Offshore Pods & AMS', desk: 'tech' as const },
  { value: 'talent', label: 'ProCXel Talent & Staffing Solutions', desk: 'procxel' as const },
  { value: 'careers', label: 'Candidate Resume / Profile Submission', desk: 'procxel' as const },
  { value: 'general', label: 'General Enterprise Enquiry', desk: 'tech' as const }
];

export default function SmartContactSection() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [categoryKey, setCategoryKey] = useState('sap');
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ContactEnquiryResult | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedCategory = CATEGORIES.find((c) => c.value === categoryKey) || CATEGORIES[0];
  const isProcxelRoute = selectedCategory.desk === 'procxel';
  const targetDeskEmail = isProcxelRoute ? 'info@procxel.com' : 'info@prowessbridgetech.com';
  const targetDeskLabel = isProcxelRoute
    ? 'ProCXel Recruitment Consultancy'
    : 'Technology & SAP Advisory Desk';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !details.trim()) return;

    setSubmitting(true);
    const res = await submitContactEnquiry({
      fullName: fullName.trim(),
      email: email.trim(),
      company: company.trim(),
      category: selectedCategory.label,
      details: details.trim(),
      targetDeskEmail,
      targetDeskLabel
    });
    setResult(res);
    setSubmitting(false);
  };

  const handleCopyBrief = async () => {
    const summary = `To: ${targetDeskEmail}\nFrom: ${fullName} <${email}>\nOrganization: ${company || 'N/A'}\nTopic: ${selectedCategory.label}\n\n${details}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleReset = () => {
    setResult(null);
    setFullName('');
    setEmail('');
    setCompany('');
    setDetails('');
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#040811] py-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-55" />
      <div className="pointer-events-none absolute -bottom-32 left-1/2 -translate-x-1/2 h-80 w-[38rem] rounded-full bg-[#2CAAB0]/12 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#4ADCE2]">
            Get in Touch
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
            Let&apos;s Discuss Your Requirements
          </h2>
          <p className="mt-4 text-base text-slate-400 leading-relaxed">
            Whether you are modernizing SAP S/4HANA &amp; BRIM, launching multi-cloud platforms, or
            scaling specialist teams through ProCXel, our advisory leads route your brief directly.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Advisory Desk Cards */}
          <div className="lg:col-span-5 space-y-5">
            <div className="glass-panel rounded-2xl p-6 space-y-4 border-l-2 border-l-[#2CAAB0]">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4ADCE2]">
                  <Building2 className="h-4 w-4" />
                  Enterprise IT &amp; SAP Advisory
                </span>
              </div>
              <h3 className="text-xl font-bold text-white">Technology &amp; SAP Solutions</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Custom software engineering, SAP S/4HANA &amp; BRIM migrations, multi-cloud
                architecture, supply chain control towers, and 24/7 AMS.
              </p>
              <a
                href="mailto:info@prowessbridgetech.com"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#4ADCE2] hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4" />
                info@prowessbridgetech.com
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="glass-panel rounded-2xl p-6 space-y-4 border-l-2 border-l-[#E63973]">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF5E95]">
                  <Users className="h-4 w-4" />
                  Recruitment &amp; Talent Desk
                </span>
              </div>
              <h3 className="text-xl font-bold text-white">ProCXel Recruitment Consultancy</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Permanent lateral &amp; executive search, contract-to-hire (C2H) staffing, dedicated
                offshore developer pods, and candidate submissions.
              </p>
              <a
                href="mailto:info@procxel.com"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF5E95] hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4" />
                info@procxel.com
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Smart Routed Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              {/* Dynamic Routing Desk Indicator */}
              <motion.div
                layout
                className={`mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-xs sm:text-sm transition-colors duration-300 ${
                  isProcxelRoute
                    ? 'border-[#FF5E95]/30 bg-[#E63973]/10 text-slate-200'
                    : 'border-[#4ADCE2]/30 bg-[#2CAAB0]/10 text-slate-200'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Sparkles
                    className={`h-4 w-4 shrink-0 ${
                      isProcxelRoute ? 'text-[#FF5E95]' : 'text-[#4ADCE2]'
                    }`}
                  />
                  <span>
                    <strong className="text-white">Active Routing Desk:</strong> {targetDeskLabel}
                  </span>
                </div>
                <span
                  className={`font-mono text-xs font-semibold ${
                    isProcxelRoute ? 'text-[#FF5E95]' : 'text-[#4ADCE2]'
                  }`}
                >
                  {targetDeskEmail}
                </span>
              </motion.div>

              {result ? (
                <div className="rounded-2xl border border-white/10 bg-[#060D1A] p-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        result.deliveredViaApi
                          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                          : 'bg-[#2CAAB0]/15 text-[#4ADCE2] border border-[#4ADCE2]/30'
                      }`}
                    >
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-lg font-bold text-white">
                        {result.deliveredViaApi
                          ? 'Enquiry Delivered to Advisory Desk'
                          : 'Brief Prepared — Complete Direct Email Dispatch'}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        {result.deliveredViaApi ? (
                          <>
                            Your enquiry has been transmitted to{' '}
                            <strong className="text-white">{targetDeskEmail}</strong>. Our advisory
                            team responds within 1 business day.
                          </>
                        ) : (
                          <>
                            Our automated intake API is currently offline from this browser session.
                            Your formatted brief is ready—launch your email client pre-addressed to{' '}
                            <strong className="text-white">{targetDeskEmail}</strong> or copy the
                            summary below so nothing is lost.
                          </>
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={result.mailtoUrl}
                      className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors ${
                        isProcxelRoute
                          ? 'bg-[#E63973] text-white hover:bg-[#FF5E95]'
                          : 'bg-[#2CAAB0] text-[#040811] hover:bg-[#4ADCE2]'
                      }`}
                    >
                      <Mail className="h-4 w-4" />
                      Open Email to {targetDeskEmail}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/[0.08] transition-colors cursor-pointer"
                    >
                      <Copy className="h-4 w-4" />
                      {copied ? 'Copied Brief' : 'Copy Brief'}
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="text-xs font-medium text-slate-400 hover:text-white underline underline-offset-4 ml-auto cursor-pointer"
                    >
                      Send another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Vikram Mehta"
                        className="w-full rounded-xl border border-white/12 bg-[#060D1A] px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-[#4ADCE2] focus:outline-none focus:ring-2 focus:ring-[#4ADCE2]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5"
                      >
                        Business Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full rounded-xl border border-white/12 bg-[#060D1A] px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-[#4ADCE2] focus:outline-none focus:ring-2 focus:ring-[#4ADCE2]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5"
                      >
                        Organization
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Company or Enterprise Name"
                        className="w-full rounded-xl border border-white/12 bg-[#060D1A] px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-[#4ADCE2] focus:outline-none focus:ring-2 focus:ring-[#4ADCE2]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-category"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5"
                      >
                        Area of Interest *
                      </label>
                      <select
                        id="contact-category"
                        value={categoryKey}
                        onChange={(e) => setCategoryKey(e.target.value)}
                        className="w-full rounded-xl border border-white/12 bg-[#060D1A] px-4 py-3 text-sm text-white focus:border-[#4ADCE2] focus:outline-none focus:ring-2 focus:ring-[#4ADCE2]/20"
                      >
                        {CATEGORIES.map((cat) => (
                          <option key={cat.value} value={cat.value} className="bg-[#081120]">
                            {cat.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-details"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5"
                    >
                      Project Requirements / Details *
                    </label>
                    <textarea
                      id="contact-details"
                      required
                      rows={4}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Share your SAP landscape, cloud roadmap, pod size, or hiring mandate..."
                      className="w-full rounded-xl border border-white/12 bg-[#060D1A] px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-[#4ADCE2] focus:outline-none focus:ring-2 focus:ring-[#4ADCE2]/20 resize-y"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-slate-500">
                      Direct dispatch to{' '}
                      <span className="text-slate-300 font-medium">{targetDeskEmail}</span>
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all cursor-pointer disabled:opacity-60 ${
                        isProcxelRoute
                          ? 'bg-[#E63973] text-white shadow-[0_10px_28px_-8px_rgba(230,57,115,0.6)] hover:bg-[#FF5E95]'
                          : 'bg-[#2CAAB0] text-[#040811] shadow-[0_10px_28px_-8px_rgba(44,170,176,0.6)] hover:bg-[#4ADCE2]'
                      }`}
                    >
                      <Send className="h-4 w-4" />
                      {submitting ? 'Routing Enquiry...' : 'Transmit Enquiry'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
