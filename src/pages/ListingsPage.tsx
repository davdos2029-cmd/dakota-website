import React, { useState, useMemo } from 'react';
import { 
  Search, 
  MapPin, 
  Building2, 
  DollarSign, 
  Bed, 
  Bath, 
  SlidersHorizontal, 
  Map, 
  Grid, 
  RotateCcw, 
  Bell, 
  Layers, 
  Sparkles, 
  CheckCircle2, 
  Info,
  ChevronDown
} from 'lucide-react';
import { PropertyListing, SearchFilters, PropertyType, PropertyStatus } from '../types';
import { PropertyCard } from '../components/PropertyCard';
import { InteractiveMap } from '../components/InteractiveMap';
import { PROPERTY_LISTINGS } from '../data/listings';

interface ListingsPageProps {
  onSelectProperty: (property: PropertyListing) => void;
  savedPropertyIds: string[];
  onToggleSave: (propertyId: string) => void;
  initialFilters?: Partial<SearchFilters>;
}

export const ListingsPage: React.FC<ListingsPageProps> = ({
  onSelectProperty,
  savedPropertyIds,
  onToggleSave,
  initialFilters
}) => {
  // Filter States
  const [query, setQuery] = useState(initialFilters?.query || '');
  const [selectedCity, setSelectedCity] = useState(initialFilters?.city || '');
  const [selectedType, setSelectedType] = useState(initialFilters?.propertyType || '');
  const [minPrice, setMinPrice] = useState(initialFilters?.minPrice || 0);
  const [maxPrice, setMaxPrice] = useState(initialFilters?.maxPrice || 3000000);
  const [minBeds, setMinBeds] = useState('');
  const [minBaths, setMinBaths] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'price_asc' | 'price_desc' | 'sqft_desc'>('newest');
  
  // View Toggle: Grid vs Map
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');

  // IDX Ready Mode Demo Toggle
  const [showIdxPlaceholder, setShowIdxPlaceholder] = useState(false);
  const [saveSearchModalOpen, setSaveSearchModalOpen] = useState(false);
  const [searchAlertEmail, setSearchAlertEmail] = useState('');
  const [searchAlertCreated, setSearchAlertCreated] = useState(false);

  // Filtered Properties Computation
  const filteredListings = useMemo(() => {
    return PROPERTY_LISTINGS.filter((prop) => {
      // Query Search
      if (query.trim()) {
        const q = query.toLowerCase();
        const matchTitle = prop.title.toLowerCase().includes(q);
        const matchCity = prop.city.toLowerCase().includes(q);
        const matchAddress = prop.address.toLowerCase().includes(q);
        const matchMls = prop.mlsNumber.toLowerCase().includes(q);
        const matchDesc = prop.description.toLowerCase().includes(q);
        if (!matchTitle && !matchCity && !matchAddress && !matchMls && !matchDesc) {
          return false;
        }
      }

      // City Filter
      if (selectedCity && prop.city.toLowerCase() !== selectedCity.toLowerCase()) {
        return false;
      }

      // Property Type Filter
      if (selectedType && prop.propertyType !== selectedType) {
        return false;
      }

      // Price Filters
      if (prop.price < minPrice || (maxPrice > 0 && prop.price > maxPrice)) {
        return false;
      }

      // Beds & Baths Filter
      if (minBeds && prop.bedrooms < Number(minBeds)) {
        return false;
      }
      if (minBaths && prop.bathrooms < Number(minBaths)) {
        return false;
      }

      // Status
      if (statusFilter && prop.status !== statusFilter) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price_asc') return a.price - b.price;
      if (sortBy === 'price_desc') return b.price - a.price;
      if (sortBy === 'sqft_desc') return b.sqft - a.sqft;
      return 0; // default order
    });
  }, [query, selectedCity, selectedType, minPrice, maxPrice, minBeds, minBaths, statusFilter, sortBy]);

  const handleResetFilters = () => {
    setQuery('');
    setSelectedCity('');
    setSelectedType('');
    setMinPrice(0);
    setMaxPrice(3000000);
    setMinBeds('');
    setMinBaths('');
    setStatusFilter('');
    setSortBy('newest');
  };

  const handleSaveSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchAlertEmail.trim()) {
      setSearchAlertCreated(true);
      setTimeout(() => {
        setSaveSearchModalOpen(false);
        setSearchAlertCreated(false);
        setSearchAlertEmail('');
      }, 2500);
    }
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-10 px-4 sm:px-6 lg:px-8 space-y-8" id="listings-page-root">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-2.5 py-1 rounded border border-amber-200">
              MLS Search & DPR Exclusives
            </span>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#0F2C59] mt-2">
              Property Listings across ND, SD & MN
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Search single-family homes, farmland acreage, lake retreats, commercial buildings, and live auctions.
            </p>
          </div>

          {/* View Mode & Save Search Buttons */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setSaveSearchModalOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 flex items-center gap-1.5 shadow-xs transition-colors"
            >
              <Bell className="w-4 h-4 text-amber-600" />
              <span>Save Search Alert</span>
            </button>

            {/* Grid / Map Switcher */}
            <div className="flex items-center bg-white border border-slate-200 p-1 rounded-xl shadow-xs">
              <button
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  viewMode === 'grid' ? 'bg-[#0F2C59] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
                <span>Grid View</span>
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  viewMode === 'map' ? 'bg-[#0F2C59] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Map className="w-3.5 h-3.5" />
                <span>Map View</span>
              </button>
            </div>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm space-y-4">
          {/* Top Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by neighborhood, address, city, keyword, or MLS#..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:border-amber-500 focus:bg-white transition-colors"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-700"
              >
                ✕ Clear
              </button>
            )}
          </div>

          {/* Filter Dropdown Selectors */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {/* City */}
            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">City / Region</label>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:border-amber-500"
              >
                <option value="">All Cities</option>
                <option value="Fargo">Fargo, ND</option>
                <option value="West Fargo">West Fargo, ND</option>
                <option value="Moorhead">Moorhead, MN</option>
                <option value="Horace">Horace, ND</option>
                <option value="Detroit Lakes">Detroit Lakes, MN</option>
                <option value="Bismarck">Bismarck, ND</option>
                <option value="Sioux Falls">Sioux Falls, SD</option>
              </select>
            </div>

            {/* Property Type */}
            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Property Type</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:border-amber-500"
              >
                <option value="">All Property Types</option>
                <option value="residential">Residential Homes</option>
                <option value="farm_ranch">Farmland & Ranches</option>
                <option value="lake_recreational">Lake & Waterfront</option>
                <option value="commercial">Commercial Flex</option>
                <option value="land">Development Land</option>
              </select>
            </div>

            {/* Price Max */}
            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Max Price</label>
              <select
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:border-amber-500"
              >
                <option value="3000000">No Max Limit</option>
                <option value="450000">Up to $450,000</option>
                <option value="650000">Up to $650,000</option>
                <option value="900000">Up to $900,000</option>
                <option value="1500000">Up to $1.5M</option>
                <option value="2500000">Up to $2.5M</option>
              </select>
            </div>

            {/* Bedrooms */}
            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Bedrooms</label>
              <select
                value={minBeds}
                onChange={(e) => setMinBeds(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:border-amber-500"
              >
                <option value="">Any Beds</option>
                <option value="2">2+ Beds</option>
                <option value="3">3+ Beds</option>
                <option value="4">4+ Beds</option>
                <option value="5">5+ Beds</option>
              </select>
            </div>

            {/* Bathrooms */}
            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Bathrooms</label>
              <select
                value={minBaths}
                onChange={(e) => setMinBaths(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:border-amber-500"
              >
                <option value="">Any Baths</option>
                <option value="2">2+ Baths</option>
                <option value="3">3+ Baths</option>
                <option value="4">4+ Baths</option>
              </select>
            </div>

            {/* Sort Order */}
            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:border-amber-500"
              >
                <option value="newest">Featured & Newest</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="sqft_desc">Largest SqFt</option>
              </select>
            </div>
          </div>

          {/* Active Filters Row & Reset */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
            <span className="font-semibold text-slate-700">
              Showing <span className="font-extrabold text-[#0F2C59]">{filteredListings.length}</span> properties
            </span>

            <button
              onClick={handleResetFilters}
              className="text-amber-700 hover:text-amber-900 font-bold flex items-center gap-1 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset All Filters</span>
            </button>
          </div>
        </div>

        {/* IDX Feed Ready Placeholder Toggle Module */}
        <div className="p-4 bg-slate-900 text-white rounded-xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5">
            <Layers className="w-4 h-4 text-amber-400 shrink-0" />
            <div>
              <span className="font-bold text-amber-400">MLS IDX Integration Architecture:</span>
              <span className="text-slate-300 ml-1">
                Engineered for direct drop-in IDX widgets (Showcase IDX, iHomeFinder, FlexMLS, Bridge Interactive).
              </span>
            </div>
          </div>
          <button
            onClick={() => setShowIdxPlaceholder(!showIdxPlaceholder)}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-semibold shrink-0 border border-slate-700"
          >
            {showIdxPlaceholder ? 'Hide IDX Status Panel' : 'View IDX Integration Specs'}
          </button>
        </div>

        {showIdxPlaceholder && (
          <div className="p-5 bg-amber-50 border border-amber-200 rounded-xl text-amber-950 text-xs space-y-2 animate-fade-in">
            <h4 className="font-bold text-sm flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-amber-700" />
              MLS / IDX Feed Readiness Verified
            </h4>
            <p>
              This UI provides standard CSS wrapper containers compatible with FlexMLS RETS / RESO Web API data streams. Custom CSS variables (<code className="font-mono bg-amber-100 px-1 py-0.5 rounded">--font-serif</code>, <code className="font-mono bg-amber-100 px-1 py-0.5 rounded">#0F2C59</code>, <code className="font-mono bg-amber-100 px-1 py-0.5 rounded">#C59B27</code>) ensure third-party embedded MLS search widgets seamlessly blend with Dakota Plains Realty’s visual identity.
            </p>
          </div>
        )}

        {/* Listings Display: Grid vs Map */}
        {viewMode === 'grid' ? (
          filteredListings.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredListings.map((prop) => (
                <PropertyCard
                  key={prop.id}
                  property={prop}
                  onSelectProperty={onSelectProperty}
                  isSaved={savedPropertyIds.includes(prop.id)}
                  onToggleSave={onToggleSave}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 p-8 space-y-3">
              <Building2 className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="text-xl font-serif font-bold text-slate-800">No properties matched your current filter criteria</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Try widening your price range, selecting a different city, or resetting filters to view all available listings.
              </p>
              <button
                onClick={handleResetFilters}
                className="mt-4 px-6 py-2.5 bg-[#0F2C59] text-white font-bold rounded-lg text-xs"
              >
                Reset All Filters
              </button>
            </div>
          )
        ) : (
          <InteractiveMap
            properties={filteredListings}
            onSelectProperty={onSelectProperty}
            selectedCityFilter={selectedCity}
          />
        )}
      </div>

      {/* Save Search Modal */}
      {saveSearchModalOpen && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSaveSearchModalOpen(false)}
        >
          <div 
            className="bg-white max-w-md w-full rounded-2xl p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-amber-600" />
                <h3 className="font-serif font-bold text-lg text-[#0F2C59]">Save Custom Search Alert</h3>
              </div>
              <button 
                onClick={() => setSaveSearchModalOpen(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Receive automatic email notifications the moment new properties matching your current criteria (City: {selectedCity || 'All'}, Type: {selectedType || 'All'}) are listed on the MLS.
            </p>

            {searchAlertCreated ? (
              <div className="p-4 bg-emerald-100 text-emerald-900 rounded-xl text-center text-xs space-y-1 font-semibold">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 mx-auto" />
                <p>Search Alert Successfully Activated!</p>
              </div>
            ) : (
              <form onSubmit={handleSaveSearch} className="space-y-3">
                <input
                  type="email"
                  required
                  placeholder="Enter your email for listing alerts..."
                  value={searchAlertEmail}
                  onChange={(e) => setSearchAlertEmail(e.target.value)}
                  className="w-full p-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:border-amber-500"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#0F2C59] hover:bg-[#163A6E] text-white font-bold text-xs rounded-lg shadow-sm"
                >
                  Activate Instant MLS Alerts
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
