import React, { useState } from 'react';
import { 
  Bed, 
  Bath, 
  Square, 
  MapPin, 
  Heart, 
  Eye, 
  Trees, 
  Gavel, 
  ChevronLeft, 
  ChevronRight,
  Sparkles,
  Calendar
} from 'lucide-react';
import { PropertyListing } from '../types';
import { AGENTS_DATA } from '../data/agents';

interface PropertyCardProps {
  property: PropertyListing;
  onSelectProperty: (property: PropertyListing) => void;
  isSaved: boolean;
  onToggleSave: (propertyId: string) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  onSelectProperty,
  isSaved,
  onToggleSave
}) => {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const agent = AGENTS_DATA.find(a => a.id === property.agentId);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val);
  };

  const getStatusBadge = () => {
    switch (property.status) {
      case 'new':
        return <span className="bg-emerald-600 text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-xs">New Listing</span>;
      case 'price_reduced':
        return <span className="bg-rose-600 text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-xs">Price Reduced</span>;
      case 'auction':
        return (
          <span className="bg-amber-600 text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-xs flex items-center gap-1">
            <Gavel className="w-3 h-3" /> Auction
          </span>
        );
      case 'pending':
        return <span className="bg-amber-700 text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-xs">Pending</span>;
      default:
        return <span className="bg-[#0F2C59] text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-xs">Active</span>;
    }
  };

  const getPropertyTypeLabel = () => {
    switch (property.propertyType) {
      case 'farm_ranch': return 'Farmland & Ranch';
      case 'lake_recreational': return 'Lake & Waterfront';
      case 'commercial': return 'Commercial Asset';
      case 'land': return 'Land Development';
      default: return 'Single Family Home';
    }
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  return (
    <div 
      className="group bg-white rounded-xl overflow-hidden border border-slate-200/90 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer transform hover:-translate-y-1"
      onClick={() => onSelectProperty(property)}
      id={`property-card-${property.id}`}
    >
      {/* Property Image Container */}
      <div className="relative aspect-16/10 w-full overflow-hidden bg-slate-100">
        <img
          src={property.images[currentImgIndex]}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Gradient Overlay for Top Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          {getStatusBadge()}
          <span className="bg-slate-900/80 backdrop-blur-xs text-slate-100 text-[11px] font-medium px-2 py-0.5 rounded-md">
            {getPropertyTypeLabel()}
          </span>
        </div>

        {/* Favorite Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(property.id);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-transform active:scale-90 z-10 ${
            isSaved 
              ? 'bg-rose-50 text-rose-500 shadow-md' 
              : 'bg-white/80 hover:bg-white text-slate-700 hover:text-rose-500 shadow-xs'
          }`}
          title={isSaved ? 'Remove from Saved' : 'Save Property'}
          aria-label="Save Property"
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>

        {/* Multi-image carousel controls */}
        {property.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/40 hover:bg-black/70 text-white opacity-0 group-hover:opacity-100 transition-opacity z-10"
              aria-label="Previous Image"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/40 hover:bg-black/70 text-white opacity-0 group-hover:opacity-100 transition-opacity z-10"
              aria-label="Next Image"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <div className="absolute bottom-2.5 right-3 px-2 py-0.5 rounded bg-black/60 text-[10px] font-semibold text-white backdrop-blur-xs z-10">
              {currentImgIndex + 1}/{property.images.length}
            </div>
          </>
        )}

        {/* Open House Pill if available */}
        {property.openHouse && (
          <div className="absolute bottom-2.5 left-3 z-10 bg-amber-500 text-slate-950 px-2 py-0.5 rounded text-[11px] font-bold flex items-center gap-1 shadow-sm">
            <Calendar className="w-3 h-3" />
            <span>Open: {property.openHouse.date}</span>
          </div>
        )}
      </div>

      {/* Property Information Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Price Row */}
          <div className="flex items-baseline justify-between mb-1.5">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-extrabold text-[#0F2C59] tracking-tight">
                {formatCurrency(property.price)}
              </span>
              {property.originalPrice && property.originalPrice > property.price && (
                <span className="text-xs text-slate-400 line-through">
                  {formatCurrency(property.originalPrice)}
                </span>
              )}
            </div>
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              MLS# {property.mlsNumber.split('-').pop()}
            </span>
          </div>

          {/* Title / Description snippet */}
          <h3 className="font-bold text-slate-900 text-base leading-snug line-clamp-1 group-hover:text-amber-700 transition-colors">
            {property.title}
          </h3>

          {/* Address */}
          <p className="flex items-center gap-1 text-slate-500 text-xs mt-1">
            <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>{property.address}, {property.city}, {property.state} {property.zip}</span>
          </p>
        </div>

        {/* Property Specs Pill Grid */}
        <div className="pt-4 mt-3 border-t border-slate-100">
          <div className="grid grid-cols-3 gap-2 text-slate-700 text-xs">
            {property.propertyType === 'farm_ranch' || property.propertyType === 'land' ? (
              <>
                <div className="flex items-center gap-1.5">
                  <Trees className="w-3.5 h-3.5 text-amber-600" />
                  <span className="font-semibold">{property.lotAcres}</span>
                  <span className="text-slate-500">Acres</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Square className="w-3.5 h-3.5 text-amber-600" />
                  <span className="font-semibold">{property.state}</span>
                  <span className="text-slate-500">Parcel</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-amber-700">{property.status === 'auction' ? 'Auction' : 'Cropland'}</span>
                </div>
              </>
            ) : property.propertyType === 'commercial' ? (
              <>
                <div className="flex items-center gap-1.5 col-span-2">
                  <Square className="w-3.5 h-3.5 text-amber-600" />
                  <span className="font-bold">{property.sqft.toLocaleString()}</span>
                  <span className="text-slate-500">SqFt Leasable</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-slate-700">{property.lotAcres} Ac</span>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center gap-1.5">
                  <Bed className="w-3.5 h-3.5 text-amber-600" />
                  <span className="font-bold">{property.bedrooms}</span>
                  <span className="text-slate-500">Beds</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Bath className="w-3.5 h-3.5 text-amber-600" />
                  <span className="font-bold">{property.bathrooms}</span>
                  <span className="text-slate-500">Baths</span>
                </div>
                <div className="flex items-center gap-1.5 justify-end">
                  <Square className="w-3.5 h-3.5 text-amber-600" />
                  <span className="font-bold">{property.sqft.toLocaleString()}</span>
                  <span className="text-slate-500">SqFt</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Agent attribution footer */}
        {agent && (
          <div className="mt-3.5 pt-3 border-t border-slate-100/80 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <img
                src={agent.image}
                alt={agent.name}
                className="w-6 h-6 rounded-full object-cover border border-slate-200"
              />
              <span className="text-slate-600 font-medium truncate max-w-[130px]">{agent.name}</span>
            </div>
            <span className="text-amber-700 font-semibold flex items-center gap-1 text-[11px] group-hover:translate-x-0.5 transition-transform">
              View Details →
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
