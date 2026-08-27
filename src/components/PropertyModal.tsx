import React, { useState } from 'react';
import { 
  X, 
  Bed, 
  Bath, 
  Square, 
  MapPin, 
  Heart, 
  Calendar, 
  Phone, 
  Mail, 
  Share2, 
  Printer, 
  Check, 
  ChevronLeft, 
  ChevronRight, 
  Gavel, 
  ShieldCheck, 
  DollarSign, 
  Calculator,
  Compass,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { PropertyListing } from '../types';
import { AGENTS_DATA } from '../data/agents';

interface PropertyModalProps {
  property: PropertyListing | null;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: (propertyId: string) => void;
  onOpenMortgageCalc: () => void;
}

export const PropertyModal: React.FC<PropertyModalProps> = ({
  property,
  onClose,
  isSaved,
  onToggleSave,
  onOpenMortgageCalc
}) => {
  if (!property) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [tourDate, setTourDate] = useState('');
  const [tourTime, setTourTime] = useState('10:00 AM');
  const [tourName, setTourName] = useState('');
  const [tourPhone, setTourPhone] = useState('');
  const [tourEmail, setTourEmail] = useState('');
  const [tourSubmitted, setTourSubmitted] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const agent = AGENTS_DATA.find(a => a.id === property.agentId) || AGENTS_DATA[0];

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val);
  };

  const handleTourSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTourSubmitted(true);
    setTimeout(() => {
      // keep success visible
    }, 4000);
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 3000);
  };

  // Estimated monthly payment (30 yr fixed, 20% down, 6.75% rate)
  const loanAmount = property.price * 0.8;
  const monthlyRate = 0.0675 / 12;
  const numPayments = 360;
  const monthlyPrincipalInterest = Math.round(
    (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numPayments))) / 
    (Math.pow(1 + monthlyRate, numPayments) - 1)
  );
  const monthlyTaxes = Math.round(property.annualTaxes / 12);
  const monthlyInsurance = Math.round((property.price * 0.004) / 12);
  const totalMonthly = monthlyPrincipalInterest + monthlyTaxes + monthlyInsurance + (property.hoaFee || 0);

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex justify-center p-2 sm:p-4 md:p-6"
      onClick={onClose}
      id="property-detail-modal"
    >
      <div 
        className="bg-white w-full max-w-5xl rounded-2xl shadow-2xl overflow-hidden my-auto flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50/80 shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-[#0F2C59] text-white">
              MLS# {property.mlsNumber}
            </span>
            <span className="text-xs text-slate-500 hidden sm:inline">
              {property.city}, {property.state} • {property.neighborhood || 'Red River Valley'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleSave(property.id)}
              className={`p-2 rounded-lg border transition-all ${
                isSaved 
                  ? 'bg-rose-50 border-rose-200 text-rose-600' 
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
              title={isSaved ? 'Saved' : 'Save Property'}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-500' : ''}`} />
            </button>
            <button
              onClick={handleShare}
              className="p-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 transition-all relative"
              title="Share listing"
            >
              {copiedLink ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
              {copiedLink && (
                <span className="absolute -bottom-8 right-0 bg-slate-900 text-white text-[10px] px-2 py-1 rounded shadow">
                  Copied!
                </span>
              )}
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-6 space-y-8 flex-1">
          {/* Photo Gallery Hero */}
          <div className="space-y-3">
            <div className="relative aspect-16/9 md:aspect-21/9 w-full rounded-xl overflow-hidden bg-slate-900 shadow-inner">
              <img
                src={property.images[activeImageIndex]}
                alt={property.title}
                className="w-full h-full object-cover"
              />
              {property.images.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition-all shadow-md"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setActiveImageIndex((prev) => (prev + 1) % property.images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition-all shadow-md"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-3 right-4 px-3 py-1 bg-black/70 backdrop-blur-xs rounded-full text-white text-xs font-semibold">
                    Photo {activeImageIndex + 1} of {property.images.length}
                  </div>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            {property.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {property.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 h-14 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                      activeImageIndex === idx ? 'border-amber-500 scale-102 shadow-sm' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumb" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Title, Pricing & Core Stats */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-6 border-b border-slate-200">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900 uppercase">
                  {property.propertyType.replace('_', ' & ')}
                </span>
                {property.status === 'auction' && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-600 text-white flex items-center gap-1">
                    <Gavel className="w-3 h-3" /> Live Auction
                  </span>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#0F2C59]">
                {property.title}
              </h1>
              <p className="text-slate-600 flex items-center gap-1.5 mt-1 text-sm">
                <MapPin className="w-4 h-4 text-amber-600 shrink-0" />
                {property.address}, {property.city}, {property.state} {property.zip}
              </p>
            </div>

            <div className="text-left md:text-right bg-slate-50 md:bg-transparent p-4 md:p-0 rounded-xl">
              <span className="text-3xl sm:text-4xl font-extrabold text-[#0F2C59] tracking-tight">
                {formatCurrency(property.price)}
              </span>
              <p className="text-xs text-slate-500 mt-1">
                Est. {formatCurrency(totalMonthly)}/month • 20% down, 30-yr fixed
              </p>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-[#0F2C59]/5 border border-[#0F2C59]/15">
            {property.bedrooms > 0 ? (
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-white shadow-xs text-[#0F2C59]">
                  <Bed className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Bedrooms</p>
                  <p className="text-base font-bold text-slate-900">{property.bedrooms} Beds</p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-white shadow-xs text-[#0F2C59]">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Classification</p>
                  <p className="text-base font-bold text-slate-900">Commercial / Ag</p>
                </div>
              </div>
            )}

            {property.bathrooms > 0 ? (
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-white shadow-xs text-[#0F2C59]">
                  <Bath className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Bathrooms</p>
                  <p className="text-base font-bold text-slate-900">{property.bathrooms} Baths</p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-white shadow-xs text-[#0F2C59]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Zoning</p>
                  <p className="text-base font-bold text-slate-900">Ag / Commercial</p>
                </div>
              </div>
            )}

            {property.sqft > 0 && (
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-white shadow-xs text-[#0F2C59]">
                  <Square className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Finished Area</p>
                  <p className="text-base font-bold text-slate-900">{property.sqft.toLocaleString()} SqFt</p>
                </div>
              </div>
            )}

            {property.lotAcres && (
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-white shadow-xs text-[#0F2C59]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Lot / Acreage</p>
                  <p className="text-base font-bold text-slate-900">{property.lotAcres} Acres</p>
                </div>
              </div>
            )}
          </div>

          {/* Two Column Layout: Details & Scheduling Form */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left 2 Cols: Description & Highlights */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2.5">About This Property</h3>
                <p className="text-slate-700 leading-relaxed text-sm whitespace-pre-line">
                  {property.description}
                </p>
              </div>

              {/* Key Features */}
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">Key Amenities & Property Highlights</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {property.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-sm text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Property Details Table */}
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">Comprehensive Specifications</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-3 gap-x-6 text-sm border-t border-b border-slate-200 py-4">
                  <div>
                    <span className="text-slate-500 text-xs block">Property Type</span>
                    <span className="font-semibold text-slate-800 capitalize">{property.propertyType.replace('_', ' ')}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-xs block">Year Built</span>
                    <span className="font-semibold text-slate-800">{property.yearBuilt > 0 ? property.yearBuilt : 'N/A (Land)'}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-xs block">Annual Taxes</span>
                    <span className="font-semibold text-slate-800">{formatCurrency(property.annualTaxes)}/yr</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-xs block">MLS Identifier</span>
                    <span className="font-semibold text-slate-800">{property.mlsNumber}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-xs block">HOA / Association Fee</span>
                    <span className="font-semibold text-slate-800">{property.hoaFee ? `${formatCurrency(property.hoaFee)}/mo` : 'None'}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-xs block">Status</span>
                    <span className="font-semibold text-slate-800 uppercase text-xs">{property.status}</span>
                  </div>
                </div>
              </div>

              {/* Mortgage Quick Breakdown Box */}
              <div className="p-5 rounded-xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-amber-400 font-semibold text-sm">
                    <Calculator className="w-4 h-4" />
                    <span>Estimated Monthly Payment</span>
                  </div>
                  <p className="text-2xl font-bold text-white mt-1">
                    {formatCurrency(totalMonthly)} <span className="text-xs font-normal text-slate-400">/ mo</span>
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Principal & Interest ({formatCurrency(monthlyPrincipalInterest)}) + Taxes ({formatCurrency(monthlyTaxes)}) + Ins ({formatCurrency(monthlyInsurance)})
                  </p>
                </div>
                <button
                  onClick={onOpenMortgageCalc}
                  className="px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-lg text-xs transition-colors shrink-0"
                >
                  Custom Calculator →
                </button>
              </div>
            </div>

            {/* Right Column: Assigned Agent & Schedule Showing Form */}
            <div className="space-y-5">
              {/* Agent Profile Box */}
              <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/70">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Listing Agent Representative
                </p>
                <div className="flex items-center gap-3.5 mb-3">
                  <img
                    src={agent.image}
                    alt={agent.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-amber-500/40 shadow-xs"
                  />
                  <div>
                    <h4 className="font-bold text-[#0F2C59] text-base">{agent.name}</h4>
                    <p className="text-xs text-slate-600">{agent.title}</p>
                    <span className="text-[10px] font-semibold text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded mt-1 inline-block">
                      Licensed in {agent.licenses.join(', ')}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-200/80 text-xs">
                  <a
                    href={`tel:${agent.phone.replace(/[^0-9]/g, '')}`}
                    className="flex items-center gap-2 text-slate-700 hover:text-[#0F2C59] font-medium transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-amber-600" />
                    <span>{agent.phone}</span>
                  </a>
                  <a
                    href={`mailto:${agent.email}`}
                    className="flex items-center gap-2 text-slate-700 hover:text-[#0F2C59] font-medium transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-amber-600" />
                    <span>{agent.email}</span>
                  </a>
                </div>
              </div>

              {/* Schedule Showing / Inquire Box */}
              <div className="p-5 rounded-xl border border-amber-200/80 bg-amber-50/40">
                <h4 className="font-bold text-slate-900 text-sm mb-1 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-amber-600" />
                  Schedule a Private Showing
                </h4>
                <p className="text-xs text-slate-600 mb-4">
                  Request an in-person or live video walk-through with a Dakota Plains Realty specialist.
                </p>

                {tourSubmitted ? (
                  <div className="bg-emerald-100 border border-emerald-300 p-3.5 rounded-lg text-emerald-900 text-xs text-center space-y-1">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 mx-auto" />
                    <p className="font-bold">Showing Request Received!</p>
                    <p>{agent.name} will contact you shortly to confirm your appointment for this property.</p>
                  </div>
                ) : (
                  <form onSubmit={handleTourSubmit} className="space-y-3">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">Preferred Date</label>
                        <input
                          type="date"
                          required
                          value={tourDate}
                          onChange={(e) => setTourDate(e.target.value)}
                          className="w-full text-xs p-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">Preferred Time</label>
                        <select
                          value={tourTime}
                          onChange={(e) => setTourTime(e.target.value)}
                          className="w-full text-xs p-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-amber-500"
                        >
                          <option>9:00 AM</option>
                          <option>10:00 AM</option>
                          <option>1:00 PM</option>
                          <option>3:00 PM</option>
                          <option>5:30 PM</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <input
                        type="text"
                        required
                        placeholder="Your Full Name"
                        value={tourName}
                        onChange={(e) => setTourName(e.target.value)}
                        className="w-full text-xs p-2.5 rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <input
                        type="tel"
                        required
                        placeholder="Phone Number"
                        value={tourPhone}
                        onChange={(e) => setTourPhone(e.target.value)}
                        className="w-full text-xs p-2.5 rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <input
                        type="email"
                        required
                        placeholder="Email Address"
                        value={tourEmail}
                        onChange={(e) => setTourEmail(e.target.value)}
                        className="w-full text-xs p-2.5 rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-[#0F2C59] hover:bg-[#163A6E] text-white font-bold text-xs rounded-lg transition-colors shadow-xs"
                    >
                      Request Tour with DPR
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
