import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe2, Lock, Mail, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.08] bg-[#040811] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <img
                src="/assets/brand-logo-dark.svg"
                alt="ProwessBridge Tech Pvt Ltd"
                className="h-10 w-auto object-contain"
                width={204}
                height={40}
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              Bridging Technology with Domain Expertise. Delivering scalable IT, SAP S/4HANA &amp;
              BRIM solutions, supply chain operations, and ProCXel recruitment consultancy services
              worldwide.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#081120] px-3.5 py-1.5 text-xs font-medium text-slate-300">
              <Globe2 className="h-3.5 w-3.5 text-[#4ADCE2]" />
              India Global Delivery Hub • Operating Worldwide
            </div>
          </div>

          {/* Enterprise Practice Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
              Enterprise Practice
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-300 hover:text-[#4ADCE2] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-300 hover:text-[#4ADCE2] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services#sap" className="text-slate-300 hover:text-[#4ADCE2] transition-colors">
                  SAP S/4HANA &amp; BRIM
                </Link>
              </li>
              <li>
                <Link to="/services#tech" className="text-slate-300 hover:text-[#4ADCE2] transition-colors">
                  Technology &amp; Cloud
                </Link>
              </li>
              <li>
                <Link to="/services#supply-chain" className="text-slate-300 hover:text-[#4ADCE2] transition-colors">
                  Supply Chain Logistics
                </Link>
              </li>
              <li>
                <Link to="/services#pods" className="text-slate-300 hover:text-[#4ADCE2] transition-colors">
                  Offshore Pods &amp; AMS
                </Link>
              </li>
            </ul>
          </div>

          {/* ProCXel Recruitment Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF5E95]">
              ProCXel Recruitment
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/procxel" className="text-slate-300 hover:text-[#FF5E95] transition-colors">
                  ProCXel Talent Overview
                </Link>
              </li>
              <li>
                <Link to="/procxel#sectors" className="text-slate-300 hover:text-[#FF5E95] transition-colors">
                  7 Industries We Staff For
                </Link>
              </li>
              <li>
                <Link to="/procxel#screener-demo" className="text-slate-300 hover:text-[#FF5E95] transition-colors">
                  ProCXel AI Screener Demo
                </Link>
              </li>
              <li>
                <Link to="/careers" className="text-slate-300 hover:text-[#4ADCE2] transition-colors">
                  Careers &amp; Urgent Openings
                </Link>
              </li>
              <li>
                <Link to="/#contact" className="text-slate-300 hover:text-[#4ADCE2] transition-colors">
                  Submit Hiring Requirement
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contacts & Internal Portals */}
          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                Direct Advisory Desks
              </h3>
              <div className="space-y-2.5 text-sm">
                <a
                  href="mailto:info@prowessbridgetech.com"
                  className="group flex items-center gap-2 text-slate-300 hover:text-[#4ADCE2] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#2CAAB0] shrink-0" />
                  <span className="truncate">info@prowessbridgetech.com</span>
                </a>
                <a
                  href="mailto:info@procxel.com"
                  className="group flex items-center gap-2 text-slate-300 hover:text-[#FF5E95] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#E63973] shrink-0" />
                  <span className="truncate">info@procxel.com</span>
                </a>
                <a
                  href="mailto:careers@prowessbridgetech.com"
                  className="group flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-slate-400 shrink-0" />
                  <span className="truncate">careers@prowessbridgetech.com</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#081120]/90 p-4 space-y-2.5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                <Lock className="h-3.5 w-3.5 text-slate-400" />
                Internal Portals (HR &amp; Directors)
              </div>
              <div className="flex flex-col gap-2 text-xs">
                <a
                  href="https://hrms.procxel.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2 text-slate-300 hover:border-[#FF5E95]/40 hover:text-white transition-colors"
                >
                  <span>ProCXel HRMS Portal</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#FF5E95]" />
                </a>
                <Link
                  to="/ats"
                  className="inline-flex items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2 text-slate-300 hover:border-[#4ADCE2]/40 hover:text-white transition-colors"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#4ADCE2]" />
                    ProCXel-Screener ATS Console
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#4ADCE2]" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} ProwessBridge Tech Pvt Ltd. All rights reserved.</p>
          <p>ProwessBridge Tech™ &amp; ProCXel™ are registered trademarks.</p>
        </div>
      </div>
    </footer>
  );
}
