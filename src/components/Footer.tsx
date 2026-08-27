import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle2, 
  ShieldCheck, 
  ExternalLink,
  Facebook,
  Instagram,
  Linkedin,
  ArrowRight
} from 'lucide-react';
import { Logo } from './Logo';
import { COMPANY_INFO } from '../data/content';
import { PageView } from '../types';

interface FooterProps {
  setCurrentPage: (page: PageView) => void;
  onOpenValuation: () => void;
  onOpenMortgageCalc: () => void;
}

export const Footer: React.FC<FooterProps> = ({ 
  setCurrentPage, 
  onOpenValuation, 
  onOpenMortgageCalc 
}) => {
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubscribed(true);
      setEmailInput('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const navigateTo = (page: PageView) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A1628] text-slate-300 border-t border-slate-800" id="site-footer">
      {/* Upper Newsletter & Consultation Banner */}
      <div className="border-b border-slate-800/80 bg-[#0F223D]/60 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="text-center lg:text-left max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20">
              Red River Valley & Dakota Market Insights
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white mt-2">
              Stay ahead with curated local property alerts & land reports
            </h3>
            <p className="text-sm text-slate-400 mt-1">
              Receive new residential listings, off-market acreage opportunities, and auction notices before they hit public feeds.
            </p>
          </div>

          <div className="w-full lg:w-auto flex-1 max-w-md">
            {subscribed ? (
              <div className="bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 p-3.5 rounded-xl flex items-center gap-3 text-sm animate-fade-in">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Thank you for subscribing! You will receive our next regional market bulletin.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <div className="relative flex-1">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="Enter your email address..."
                    className="w-full pl-10 pr-4 py-3 bg-slate-900/90 border border-slate-700 rounded-lg text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-lg text-sm flex items-center gap-1.5 transition-colors shadow-sm shrink-0"
                >
                  <span>Subscribe</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main 4-Column Footer */}
      <div className="max-w-7xl mx-auto py-14 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand & Identity */}
          <div className="flex flex-col gap-4">
            <Logo variant="light" size="lg" />
            <p className="text-sm text-slate-400 leading-relaxed mt-2">
              Dakota Plains Realty is a premier regional brokerage rooted in the heart of the Red River Valley. Guided by honest counsel, comprehensive data, and tireless dedication across North Dakota, South Dakota, and Minnesota.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800/80 hover:bg-amber-500 hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800/80 hover:bg-amber-500 hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800/80 hover:bg-amber-500 hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4 border-l-2 border-amber-400 pl-2.5">
              Explore DPR
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button 
                  onClick={() => navigateTo('home')} 
                  className="text-slate-400 hover:text-amber-400 transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3 h-3 text-slate-600" />
                  Home Overview
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('listings')} 
                  className="text-slate-400 hover:text-amber-400 transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3 h-3 text-slate-600" />
                  Featured & MLS Listings
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('buy')} 
                  className="text-slate-400 hover:text-amber-400 transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3 h-3 text-slate-600" />
                  Buyer's Road Map & Guide
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('sell')} 
                  className="text-slate-400 hover:text-amber-400 transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3 h-3 text-slate-600" />
                  Seller's Marketing Strategy
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('auctions')} 
                  className="text-slate-400 hover:text-amber-400 transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3 h-3 text-slate-600" />
                  DPR Land & Real Estate Auctions
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('communities')} 
                  className="text-slate-400 hover:text-amber-400 transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3 h-3 text-slate-600" />
                  Regional Communities Guide
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('agents')} 
                  className="text-slate-400 hover:text-amber-400 transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3 h-3 text-slate-600" />
                  Our Team of Realtors®
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Specialized Services */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4 border-l-2 border-amber-400 pl-2.5">
              Practice Areas
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                Residential Buying & Selling
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                Farmland & Ag Tract Brokerage
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                Live & Online Land Auctions
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                Lake Country & Waterfront (MN Lakes)
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                Hunting & Recreational Parcels
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                Commercial Sales, Leases & 1031s
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                Agricultural Lease Management
              </li>
            </ul>
          </div>

          {/* Column 4: Office Headquarters & Contact */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4 border-l-2 border-amber-400 pl-2.5">
              Fargo Headquarters
            </h4>
            <div className="space-y-3.5 text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                <div>
                  <p className="text-white font-medium">{COMPANY_INFO.name}</p>
                  <p>{COMPANY_INFO.address}</p>
                  <p>{COMPANY_INFO.city}, {COMPANY_INFO.state} {COMPANY_INFO.zip}</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`tel:${COMPANY_INFO.phone.replace(/[^0-9]/g, '')}`} className="text-white font-semibold hover:text-amber-400 transition-colors">
                  {COMPANY_INFO.phone}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-amber-400 transition-colors">
                  {COMPANY_INFO.email}
                </a>
              </div>

              <div className="flex items-start gap-2.5 pt-1">
                <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div className="text-xs text-slate-400">
                  <p>Mon – Fri: 8:00 AM – 6:00 PM</p>
                  <p>Saturday: 9:00 AM – 3:00 PM</p>
                  <p>Sunday: By Appointment</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Real Estate Industry Badges & Licensing Disclaimers */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6 text-slate-400 text-xs">
            {/* Equal Housing Logo */}
            <div className="flex items-center gap-2 border border-slate-700/80 px-3 py-1.5 rounded-lg bg-slate-900/60">
              <svg className="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 24 24">
                <path d="M12 3L2 12h3v8h14v-8h3L12 3zm0 2.84L18 11v7H6v-7l6-5.16zM10 13h4v4h-4v-4z" />
              </svg>
              <span className="font-semibold text-slate-300">Equal Housing Opportunity</span>
            </div>

            {/* REALTOR® badge */}
            <div className="flex items-center gap-2 border border-slate-700/80 px-3 py-1.5 rounded-lg bg-slate-900/60">
              <span className="font-serif font-black text-amber-400 text-sm">R</span>
              <span className="font-semibold text-slate-300">REALTOR® Organization</span>
            </div>
          </div>

          <p className="text-xs text-slate-400 text-center md:text-right max-w-xl">
            {COMPANY_INFO.licenseDisclaimers} Licensed Brokerage in ND, SD, and MN. All listing data provided for consumers’ personal, non-commercial use.
          </p>
        </div>

        {/* Bottom Copyright bar */}
        <div className="mt-8 pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Dakota Plains Realty. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button onClick={() => navigateTo('contact')} className="hover:text-amber-400 transition-colors">Privacy Policy</button>
            <span>•</span>
            <button onClick={() => navigateTo('contact')} className="hover:text-amber-400 transition-colors">Terms of Service</button>
            <span>•</span>
            <button onClick={() => navigateTo('contact')} className="hover:text-amber-400 transition-colors">Accessibility Statement</button>
            <span>•</span>
            <button onClick={() => navigateTo('contact')} className="hover:text-amber-400 transition-colors">Sitemap</button>
          </div>
        </div>
      </div>
    </footer>
  );
};
