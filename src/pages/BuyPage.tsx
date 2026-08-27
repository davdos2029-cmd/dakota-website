import React, { useState } from 'react';
import { 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Calculator, 
  ArrowRight, 
  ShieldCheck, 
  Search, 
  DollarSign, 
  FileText, 
  Compass, 
  Home,
  Phone,
  Calendar,
  Sparkles
} from 'lucide-react';
import { PageView } from '../types';
import { BUYER_STEPS, BUYER_FAQS, COMPANY_INFO } from '../data/content';

interface BuyPageProps {
  setCurrentPage: (page: PageView) => void;
  onOpenMortgageCalc: () => void;
}

export const BuyPage: React.FC<BuyPageProps> = ({ 
  setCurrentPage, 
  onOpenMortgageCalc 
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [buyerInterest, setBuyerInterest] = useState('Residential Home');
  const [buyerTimeframe, setBuyerTimeframe] = useState('1-3 Months');
  const [buyerSubmitted, setBuyerSubmitted] = useState(false);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const handleBuyerConsultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBuyerSubmitted(true);
  };

  return (
    <div className="bg-[#FAF9F6] space-y-16 py-12 px-4 sm:px-6 lg:px-8" id="buy-page-root">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Page Hero */}
        <div className="relative rounded-3xl overflow-hidden bg-[#0A1D38] text-white p-8 sm:p-14 shadow-2xl">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-30 pointer-events-none"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80')`
            }}
          />
          <div className="relative z-10 max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/20 px-3 py-1 rounded-full border border-amber-400/30">
              Buyer Representation & Guidance
            </span>
            <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white leading-tight">
              Your Guide to Buying Property in the Dakota Plains & Lake Country
            </h1>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              Whether purchasing your first home in Fargo-Moorhead, expanding your tillable farm acres, or securing a private lake retreat, Dakota Plains Realty guides you with unmatched local expertise, rigorous due diligence, and zero upfront agent fees.
            </p>
            <div className="flex flex-wrap gap-3 pt-3">
              <button
                onClick={() => {
                  setCurrentPage('listings');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-sm shadow-sm transition-colors flex items-center gap-2"
              >
                <Search className="w-4 h-4" />
                <span>Search Current MLS Listings</span>
              </button>
              <button
                onClick={onOpenMortgageCalc}
                className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl text-sm border border-white/20 transition-colors flex items-center gap-2"
              >
                <Calculator className="w-4 h-4 text-amber-400" />
                <span>Estimate Monthly Payments</span>
              </button>
            </div>
          </div>
        </div>

        {/* 6-Step Buyer Process Overview */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded border border-amber-200">
              The Path to Ownership
            </span>
            <h2 className="text-3xl font-serif font-bold text-[#0F2C59]">
              The Dakota Plains 6-Step Buying Process
            </h2>
            <p className="text-sm text-slate-600">
              A proven, stress-free road map designed to protect your interests and negotiate the best possible terms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BUYER_STEPS.map((step) => (
              <div 
                key={step.step}
                className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-amber-400 hover:shadow-lg transition-all space-y-3 flex flex-col justify-between"
              >
                <div>
                  <span className="font-serif font-extrabold text-3xl text-amber-600/30 block mb-1">
                    {step.step}
                  </span>
                  <h3 className="font-bold text-lg text-[#0F2C59] font-serif">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2">
                    {step.desc}
                  </p>
                </div>
                <div className="pt-2 flex items-center gap-1.5 text-[11px] font-semibold text-amber-700">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>DPR Agent Supervised</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Regional Buyer Insights: ND vs MN */}
        <div className="bg-white rounded-2xl p-8 border border-slate-200/90 shadow-xs space-y-6">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-2.5 py-1 rounded border border-amber-200">
              Cross-Border Expertise
            </span>
            <h2 className="text-2xl font-serif font-bold text-[#0F2C59]">
              Buying in North Dakota vs. Minnesota: What You Need to Know
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              The Fargo-Moorhead metro straddles state lines. Our dual-licensed agents provide clarity on tax regulations, homestead protections, and closing customs across both states.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <h3 className="font-bold text-[#0F2C59] text-base flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                North Dakota (Fargo, West Fargo, Horace)
              </h3>
              <ul className="text-xs text-slate-700 space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Special Assessments:</strong> Infrastructure (curb, water, paving) often carried on property taxes; our agents verify exact payoff balances.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>State Income Tax:</strong> Low tiered state income tax rates (1.1% – 2.9%).</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Closing Customs:</strong> Typically settled via title companies in Cass County with standard warranty deeds.</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <h3 className="font-bold text-[#0F2C59] text-base flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                Minnesota (Moorhead, Detroit Lakes, Pelican Rapids)
              </h3>
              <ul className="text-xs text-slate-700 space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Homestead Market Value Exclusion:</strong> Significant property tax savings on primary owner-occupied residences.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Shoreland & Septic Rules:</strong> Strict MN DNR shoreline preservation guidelines and mandatory septic certifications for lake properties.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Well & Water Testing:</strong> Mandatory disclosure and certified state water testing prior to closing.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Buyer FAQs Accordion */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded border border-amber-200">
              Common Inquiries
            </span>
            <h2 className="text-3xl font-serif font-bold text-[#0F2C59]">
              Frequently Asked Questions for Home & Land Buyers
            </h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-3">
            {BUYER_FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div 
                  key={index}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs transition-all"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                  >
                    <span className="font-bold text-slate-900 text-sm sm:text-base">
                      {faq.q}
                    </span>
                    {isOpen ? <ChevronUp className="w-5 h-5 text-amber-600 shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Schedule a Buyer Strategy Consultation Form */}
        <div className="bg-[#0F2C59] text-white rounded-3xl p-8 sm:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/20 px-3 py-1 rounded border border-amber-400/30">
                Start Your Search With DPR
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-bold leading-tight">
                Schedule a Free Buyer Strategy Session
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Connect with an experienced local agent who knows every neighborhood, school zone, and upcoming off-market opportunity across North Dakota, South Dakota, and Minnesota.
              </p>
              <div className="pt-2 text-xs text-slate-300 space-y-2">
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  No pressure, no obligation initial planning
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  Custom MLS instant alerts matched to your exact wish list
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  Direct access to off-market farm, ranch, and residential properties
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white text-slate-900 rounded-2xl p-6 shadow-xl">
              {buyerSubmitted ? (
                <div className="text-center py-8 space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h3 className="font-bold text-lg text-[#0F2C59]">Consultation Request Received!</h3>
                  <p className="text-xs text-slate-600 max-w-sm mx-auto">
                    A Dakota Plains Realty buyer specialist will contact you within 24 hours to schedule your personalized strategy session.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleBuyerConsultSubmit} className="space-y-3.5">
                  <h3 className="font-bold text-base text-[#0F2C59] font-serif mb-2">
                    Request Buyer Consultation
                  </h3>
                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      className="w-full p-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="email"
                      required
                      placeholder="Email Address"
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      className="w-full p-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:border-amber-500"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone Number"
                      value={buyerPhone}
                      onChange={(e) => setBuyerPhone(e.target.value)}
                      className="w-full p-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-1">Property Interest</label>
                      <select
                        value={buyerInterest}
                        onChange={(e) => setBuyerInterest(e.target.value)}
                        className="w-full p-2 text-xs rounded-lg border border-slate-300 bg-white"
                      >
                        <option>Residential Home</option>
                        <option>Farmland / Tillable Acreage</option>
                        <option>Lakefront Property</option>
                        <option>Commercial / Investment</option>
                        <option>Auction Bidding</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-1">Buying Timeframe</label>
                      <select
                        value={buyerTimeframe}
                        onChange={(e) => setBuyerTimeframe(e.target.value)}
                        className="w-full p-2 text-xs rounded-lg border border-slate-300 bg-white"
                      >
                        <option>Immediate (0-30 Days)</option>
                        <option>1-3 Months</option>
                        <option>3-6 Months</option>
                        <option>Just Researching</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#0F2C59] hover:bg-[#163A6E] text-white font-bold text-xs rounded-lg transition-colors shadow-xs"
                  >
                    Schedule Free Consultation
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
