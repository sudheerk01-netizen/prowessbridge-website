import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe2, Lock, Mail, ShieldCheck } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Footer() {
  return (
    <footer className="relative border-t border-[#C1DCF2] bg-gradient-to-b from-[#E1F0FB] to-[#D6E9F8] text-[#33506D]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              to="/"
              className="group inline-flex items-center rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8A91]/50"
              aria-label="ProwessBridge Tech Home"
            >
              <BrandLogo size="lg" />
            </Link>
            <p className="text-sm leading-relaxed text-[#466380] max-w-sm">
              Bridging Technology with Domain Expertise. Delivering scalable IT, SAP S/4HANA &amp;
              BRIM solutions, supply chain operations, and ProCXel recruitment consultancy services
              worldwide.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B5D6F0] bg-white/75 px-3.5 py-1.5 text-xs font-semibold text-[#1B3A57]">
              <Globe2 className="h-3.5 w-3.5 text-[#0E8A91]" />
              India Global Delivery Hub • Operating Worldwide
            </div>
          </div>

          {/* Enterprise Practice Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#0B2239]">
              Enterprise Practice
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-[#33506D] hover:text-[#0E8A91] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#33506D] hover:text-[#0E8A91] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services#sap" className="text-[#33506D] hover:text-[#0E8A91] transition-colors">
                  SAP ECC → S/4HANA (All Modules)
                </Link>
              </li>
              <li>
                <Link to="/services#tech" className="text-[#33506D] hover:text-[#0E8A91] transition-colors">
                  Salesforce, CRM &amp; SaaS
                </Link>
              </li>
              <li>
                <Link to="/services#data-ai" className="text-[#33506D] hover:text-[#0E8A91] transition-colors">
                  Data, AI, GenAI &amp; Mobile
                </Link>
              </li>
              <li>
                <Link to="/services#supply-chain" className="text-[#33506D] hover:text-[#0E8A91] transition-colors">
                  Supply Chain Logistics
                </Link>
              </li>
              <li>
                <Link to="/services#pods" className="text-[#33506D] hover:text-[#0E8A91] transition-colors">
                  Offshore Pods &amp; AMS
                </Link>
              </li>
            </ul>
          </div>

          {/* ProCXel Recruitment Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#C8235D]">
              ProCXel Recruitment
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/procxel" className="text-[#33506D] hover:text-[#C8235D] transition-colors">
                  ProCXel Talent Overview
                </Link>
              </li>
              <li>
                <Link to="/procxel#sectors" className="text-[#33506D] hover:text-[#C8235D] transition-colors">
                  7 Industries We Staff For
                </Link>
              </li>
              <li>
                <Link to="/procxel#screener-demo" className="text-[#33506D] hover:text-[#C8235D] transition-colors">
                  ProCXel AI Screener Demo
                </Link>
              </li>
              <li>
                <Link to="/careers" className="text-[#33506D] hover:text-[#0E8A91] transition-colors">
                  Careers &amp; Urgent Openings
                </Link>
              </li>
              <li>
                <Link to="/#contact" className="text-[#33506D] hover:text-[#0E8A91] transition-colors">
                  Submit Hiring Requirement
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contacts & Internal Portals */}
          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#0B2239]">
                Direct Advisory Desks
              </h3>
              <div className="space-y-2.5 text-sm">
                <a
                  href="mailto:info@prowessbridgetech.com"
                  className="group flex items-center gap-2 text-[#1E3B58] font-medium hover:text-[#0E8A91] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#0E8A91] shrink-0" />
                  <span className="truncate">info@prowessbridgetech.com</span>
                </a>
                <a
                  href="mailto:info@procxel.com"
                  className="group flex items-center gap-2 text-[#1E3B58] font-medium hover:text-[#C8235D] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#D42461] shrink-0" />
                  <span className="truncate">info@procxel.com</span>
                </a>
                <a
                  href="mailto:careers@prowessbridgetech.com"
                  className="group flex items-center gap-2 text-[#33506D] hover:text-[#0B2239] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#587492] shrink-0" />
                  <span className="truncate">careers@prowessbridgetech.com</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-[#B5D6F0] bg-white/75 backdrop-blur-md p-4 space-y-2.5 shadow-[0_10px_28px_-16px_rgba(11,45,82,0.16)]">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#466380]">
                <Lock className="h-3.5 w-3.5 text-[#587492]" />
                Internal Portals (HR &amp; Directors)
              </div>
              <div className="flex flex-col gap-2 text-xs">
                <a
                  href="https://hrms.procxel.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded-lg border border-[#D4E6F6] bg-[#F5FAFF] px-3 py-2 font-semibold text-[#1B3A57] hover:border-[#E63973]/45 hover:text-[#C8235D] transition-colors"
                >
                  <span>ProCXel HRMS Portal</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#D42461]" />
                </a>
                <Link
                  to="/ats"
                  className="inline-flex items-center justify-between rounded-lg border border-[#D4E6F6] bg-[#F5FAFF] px-3 py-2 font-semibold text-[#1B3A57] hover:border-[#0E8A91]/50 hover:text-[#0E8A91] transition-colors"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#0E8A91]" />
                    ProCXel-Screener ATS Console
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#0E8A91]" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 pt-8 border-t border-[#BDD9F0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#4F6D8A]">
          <p>© {new Date().getFullYear()} ProwessBridge Tech Pvt Ltd. All rights reserved.</p>
          <p>ProwessBridge Tech™ &amp; ProCXel™ are registered trademarks.</p>
        </div>
      </div>
    </footer>
  );
}
