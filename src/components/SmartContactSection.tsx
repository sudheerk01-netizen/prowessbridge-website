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
  { value: 'sap', label: 'SAP ECC to S/4HANA & BRIM (All Modules)', desk: 'tech' as const },
  { value: 'crm', label: 'Salesforce, CRM Development & Integration', desk: 'tech' as const },
  { value: 'saas', label: 'SaaS Product Architecture & Multi-Cloud', desk: 'tech' as const },
  { value: 'supply', label: 'Supply Chain & Logistics Consulting', desk: 'tech' as const },
  { value: 'pods', label: 'Dedicated Offshore Pods & 24/7 AMS', desk: 'tech' as const },
  { value: 'talent', label: 'ProCXel IT & Non-IT Recruitment Solutions', desk: 'procxel' as const },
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
      className="relative overflow-hidden border-t border-[#C5DFF3] bg-gradient-to-b from-[#EAF5FD] to-[#E2F0FB] py-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-55" />
      <div className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 h-80 w-[38rem] rounded-full bg-[#38BDF8]/18 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#0E8A91]">
            Get in Touch
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#0B2239]">
            Let&apos;s Discuss Your Requirements
          </h2>
          <p className="mt-4 text-base text-[#3D5B78] leading-relaxed">
            Whether you are modernizing SAP S/4HANA &amp; BRIM, launching multi-cloud platforms, or
            scaling specialist teams through ProCXel, our advisory leads route your brief directly.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Advisory Desk Cards */}
          <div className="lg:col-span-5 space-y-5">
            <div className="glass-panel rounded-2xl p-6 space-y-4 border-l-4 border-l-[#0284C7]">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#0E7490]">
                  <Building2 className="h-4 w-4" />
                  Enterprise IT &amp; SAP Advisory
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#0B2239]">Technology &amp; SAP Solutions</h3>
              <p className="text-sm text-[#466380] leading-relaxed">
                Custom software engineering, SAP S/4HANA &amp; BRIM migrations, multi-cloud
                architecture, supply chain control towers, and 24/7 AMS.
              </p>
              <a
                href="mailto:info@prowessbridgetech.com"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E7490] hover:text-[#0B2239] transition-colors"
              >
                <Mail className="h-4 w-4" />
                info@prowessbridgetech.com
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="glass-panel rounded-2xl p-6 space-y-4 border-l-4 border-l-[#E63973]">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#C8235D]">
                  <Users className="h-4 w-4" />
                  Recruitment &amp; Talent Desk
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#0B2239]">ProCXel Recruitment Consultancy</h3>
              <p className="text-sm text-[#466380] leading-relaxed">
                Permanent lateral &amp; executive search, contract-to-hire (C2H) staffing, dedicated
                offshore developer pods, and candidate submissions.
              </p>
              <a
                href="mailto:info@procxel.com"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#C8235D] hover:text-[#0B2239] transition-colors"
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
                    ? 'border-[#E63973]/30 bg-[#FFF0F6] text-[#33506D]'
                    : 'border-[#0284C7]/30 bg-[#E6F4FD] text-[#33506D]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Sparkles
                    className={`h-4 w-4 shrink-0 ${
                      isProcxelRoute ? 'text-[#D42461]' : 'text-[#0E7490]'
                    }`}
                  />
                  <span>
                    <strong className="text-[#0B2239]">Active Routing Desk:</strong> {targetDeskLabel}
                  </span>
                </div>
                <span
                  className={`font-mono text-xs font-bold ${
                    isProcxelRoute ? 'text-[#C8235D]' : 'text-[#0E7490]'
                  }`}
                >
                  {targetDeskEmail}
                </span>
              </motion.div>

              {result ? (
                <div className="rounded-2xl border border-[#CBE2F6] bg-[#F5FAFF] p-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        result.deliveredViaApi
                          ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                          : 'bg-[#E1F4FC] text-[#0E7490] border border-[#B0D7F2]'
                      }`}
                    >
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-lg font-bold text-[#0B2239]">
                        {result.deliveredViaApi
                          ? 'Enquiry Delivered to Advisory Desk'
                          : 'Brief Prepared — Complete Direct Email Dispatch'}
                      </h3>
                      <p className="text-sm text-[#466380] leading-relaxed">
                        {result.deliveredViaApi ? (
                          <>
                            Your enquiry has been transmitted to{' '}
                            <strong className="text-[#0B2239]">{targetDeskEmail}</strong>. Our advisory
                            team responds within 1 business day.
                          </>
                        ) : (
                          <>
                            Our automated intake API is currently offline from this browser session.
                            Your formatted brief is ready—launch your email client pre-addressed to{' '}
                            <strong className="text-[#0B2239]">{targetDeskEmail}</strong> or copy the
                            summary below so nothing is lost.
                          </>
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={result.mailtoUrl}
                      className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition-all ${
                        isProcxelRoute
                          ? 'bg-[#E63973] hover:bg-[#D42461]'
                          : 'bg-gradient-to-r from-[#0E7490] to-[#0284C7] hover:brightness-110'
                      }`}
                    >
                      <Mail className="h-4 w-4" />
                      Open Email to {targetDeskEmail}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#BDD9F0] bg-white px-4 py-2.5 text-sm font-semibold text-[#1D3E5E] hover:bg-[#E8F4FD] transition-colors cursor-pointer"
                    >
                      <Copy className="h-4 w-4" />
                      {copied ? 'Copied Brief' : 'Copy Brief'}
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="text-xs font-semibold text-[#466380] hover:text-[#0B2239] underline underline-offset-4 ml-auto cursor-pointer"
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
                        className="block text-xs font-bold uppercase tracking-wider text-[#466380] mb-1.5"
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
                        className="w-full rounded-xl border border-[#BDD9F0] bg-white px-4 py-3 text-sm text-[#0B2239] placeholder-[#89A4BE] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#466380] mb-1.5"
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
                        className="w-full rounded-xl border border-[#BDD9F0] bg-white px-4 py-3 text-sm text-[#0B2239] placeholder-[#89A4BE] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-bold uppercase tracking-wider text-[#466380] mb-1.5"
                      >
                        Organization
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Company or Enterprise Name"
                        className="w-full rounded-xl border border-[#BDD9F0] bg-white px-4 py-3 text-sm text-[#0B2239] placeholder-[#89A4BE] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-category"
                        className="block text-xs font-bold uppercase tracking-wider text-[#466380] mb-1.5"
                      >
                        Area of Interest *
                      </label>
                      <select
                        id="contact-category"
                        value={categoryKey}
                        onChange={(e) => setCategoryKey(e.target.value)}
                        className="w-full rounded-xl border border-[#BDD9F0] bg-white px-4 py-3 text-sm text-[#0B2239] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15"
                      >
                        {CATEGORIES.map((cat) => (
                          <option key={cat.value} value={cat.value}>
                            {cat.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-details"
                      className="block text-xs font-bold uppercase tracking-wider text-[#466380] mb-1.5"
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
                      className="w-full rounded-xl border border-[#BDD9F0] bg-white px-4 py-3 text-sm text-[#0B2239] placeholder-[#89A4BE] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15 resize-y"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-[#4F6D8A]">
                      Direct dispatch to{' '}
                      <span className="text-[#0B2239] font-semibold">{targetDeskEmail}</span>
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-all cursor-pointer disabled:opacity-60 ${
                        isProcxelRoute
                          ? 'bg-[#E63973] shadow-[0_10px_28px_-8px_rgba(230,57,115,0.45)] hover:bg-[#D42461]'
                          : 'bg-gradient-to-r from-[#0E7490] to-[#0284C7] shadow-[0_10px_28px_-8px_rgba(2,132,199,0.45)] hover:brightness-110'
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
