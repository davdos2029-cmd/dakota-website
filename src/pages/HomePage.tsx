import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  Building2, 
  DollarSign, 
  ArrowRight, 
  CheckCircle2, 
  Gavel, 
  ShieldCheck, 
  Sparkles, 
  Star, 
  Quote, 
  Users, 
  Trees, 
  ChevronRight,
  TrendingUp,
  Award,
  Phone,
  Calculator
} from 'lucide-react';
import { PropertyListing, Agent, PageView, PropertyType } from '../types';
import { PropertyCard } from '../components/PropertyCard';
import { AgentCard } from '../components/AgentCard';
import { COMPANY_INFO, TESTIMONIALS_DATA } from '../data/content';
import { PROPERTY_LISTINGS } from '../data/listings';
import { AGENTS_DATA } from '../data/agents';

interface HomePageProps {
  onSelectProperty: (property: PropertyListing) => void;
  savedPropertyIds: string[];
  onToggleSave: (propertyId: string) => void;
  setCurrentPage: (page: PageView) => void;
  onOpenValuation: () => void;
  onOpenMortgageCalc: () => void;
  onSearchSubmit: (params: { city?: string; propertyType?: string; maxPrice?: number }) => void;
  onContactAgent: (agent: Agent) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onSelectProperty,
  savedPropertyIds,
  onToggleSave,
  setCurrentPage,
  onOpenValuation,
  onOpenMortgageCalc,
  onSearchSubmit,
  onContactAgent
}) => {
  // Hero Search States
  const [searchCity, setSearchCity] = useState('');
  const [searchType, setSearchType] = useState('');
  const [searchPrice, setSearchPrice] = useState('');

  // Featured Listings Filter Tab
  const [activeListingTab, setActiveListingTab] = useState<'all' | PropertyType>('all');

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit({
      city: searchCity || undefined,
      propertyType: searchType || undefined,
      maxPrice: searchPrice ? Number(searchPrice) : undefined
    });
    setCurrentPage('listings');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredFeaturedListings = PROPERTY_LISTINGS.filter(p => {
    if (activeListingTab === 'all') return true;
    return p.propertyType === activeListingTab;
  });

  const featuredAgents = AGENTS_DATA.filter(a => a.featured).slice(0, 4);

  return (
    <div className="space-y-0" id="homepage-root">
      {/* 1. Full-Viewport-Width Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-[#071324] text-white px-4 sm:px-6 lg:px-8 py-20 overflow-hidden">
        {/* Cinematic Dakota Landscape Backdrop with Subtle Zoom */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-45 transform scale-105 animate-subtle-zoom"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=85')`,
          }}
        />
        {/* Dark Vignette Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-[#0A1628]/60 to-black/70 pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
          {/* Tagline Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs sm:text-sm font-bold tracking-wider uppercase animate-fade-in shadow-lg">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            North Dakota • South Dakota • Minnesota
          </div>

          {/* Main Headline */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-extrabold tracking-tight text-white leading-tight drop-shadow-md">
              There is <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-200 italic underline decoration-amber-500/50">NOTHING</span> plain about us.
            </h1>
            <p className="text-lg sm:text-xl text-slate-200 max-w-2xl mx-auto font-light leading-relaxed">
              Your premier regional brokerage for fine residential estates, prime Red River Valley farmland, lakefront retreats, and competitive real estate auctions.
            </p>
          </div>

          {/* Prominent Property Search Bar */}
          <div className="max-w-4xl mx-auto bg-white/95 backdrop-blur-md p-3 sm:p-4 rounded-2xl shadow-2xl border border-white/20 text-slate-800">
            <form onSubmit={handleHeroSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* Location Input */}
              <div className="relative text-left">
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1 px-1">
                  Location / City
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-600" />
                  <select
                    value={searchCity}
                    onChange={(e) => setSearchCity(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:border-amber-500"
                  >
                    <option value="">All Locations (ND, SD, MN)</option>
                    <option value="Fargo">Fargo, ND</option>
                    <option value="West Fargo">West Fargo, ND</option>
                    <option value="Moorhead">Moorhead, MN</option>
                    <option value="Horace">Horace, ND</option>
                    <option value="Detroit Lakes">Detroit Lakes, MN</option>
                    <option value="Bismarck">Bismarck, ND</option>
                    <option value="Sioux Falls">Sioux Falls, SD</option>
                  </select>
                </div>
              </div>

              {/* Property Type Dropdown */}
              <div className="relative text-left">
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1 px-1">
                  Property Type
                </label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-600" />
                  <select
                    value={searchType}
                    onChange={(e) => setSearchType(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:border-amber-500"
                  >
                    <option value="">All Property Types</option>
                    <option value="residential">Residential Homes</option>
                    <option value="farm_ranch">Farmland & Ranches</option>
                    <option value="lake_recreational">Lake & Waterfront</option>
                    <option value="commercial">Commercial & Flex</option>
                    <option value="land">Development Land</option>
                  </select>
                </div>
              </div>

              {/* Price Range Dropdown */}
              <div className="relative text-left">
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1 px-1">
                  Max Price
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-600" />
                  <select
                    value={searchPrice}
                    onChange={(e) => setSearchPrice(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:border-amber-500"
                  >
                    <option value="">Any Price Limit</option>
                    <option value="400000">Up to $400,000</option>
                    <option value="600000">Up to $600,000</option>
                    <option value="850000">Up to $850,000</option>
                    <option value="1200000">Up to $1.2M</option>
                    <option value="2000000">Up to $2.0M+</option>
                  </select>
                </div>
              </div>

              {/* Submit Search Button */}
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full py-3 bg-[#0F2C59] hover:bg-[#163A6E] active:bg-[#081B38] text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg transition-all"
                >
                  <Search className="w-4 h-4 text-amber-400" />
                  <span>Search Properties</span>
                </button>
              </div>
            </form>
          </div>

          {/* Quick Stats Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-4 text-white/90">
            {COMPANY_INFO.stats.map((st, i) => (
              <div key={i} className="p-3 rounded-xl bg-slate-900/60 backdrop-blur-xs border border-white/10 text-center">
                <span className="font-serif font-black text-2xl sm:text-3xl text-amber-400 block">{st.value}</span>
                <span className="text-xs text-slate-300 font-medium">{st.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Brand Value Proposition: "The Dakota Plains Standard" */}
      <section className="py-20 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              Why Dakota Plains Realty
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0F2C59]">
              Rooted in local knowledge. Elevated by modern execution.
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              For over 16 years, our family-owned brokerage has combined generational agriculture roots with state-of-the-art marketing, bespoke residential service, and strategic live auctions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-amber-400 transition-all shadow-xs flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#0F2C59] text-amber-400 flex items-center justify-center shadow-sm">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#0F2C59] font-serif">
                  Honesty & Complete Transparency
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  We believe in treating every client like family. You receive honest valuations, unvarnished property assessments, and transparent guidance at every step.
                </p>
              </div>
              <button 
                onClick={() => setCurrentPage('about')}
                className="mt-6 text-xs font-bold text-amber-700 hover:text-amber-800 flex items-center gap-1"
              >
                Our Company Story →
              </button>
            </div>

            {/* Card 2 */}
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-amber-400 transition-all shadow-xs flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#0F2C59] text-amber-400 flex items-center justify-center shadow-sm">
                  <Trees className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#0F2C59] font-serif">
                  Land, Ranches & Farm Expertise
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Deep agricultural knowledge spanning soil productivity indices, tile drainage, grazing rights, conservation programs, and farmland lease agreements across 3 states.
                </p>
              </div>
              <button 
                onClick={() => setCurrentPage('auctions')}
                className="mt-6 text-xs font-bold text-amber-700 hover:text-amber-800 flex items-center gap-1"
              >
                Explore DPR Land Division →
              </button>
            </div>

            {/* Card 3 */}
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-amber-400 transition-all shadow-xs flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#0F2C59] text-amber-400 flex items-center justify-center shadow-sm">
                  <Gavel className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#0F2C59] font-serif">
                  Live & Timed Online Auctions
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Our dedicated real estate auction platform creates competitive bidding environments, setting market records for agricultural land, estates, and commercial assets.
                </p>
              </div>
              <button 
                onClick={() => setCurrentPage('auctions')}
                className="mt-6 text-xs font-bold text-amber-700 hover:text-amber-800 flex items-center gap-1"
              >
                Upcoming Real Estate Auctions →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Listings Section with Tabs */}
      <section className="py-20 bg-[#F8F9FA] px-4 sm:px-6 lg:px-8" id="featured-listings-section">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-2.5 py-1 rounded border border-amber-200">
                Curated Opportunities
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0F2C59] mt-2">
                Featured Properties & New Exclusives
              </h2>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-1.5 p-1 bg-white rounded-xl border border-slate-200 shadow-xs">
              {[
                { id: 'all', label: 'All Properties' },
                { id: 'residential', label: 'Residential' },
                { id: 'farm_ranch', label: 'Farmland & Ranches' },
                { id: 'lake_recreational', label: 'Lake Properties' },
                { id: 'commercial', label: 'Commercial' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveListingTab(tab.id as any)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                    activeListingTab === tab.id
                      ? 'bg-[#0F2C59] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Listings Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFeaturedListings.slice(0, 6).map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onSelectProperty={onSelectProperty}
                isSaved={savedPropertyIds.includes(property.id)}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>

          {/* View All Listings Button */}
          <div className="text-center mt-12">
            <button
              onClick={() => {
                setCurrentPage('listings');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-8 py-3.5 bg-[#0F2C59] hover:bg-[#163A6E] text-white font-bold text-sm rounded-xl shadow-md hover:shadow-lg transition-all inline-flex items-center gap-2"
            >
              <span>Explore All {PROPERTY_LISTINGS.length} DPR Listings & Search MLS</span>
              <ArrowRight className="w-4 h-4 text-amber-400" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. Instant Home Valuation & Seller Banner */}
      <section className="py-16 bg-[#0F2C59] text-white px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-amber-500/10 to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
          <div className="max-w-2xl space-y-3 text-center lg:text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-3 py-1 rounded border border-amber-400/20">
              Thinking of Selling in ND, SD, or MN?
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white leading-tight">
              Discover what your property is worth in today’s active market
            </h2>
            <p className="text-sm text-slate-300">
              Get an instant algorithmic valuation estimate, followed by a complimentary, in-depth Comparative Market Analysis prepared by our licensed broker team.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full sm:w-auto">
            <button
              onClick={onOpenValuation}
              className="px-6 py-3.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-sm flex items-center justify-center gap-2 transition-all shadow-md"
            >
              <Sparkles className="w-4 h-4" />
              <span>Get Free Instant Valuation</span>
            </button>
            <button
              onClick={() => {
                setCurrentPage('sell');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl text-sm border border-white/20 flex items-center justify-center gap-2 transition-all"
            >
              <span>Our Seller Marketing Strategy</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. DPR Land & Auctions Spotlight */}
      <section className="py-20 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Image Showcase */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 aspect-4/3">
                <img
                  src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80"
                  alt="Dakota Farmland"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="px-2.5 py-1 rounded bg-amber-500 text-slate-950 font-bold text-xs uppercase mb-2 inline-block">
                    DPR Land & Auctions Division
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold">
                    Agricultural, Hunting & Recreational Specialists
                  </h3>
                  <p className="text-xs text-slate-200 mt-1">
                    Licensed auctioneers and land brokers representing premier tracts across the Midwest.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Information */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                Specialized Brokerage & Auctions
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0F2C59] leading-tight">
                Maximizing value for landowners, farmers, and investors.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Whether you are executing a 1031 exchange, transitioning multi-generational farmland, leasing agricultural acres, or seeking high-yield tillable acreage, our specialized agricultural team delivers unmatched precision.
              </p>

              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900">Customized Land Marketing Plans:</span>
                    <span className="text-slate-600 ml-1">Comprehensive soil maps, drone aerial boundaries, drainage analyses, and national buyer outreach.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900">Live & Timed Online Auctions:</span>
                    <span className="text-slate-600 ml-1">Competitive multi-tract bidding formats that establish true market peaks without financing contingencies.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900">Professional Farm Lease Management:</span>
                    <span className="text-slate-600 ml-1">Connecting non-operator landowners with top-tier tenant farmers on custom cash or crop-share agreements.</span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    setCurrentPage('auctions');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-6 py-3 bg-[#0F2C59] hover:bg-[#163A6E] text-white font-bold text-sm rounded-xl inline-flex items-center gap-2 shadow-sm transition-all"
                >
                  <span>Learn More About DPR Auctions & Land</span>
                  <ChevronRight className="w-4 h-4 text-amber-400" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Featured Agents Highlight */}
      <section className="py-20 bg-[#F8F9FA] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-2.5 py-1 rounded border border-amber-200">
                Our Dedicated Team
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0F2C59] mt-2">
                Meet the Realtors® of Dakota Plains Realty
              </h2>
              <p className="text-slate-600 text-sm mt-1">
                Experienced professionals licensed across North Dakota, South Dakota, and Minnesota.
              </p>
            </div>

            <button
              onClick={() => {
                setCurrentPage('agents');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-sm font-bold text-[#0F2C59] hover:text-amber-700 flex items-center gap-1"
            >
              <span>View Full Agent Roster ({AGENTS_DATA.length})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredAgents.map((agent) => (
              <AgentCard
                key={agent.id}
                agent={agent}
                onContactAgent={onContactAgent}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Client Testimonials & Reviews */}
      <section className="py-20 bg-white border-t border-slate-200 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              Client Experiences
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0F2C59]">
              Trusted by families, farmers, and investors across the plains
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TESTIMONIALS_DATA.map((test) => (
              <div
                key={test.id}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4 hover:shadow-lg transition-all"
              >
                <div>
                  <div className="flex text-amber-500 mb-3">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-slate-300 mb-2" />
                  <p className="text-xs text-slate-700 italic leading-relaxed">
                    "{test.quote}"
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/80">
                  <p className="text-sm font-bold text-[#0F2C59]">{test.clientName}</p>
                  <p className="text-[11px] text-slate-500">{test.location} • {test.propertyType}</p>
                  {test.agentName && (
                    <p className="text-[10px] text-amber-700 font-semibold mt-1">
                      Agent: {test.agentName}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Bottom Ready to Connect Call to Action */}
      <section className="py-16 bg-slate-900 text-white text-center px-4 sm:px-6 lg:px-8 border-t border-slate-800">
        <div className="max-w-3xl mx-auto space-y-5">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Ready to find your next home, farmland, or investment?
          </h2>
          <p className="text-slate-300 text-base leading-relaxed">
            Connect directly with our Fargo headquarters or request an obligation-free consultation with one of our specialized Realtors®.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="tel:7015667080"
              className="px-6 py-3.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-sm inline-flex items-center gap-2 shadow-md transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>Call (701) 566-7080</span>
            </a>
            <button
              onClick={() => {
                setCurrentPage('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-3.5 bg-[#0F2C59] hover:bg-[#163A6E] text-white font-bold rounded-xl text-sm border border-slate-700 inline-flex items-center gap-2 transition-all"
            >
              <span>Schedule Office Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
