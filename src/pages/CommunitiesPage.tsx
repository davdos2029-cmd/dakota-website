import React, { useState } from 'react';
import { 
  MapPin, 
  Users, 
  GraduationCap, 
  TrendingUp, 
  ArrowRight, 
  Building2, 
  Trees, 
  Compass
} from 'lucide-react';
import { COMMUNITIES_DATA } from '../data/communities';
import { PageView } from '../types';

interface CommunitiesPageProps {
  onSelectCommunity: (cityName: string) => void;
}

export const CommunitiesPage: React.FC<CommunitiesPageProps> = ({ onSelectCommunity }) => {
  const [selectedState, setSelectedState] = useState<'all' | 'North Dakota' | 'Minnesota' | 'South Dakota'>('all');

  const filteredCommunities = COMMUNITIES_DATA.filter(c => {
    if (selectedState === 'all') return true;
    return c.state === selectedState;
  });

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-12 px-4 sm:px-6 lg:px-8 space-y-12" id="communities-page-root">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            Regional Guides & Insights
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#0F2C59]">
            Communities of the Dakota Plains & Lakes
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Explore market dynamics, median home values, top-rated school districts, and lifestyle highlights across our primary service territories in North Dakota, South Dakota, and Minnesota.
          </p>

          {/* State Filter Buttons */}
          <div className="flex justify-center gap-2 pt-2">
            {[
              { id: 'all', label: 'All Regions' },
              { id: 'North Dakota', label: 'North Dakota' },
              { id: 'Minnesota', label: 'Minnesota Lakes' },
              { id: 'South Dakota', label: 'South Dakota' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setSelectedState(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedState === tab.id
                    ? 'bg-[#0F2C59] text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Communities 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredCommunities.map((comm) => (
            <div 
              key={comm.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group"
            >
              {/* Community Image Banner */}
              <div className="relative aspect-16/9 overflow-hidden bg-slate-900">
                <img
                  src={comm.image}
                  alt={comm.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-3 left-3 bg-amber-500 text-slate-950 text-xs font-black px-2.5 py-0.5 rounded shadow-xs uppercase">
                  {comm.state}
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-serif font-bold text-2xl leading-tight">
                    {comm.name}
                  </h3>
                  <p className="text-xs text-amber-300 font-semibold mt-0.5">
                    {comm.tagline}
                  </p>
                </div>
              </div>

              {/* Community Info Body */}
              <div className="p-6 space-y-5 flex-1 flex flex-col justify-between">
                <p className="text-xs text-slate-600 leading-relaxed">
                  {comm.description}
                </p>

                {/* Key Metrics Bar */}
                <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-slate-50 border border-slate-100 text-center">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase font-bold block">Median Price</span>
                    <span className="text-xs font-extrabold text-[#0F2C59]">{comm.medianHomePrice}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase font-bold block">Population</span>
                    <span className="text-xs font-extrabold text-[#0F2C59]">{comm.population}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase font-bold block">Schools Rating</span>
                    <span className="text-xs font-extrabold text-amber-700">{comm.schoolRating}</span>
                  </div>
                </div>

                {/* Highlights Tags */}
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1.5">Community Highlights</span>
                  <div className="flex flex-wrap gap-1.5">
                    {comm.highlights.map((h, i) => (
                      <span key={i} className="text-[11px] font-medium bg-amber-50 text-amber-900 border border-amber-200/60 px-2 py-0.5 rounded">
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom CTA */}
                <div className="pt-2">
                  <button
                    onClick={() => onSelectCommunity(comm.name)}
                    className="w-full py-2.5 bg-[#0F2C59] hover:bg-[#163A6E] text-white font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow-xs"
                  >
                    <span>View {comm.name} Available Listings</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
