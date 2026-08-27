import React from 'react';
import { 
  ShieldCheck, 
  Trees, 
  Users, 
  MapPin, 
  Award, 
  HeartHandshake, 
  Building2, 
  ArrowRight,
  CheckCircle2,
  Phone
} from 'lucide-react';
import { COMPANY_INFO } from '../data/content';
import { PageView } from '../types';

interface AboutPageProps {
  setCurrentPage: (page: PageView) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ setCurrentPage }) => {
  const companyStory = `For over 16 years, Dakota Plains Realty has stood as a beacon of trust, market intelligence, and dedicated service across North Dakota, South Dakota, and Minnesota.

Founded in Fargo with deep multi-generational roots in both agricultural farming and urban residential development, our brokerage was built on a singular conviction: real estate should be guided by straightforward honesty, uncompromising integrity, and an obsessive commitment to client outcomes.

Today, Dakota Plains Realty represents hundreds of residential homeowners, farm operators, commercial investors, and estate executors each year. Whether facilitating a first-time home purchase in Fargo-Moorhead, negotiating a complex 1031 farmland exchange, or hosting a high-stakes competitive land auction, our team delivers personalized, sophisticated representation that truly sets us apart.`;

  const companyValues = [
    {
      title: 'Honesty & Direct Truth',
      desc: 'We provide unvarnished market feedback, objective pricing, and complete transparency in every transaction without gimmicks or misleading promises.'
    },
    {
      title: 'Market Information & Mastery',
      desc: 'From hyper-local micro-neighborhood comps to soil productivity indices and cross-state tax differences, our agents are true market authorities.'
    },
    {
      title: 'Uncompromising Integrity',
      desc: 'We uphold the Realtor® Code of Ethics rigorously. Your fiduciary interests, privacy, and long-term financial security always come first.'
    },
    {
      title: 'Family & Regional Roots',
      desc: 'As an independent family-oriented brokerage, we treat every buyer, seller, farmer, and investor with genuine Midwest hospitality and care.'
    }
  ];

  return (
    <div className="bg-[#FAF9F6] space-y-16 py-12 px-4 sm:px-6 lg:px-8" id="about-page-root">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* About Hero */}
        <div className="relative rounded-3xl overflow-hidden bg-[#0A1D38] text-white p-8 sm:p-14 shadow-2xl">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-30 pointer-events-none"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80')`
            }}
          />
          <div className="relative z-10 max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/20 px-3 py-1 rounded-full border border-amber-400/30">
              Our Story & Heritage
            </span>
            <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white leading-tight">
              Rooted in the Dakotas. Committed to You.
            </h1>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              Founded over 16 years ago in Fargo, Dakota Plains Realty was built on the fundamental promise that every client deserves straightforward honesty, unmatched local market information, and steadfast integrity.
            </p>
          </div>
        </div>

        {/* Story & Philosophy Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              The Dakota Plains Heritage
            </span>
            <h2 className="text-3xl font-serif font-bold text-[#0F2C59] leading-tight">
              "There is NOTHING plain about us!"
            </h2>
            <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-line">
              {companyStory}
            </p>
            <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-xl">
              <p className="text-xs text-amber-900 font-semibold italic">
                "We don’t just broker real estate; we build enduring relationships that span generations of families, agricultural producers, and regional business leaders."
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-slate-200 aspect-4/3">
              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80"
                alt="Modern Real Estate Office"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Core Values 4-Pillar Grid */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded border border-amber-200">
              Guiding Principles
            </span>
            <h2 className="text-3xl font-serif font-bold text-[#0F2C59]">
              Our Core Company Values
            </h2>
            <p className="text-sm text-slate-600">
              Four non-negotiable standards that shape every interaction and transaction.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {companyValues.map((val, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-amber-400 hover:shadow-lg transition-all space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-xl bg-[#0F2C59] text-amber-400 flex items-center justify-center shadow-xs">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#0F2C59]">
                    {val.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {val.desc}
                  </p>
                </div>
                <div className="pt-2 flex items-center gap-1.5 text-[11px] font-semibold text-amber-700">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified DPR Standard</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Regional Coverage Grid */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xs space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded border border-amber-200">
              Service Territories
            </span>
            <h2 className="text-3xl font-serif font-bold text-[#0F2C59]">
              Tri-State Brokerage Network
            </h2>
            <p className="text-sm text-slate-600">
              Fully licensed across North Dakota, South Dakota, and Minnesota with deep hyper-local expertise in each market.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-3">
              <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
              <h3 className="font-serif font-bold text-xl text-[#0F2C59]">North Dakota</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Fargo, West Fargo, Horace, Casselton, Grand Forks, Bismarck, Mandan, Minot & Eastern Farmland.
              </p>
              <div className="pt-2 text-xs font-bold text-[#0F2C59]">
                Residential • Agricultural • Commercial
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-3">
              <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
              <h3 className="font-serif font-bold text-xl text-[#0F2C59]">Minnesota</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Moorhead, Dilworth, Detroit Lakes, Pelican Rapids, Perham, Battle Lake & Otter Tail County Lakes.
              </p>
              <div className="pt-2 text-xs font-bold text-[#0F2C59]">
                Lake Country • Residential • Farmland
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-3">
              <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
              <h3 className="font-serif font-bold text-xl text-[#0F2C59]">South Dakota</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Sioux Falls, Brookings, Watertown, Aberdeen & Eastern Tillable Crop and Pasture Land.
              </p>
              <div className="pt-2 text-xs font-bold text-[#0F2C59]">
                Land Auctions • Ranches • Residential
              </div>
            </div>
          </div>
        </div>

        {/* CTA to Connect with Agents */}
        <div className="text-center bg-[#0F2C59] text-white rounded-3xl p-8 sm:p-12 shadow-2xl space-y-6">
          <h2 className="text-2xl sm:text-4xl font-serif font-bold">
            Work with a dedicated Dakota Plains Realtor®
          </h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            Our team of licensed agents is ready to assist you with every facet of residential, farm, and commercial real estate.
          </p>
          <div className="flex justify-center gap-4">
            <button
              onClick={() => {
                setCurrentPage('agents');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-sm transition-colors shadow-md"
            >
              Meet Our Agent Team
            </button>
            <button
              onClick={() => {
                setCurrentPage('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl text-sm border border-white/20 transition-colors"
            >
              Contact Headquarters
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
