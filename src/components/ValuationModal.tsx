import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Home, 
  TrendingUp, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck,
  Building,
  MapPin,
  DollarSign
} from 'lucide-react';
import { COMPANY_INFO } from '../data/content';

interface ValuationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ValuationModal: React.FC<ValuationModalProps> = ({
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<1 | 2>(1);
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Fargo');
  const [state, setState] = useState('ND');
  const [zip, setZip] = useState('58104');
  const [propertyType, setPropertyType] = useState('single_family');
  const [sqft, setSqft] = useState(2400);
  const [beds, setBeds] = useState(4);
  const [baths, setBaths] = useState(3);
  const [condition, setCondition] = useState('excellent');
  
  const [ownerName, setOwnerName] = useState('');
  const [ownerEmail, setOwnerEmail] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [cmaRequested, setCmaRequested] = useState(false);

  // Compute calculated market estimate based on regional square footage rates
  const baseRatePerSqFt = propertyType === 'lake' ? 295 : propertyType === 'acreage' ? 240 : city === 'Fargo' ? 185 : 170;
  const conditionMultiplier = condition === 'excellent' ? 1.15 : condition === 'good' ? 1.05 : 0.95;
  const estimatedValue = Math.round(sqft * baseRatePerSqFt * conditionMultiplier);
  const lowRange = Math.round(estimatedValue * 0.94);
  const highRange = Math.round(estimatedValue * 1.06);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val);
  };

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (address) {
      setStep(2);
    }
  };

  const handleCmaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCmaRequested(true);
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
      id="home-valuation-modal"
    >
      <div 
        className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#0F2C59] text-white">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <div>
              <h3 className="font-serif font-bold text-lg">Instant Home Valuation & Market Estimate</h3>
              <p className="text-xs text-slate-300">Powered by Dakota Plains Realty Local Market Data</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {step === 1 ? (
            <form onSubmit={handleStep1Submit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Property Street Address</label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-amber-600 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. 5420 Golden Valley Pkwy S"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">City</label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full p-2 text-xs rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="Fargo">Fargo, ND</option>
                    <option value="West Fargo">West Fargo, ND</option>
                    <option value="Moorhead">Moorhead, MN</option>
                    <option value="Horace">Horace, ND</option>
                    <option value="Grand Forks">Grand Forks, ND</option>
                    <option value="Bismarck">Bismarck, ND</option>
                    <option value="Detroit Lakes">Detroit Lakes, MN</option>
                    <option value="Sioux Falls">Sioux Falls, SD</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">State</label>
                  <select
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full p-2 text-xs rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="ND">ND</option>
                    <option value="MN">MN</option>
                    <option value="SD">SD</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">ZIP Code</label>
                  <input
                    type="text"
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                    className="w-full p-2 text-xs rounded-lg border border-slate-300"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Property Type</label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full p-2 text-xs rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="single_family">Single Family</option>
                    <option value="townhome">Townhome</option>
                    <option value="acreage">Rural Acreage</option>
                    <option value="lake">Lake Property</option>
                    <option value="farm">Farmland</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Approx SqFt</label>
                  <input
                    type="number"
                    value={sqft}
                    onChange={(e) => setSqft(Number(e.target.value))}
                    className="w-full p-2 text-xs rounded-lg border border-slate-300"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Bedrooms</label>
                  <select
                    value={beds}
                    onChange={(e) => setBeds(Number(e.target.value))}
                    className="w-full p-2 text-xs rounded-lg border border-slate-300 bg-white"
                  >
                    {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} Beds</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Bathrooms</label>
                  <select
                    value={baths}
                    onChange={(e) => setBaths(Number(e.target.value))}
                    className="w-full p-2 text-xs rounded-lg border border-slate-300 bg-white"
                  >
                    {[1,2,3,4,5].map(n => <option key={n} value={n}>{n} Baths</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Property Condition</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'excellent', label: 'Updated / Turnkey' },
                    { id: 'good', label: 'Well Maintained' },
                    { id: 'needs_work', label: 'Needs Updates' }
                  ].map((cond) => (
                    <button
                      key={cond.id}
                      type="button"
                      onClick={() => setCondition(cond.id)}
                      className={`p-2.5 rounded-lg border text-xs font-semibold transition-all ${
                        condition === cond.id 
                          ? 'border-amber-600 bg-amber-50 text-amber-900 shadow-xs' 
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {cond.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-lg text-sm flex items-center justify-center gap-2 transition-colors mt-4 shadow-sm"
              >
                <span>Calculate Instant Valuation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <div className="space-y-6">
              {/* Valuation Result Display */}
              <div className="text-center p-6 bg-slate-50 border border-slate-200 rounded-xl">
                <p className="text-xs uppercase font-bold tracking-widest text-slate-500">
                  Estimated Market Value for {address}, {city}
                </p>
                <div className="text-3xl sm:text-4xl font-extrabold text-[#0F2C59] my-2">
                  {formatCurrency(estimatedValue)}
                </div>
                <p className="text-xs text-amber-800 font-semibold">
                  Estimated Range: {formatCurrency(lowRange)} – {formatCurrency(highRange)}
                </p>
                <p className="text-[11px] text-slate-400 mt-2">
                  Based on recent MLS closed sales in {city} and surrounding Red River Valley micro-markets.
                </p>
              </div>

              {/* Request Comprehensive Free CMA Report */}
              <div className="p-5 bg-amber-50/70 border border-amber-200 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <ShieldCheck className="w-5 h-5 text-amber-700" />
                  <h4 className="font-bold text-slate-900 text-sm">
                    Get an Official Broker Comparative Market Analysis (CMA)
                  </h4>
                </div>
                <p className="text-xs text-slate-600 mb-4">
                  Online algorithms cannot account for your custom renovations, lot positioning, or unique upgrades. Let our licensed agents review your property and provide an in-depth market report.
                </p>

                {cmaRequested ? (
                  <div className="bg-emerald-100 border border-emerald-300 p-4 rounded-lg text-emerald-900 text-xs text-center space-y-1">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 mx-auto" />
                    <p className="font-bold">CMA Request Sent to DPR Specialists!</p>
                    <p>A Dakota Plains Realty broker will prepare your detailed report and contact you shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleCmaSubmit} className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        type="text"
                        required
                        placeholder="Your Name"
                        value={ownerName}
                        onChange={(e) => setOwnerName(e.target.value)}
                        className="text-xs p-2.5 rounded-lg border border-slate-300 bg-white"
                      />
                      <input
                        type="email"
                        required
                        placeholder="Email Address"
                        value={ownerEmail}
                        onChange={(e) => setOwnerEmail(e.target.value)}
                        className="text-xs p-2.5 rounded-lg border border-slate-300 bg-white"
                      />
                      <input
                        type="tel"
                        required
                        placeholder="Phone Number"
                        value={ownerPhone}
                        onChange={(e) => setOwnerPhone(e.target.value)}
                        className="text-xs p-2.5 rounded-lg border border-slate-300 bg-white"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-2.5 bg-[#0F2C59] hover:bg-[#163A6E] text-white font-bold text-xs rounded-lg transition-colors shadow-xs"
                    >
                      Request Free Official Broker Valuation Report
                    </button>
                  </form>
                )}
              </div>

              <div className="flex justify-between items-center pt-2 text-xs">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-slate-500 hover:text-slate-800 font-semibold"
                >
                  ← Edit Property Details
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="text-[#0F2C59] font-bold hover:underline"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
