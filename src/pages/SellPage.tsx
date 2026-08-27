import React, { useState } from 'react';
import { 
  Sparkles, 
  TrendingUp, 
  Camera, 
  Layers, 
  CheckCircle2, 
  Gavel, 
  ArrowRight, 
  ShieldCheck, 
  DollarSign, 
  Home, 
  ChevronDown, 
  ChevronUp,
  FileText
} from 'lucide-react';
import { SELLER_STEPS, SELLER_FAQS } from '../data/content';

interface SellPageProps {
  onOpenValuation: () => void;
}

export const SellPage: React.FC<SellPageProps> = ({ onOpenValuation }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [sellerName, setSellerName] = useState('');
  const [sellerEmail, setSellerEmail] = useState('');
  const [sellerPhone, setSellerPhone] = useState('');
  const [sellerAddress, setSellerAddress] = useState('');
  const [sellerType, setSellerType] = useState('Single Family Home');
  const [sellerTimeframe, setSellerTimeframe] = useState('Next 1-3 Months');
  const [sellerSubmitted, setSellerSubmitted] = useState(false);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const handleCmaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSellerSubmitted(true);
  };

  return (
    <div className="bg-[#FAF9F6] space-y-16 py-12 px-4 sm:px-6 lg:px-8" id="sell-page-root">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Hero Section */}
        <div className="relative rounded-3xl overflow-hidden bg-[#0A1D38] text-white p-8 sm:p-14 shadow-2xl">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-30 pointer-events-none"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80')`
            }}
          />
          <div className="relative z-10 max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/20 px-3 py-1 rounded-full border border-amber-400/30">
              Seller Representation & Marketing
            </span>
            <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white leading-tight">
              Sell Your Home, Land, or Estate for Maximum Market Value
            </h1>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              Dakota Plains Realty combines high-impact digital marketing, HDR architectural photography, drone media, and multi-state MLS syndication to position your property ahead of the competition.
            </p>
            <div className="pt-3">
              <button
                onClick={onOpenValuation}
                className="px-7 py-3.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Calculate Your Instant Home Valuation</span>
              </button>
            </div>
          </div>
        </div>

        {/* 5-Step DPR Marketing Blueprint */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded border border-amber-200">
              How We Sell
            </span>
            <h2 className="text-3xl font-serif font-bold text-[#0F2C59]">
              The Dakota Plains 5-Step Marketing Blueprint
            </h2>
            <p className="text-sm text-slate-600">
              Our proven marketing strategy is engineered to generate intense buyer interest, multiple offers, and seamless transactions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SELLER_STEPS.map((step) => (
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
                  <span>DPR Marketing Standard</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Comparison: Traditional Listing vs DPR Real Estate Auction */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-2.5 py-1 rounded border border-amber-200">
              Tailored Selling Options
            </span>
            <h2 className="text-3xl font-serif font-bold text-[#0F2C59]">
              Traditional Listing vs. Live DPR Auction
            </h2>
            <p className="text-sm text-slate-600">
              We provide both traditional MLS retail brokerage and specialized real estate auction services to suit your specific asset type and timeline.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Traditional */}
            <div className="p-7 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-[#0F2C59] text-amber-400 rounded-xl">
                  <Home className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-[#0F2C59] font-serif">Traditional MLS Listing</h3>
                  <p className="text-xs text-slate-500">Ideal for residential homes, townhomes & standard commercial</p>
                </div>
              </div>
              <ul className="text-xs text-slate-700 space-y-2.5 pt-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Full MLS syndication to Zillow, Realtor.com, Redfin, and regional brokerage feeds.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Negotiable closing timeline and flexible seller possession dates.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Comprehensive buyer showings, open houses, and counter-offer negotiation.</span>
                </li>
              </ul>
            </div>

            {/* Auction */}
            <div className="p-7 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-amber-600 text-white rounded-xl">
                  <Gavel className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-[#0F2C59] font-serif">DPR Land & Estate Auction</h3>
                  <p className="text-xs text-slate-500">Ideal for agricultural farmland, rural acreages, estates & unique assets</p>
                </div>
              </div>
              <ul className="text-xs text-slate-700 space-y-2.5 pt-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <span>Definite sale date chosen by you; property sells "As-Is, Where-Is" with no contingencies.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <span>Competitive multi-buyer bidding creates upward price pressure, often surpassing market caps.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <span>Substantial non-refundable earnest money deposits and fast 30-day closing cycles.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Seller FAQs */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded border border-amber-200">
              Seller Knowledge Base
            </span>
            <h2 className="text-3xl font-serif font-bold text-[#0F2C59]">
              Frequently Asked Questions About Selling
            </h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-3">
            {SELLER_FAQS.map((faq, index) => {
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

        {/* Request Official Broker CMA Form */}
        <div className="bg-[#0F2C59] text-white rounded-3xl p-8 sm:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/20 px-3 py-1 rounded border border-amber-400/30">
                Complimentary Consultation
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-bold leading-tight">
                Request a Custom Comparative Market Analysis (CMA)
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Receive an in-depth report evaluating recent sales comps, current active competition, and tailored pricing strategies for your exact neighborhood or county.
              </p>
              <div className="pt-2 text-xs text-slate-300 space-y-2">
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  100% Free, zero commitment valuation review
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  Includes suggested pre-listing home improvements & ROI
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white text-slate-900 rounded-2xl p-6 shadow-xl">
              {sellerSubmitted ? (
                <div className="text-center py-8 space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h3 className="font-bold text-lg text-[#0F2C59]">CMA Request Submitted!</h3>
                  <p className="text-xs text-slate-600 max-w-sm mx-auto">
                    A Dakota Plains Realty valuation expert will analyze your property and deliver your comprehensive valuation report promptly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleCmaSubmit} className="space-y-3.5">
                  <h3 className="font-bold text-base text-[#0F2C59] font-serif mb-2">
                    Property Details for Valuation
                  </h3>
                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Property Address (Street, City, State, ZIP)"
                      value={sellerAddress}
                      onChange={(e) => setSellerAddress(e.target.value)}
                      className="w-full p-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name"
                      value={sellerName}
                      onChange={(e) => setSellerName(e.target.value)}
                      className="w-full p-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="email"
                      required
                      placeholder="Email Address"
                      value={sellerEmail}
                      onChange={(e) => setSellerEmail(e.target.value)}
                      className="w-full p-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:border-amber-500"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone Number"
                      value={sellerPhone}
                      onChange={(e) => setSellerPhone(e.target.value)}
                      className="w-full p-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-1">Property Type</label>
                      <select
                        value={sellerType}
                        onChange={(e) => setSellerType(e.target.value)}
                        className="w-full p-2 text-xs rounded-lg border border-slate-300 bg-white"
                      >
                        <option>Single Family Home</option>
                        <option>Townhome / Condo</option>
                        <option>Tillable Farmland</option>
                        <option>Rural Acreage / Ranch</option>
                        <option>Lakefront Property</option>
                        <option>Commercial Asset</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-1">Target Timeline</label>
                      <select
                        value={sellerTimeframe}
                        onChange={(e) => setSellerTimeframe(e.target.value)}
                        className="w-full p-2 text-xs rounded-lg border border-slate-300 bg-white"
                      >
                        <option>Immediately (0-30 Days)</option>
                        <option>Next 1-3 Months</option>
                        <option>Next 3-6 Months</option>
                        <option>Just Planning Ahead</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-lg transition-colors shadow-xs"
                  >
                    Request Free Broker CMA Valuation Report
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
