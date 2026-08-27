import React, { useState } from 'react';
import { 
  Gavel, 
  Trees, 
  MapPin, 
  Calendar, 
  Clock, 
  Download, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  TrendingUp, 
  Phone,
  FileText
} from 'lucide-react';
import { PropertyListing } from '../types';
import { PROPERTY_LISTINGS } from '../data/listings';

interface AuctionsPageProps {
  onSelectProperty: (property: PropertyListing) => void;
}

export const AuctionsPage: React.FC<AuctionsPageProps> = ({ onSelectProperty }) => {
  const [bidderName, setBidderName] = useState('');
  const [bidderEmail, setBidderEmail] = useState('');
  const [bidderPhone, setBidderPhone] = useState('');
  const [targetAuction, setTargetAuction] = useState('Richland County 320-Acre Prime Tillable Tract');
  const [registered, setRegistered] = useState(false);

  const auctionProperties = PROPERTY_LISTINGS.filter(p => p.status === 'auction' || p.propertyType === 'farm_ranch' || p.propertyType === 'land');

  const handleBidderRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setRegistered(true);
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="bg-[#FAF9F6] space-y-16 py-12 px-4 sm:px-6 lg:px-8" id="auctions-page-root">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Auctions Hero */}
        <div className="relative rounded-3xl overflow-hidden bg-[#0A1D38] text-white p-8 sm:p-14 shadow-2xl">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-35 pointer-events-none"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1600&q=80')`
            }}
          />
          <div className="relative z-10 max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/20 px-3 py-1 rounded-full border border-amber-400/30 flex items-center gap-1.5 w-fit">
              <Gavel className="w-3.5 h-3.5" />
              DPR Land & Real Estate Auction Division
            </span>
            <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white leading-tight">
              Premier Agricultural Land, Ranch & Estate Auctions
            </h1>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              We specialize in competitive live and online auctions for prime Midwest farmland, large hunting ranches, commercial assets, and legacy family estates across North Dakota, South Dakota, and Minnesota.
            </p>
            <div className="flex flex-wrap gap-3 pt-3">
              <a
                href="#upcoming-auctions"
                className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-sm transition-colors shadow-sm inline-flex items-center gap-2"
              >
                <Gavel className="w-4 h-4" />
                <span>View Scheduled Auctions</span>
              </a>
              <a
                href="tel:7015667080"
                className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl text-sm border border-white/20 transition-colors inline-flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Talk to Land Broker</span>
              </a>
            </div>
          </div>
        </div>

        {/* Why Choose DPR Auctions 3-Card Grid */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded border border-amber-200">
              The Auction Advantage
            </span>
            <h2 className="text-3xl font-serif font-bold text-[#0F2C59]">
              Why Sellers & Landowners Choose DPR Auctions
            </h2>
            <p className="text-sm text-slate-600">
              Eliminate lengthy negotiations and achieve true market value through spirited competitive bidding.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#0F2C59] text-amber-400 flex items-center justify-center">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-lg text-[#0F2C59]">
                True Market Price Discovery
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Auctions establish real-time fair market value. In high-demand agricultural markets, multi-tract bidding frequently sets new per-acre price benchmarks.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#0F2C59] text-amber-400 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-lg text-[#0F2C59]">
                Non-Contingent Cash Closings
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Properties sell "As-Is, Where-Is" with no appraisal or financing contingencies and substantial non-refundable earnest money placed immediately.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#0F2C59] text-amber-400 flex items-center justify-center">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-lg text-[#0F2C59]">
                Fixed Timeline & 30-Day Close
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                You control the schedule. The auction date and closing date are set from day one, allowing clear financial and 1031 tax exchange planning.
              </p>
            </div>
          </div>
        </div>

        {/* Featured Upcoming Auctions Section */}
        <div id="upcoming-auctions" className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-2.5 py-1 rounded border border-amber-200">
                Scheduled Bidding Events
              </span>
              <h2 className="text-3xl font-serif font-bold text-[#0F2C59] mt-2">
                Featured Land & Estate Auctions
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {auctionProperties.slice(0, 4).map((auction) => (
              <div 
                key={auction.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div className="relative aspect-16/9 bg-slate-900 overflow-hidden">
                  <img
                    src={auction.images[0]}
                    alt={auction.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-amber-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md flex items-center gap-1.5">
                    <Gavel className="w-3.5 h-3.5" />
                    <span>Live & Online Auction</span>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-xs text-white text-xs px-3 py-1 rounded-lg">
                    {auction.lotAcres ? `${auction.lotAcres} Total Acres` : `${auction.sqft.toLocaleString()} SqFt`}
                  </div>
                </div>

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
                      <span className="flex items-center gap-1 font-semibold text-amber-700">
                        <Calendar className="w-3.5 h-3.5" /> Next Month
                      </span>
                      <span>MLS# {auction.mlsNumber}</span>
                    </div>

                    <h3 className="text-xl font-bold font-serif text-[#0F2C59] mb-1">
                      {auction.title}
                    </h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mb-3">
                      <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      {auction.address}, {auction.city}, {auction.state}
                    </p>
                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {auction.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-[11px] uppercase font-bold text-slate-400 block">Starting Bid / Reserve</span>
                      <span className="text-xl font-extrabold text-[#0F2C59]">{formatCurrency(auction.price)}</span>
                    </div>
                    <button
                      onClick={() => onSelectProperty(auction)}
                      className="px-4 py-2 bg-[#0F2C59] hover:bg-[#163A6E] text-white font-bold text-xs rounded-lg transition-colors flex items-center gap-1"
                    >
                      <span>Auction Prospectus</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bidder Registration Form */}
        <div className="bg-[#0F2C59] text-white rounded-3xl p-8 sm:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/20 px-3 py-1 rounded border border-amber-400/30">
                Bidder Portal
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-bold leading-tight">
                Register to Bid or Request a Land Prospectus
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Receive complete bidder information packages including full FSA aerial maps, soil productivity indexes (PI ratings), real estate tax histories, and title commitments.
              </p>
              <div className="pt-2 text-xs text-slate-300 space-y-1.5">
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  Instant access to download printable auction brochures
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  Live online & phone bidding credentials provided
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white text-slate-900 rounded-2xl p-6 shadow-xl">
              {registered ? (
                <div className="text-center py-8 space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h3 className="font-bold text-lg text-[#0F2C59]">Bidder Registration Received!</h3>
                  <p className="text-xs text-slate-600 max-w-sm mx-auto">
                    The DPR Land & Auction team will provide your bidder package and confirm your credentials for the upcoming event.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleBidderRegister} className="space-y-3.5">
                  <h3 className="font-bold text-base text-[#0F2C59] font-serif mb-2">
                    Register for Bidding / Prospectus
                  </h3>
                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Your Full Legal Name"
                      value={bidderName}
                      onChange={(e) => setBidderName(e.target.value)}
                      className="w-full p-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="email"
                      required
                      placeholder="Email Address"
                      value={bidderEmail}
                      onChange={(e) => setBidderEmail(e.target.value)}
                      className="w-full p-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:border-amber-500"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone Number"
                      value={bidderPhone}
                      onChange={(e) => setBidderPhone(e.target.value)}
                      className="w-full p-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1">Target Auction / Tract</label>
                    <select
                      value={targetAuction}
                      onChange={(e) => setTargetAuction(e.target.value)}
                      className="w-full p-2.5 text-xs rounded-lg border border-slate-300 bg-white"
                    >
                      <option>Richland County 320-Acre Prime Tillable Tract</option>
                      <option>Clay County 160-Acre Red River Valley Farmland</option>
                      <option>Cass County Commercial Flex Facility</option>
                      <option>General Bidder Registration (All Future Auctions)</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-lg transition-colors shadow-xs"
                  >
                    Register as Qualified Bidder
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
