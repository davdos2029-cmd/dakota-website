import React, { useState } from 'react';
import { 
  MapPin, 
  Layers, 
  ZoomIn, 
  ZoomOut, 
  Navigation, 
  Building2, 
  Trees, 
  Bed, 
  Bath, 
  Square,
  ExternalLink,
  Gavel,
  Compass
} from 'lucide-react';
import { PropertyListing } from '../types';

interface InteractiveMapProps {
  properties: PropertyListing[];
  onSelectProperty: (property: PropertyListing) => void;
  selectedCityFilter?: string;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  properties,
  onSelectProperty,
  selectedCityFilter
}) => {
  const [activePin, setActivePin] = useState<PropertyListing | null>(null);
  const [mapRegion, setMapRegion] = useState<'all' | 'fargo' | 'lakes' | 'bismarck' | 'sioux_falls'>('all');

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val);
  };

  // Convert real geographic coords to relative map canvas coordinates (percentages)
  // Region bounds: Lat 43.0 to 48.0, Lng -101.5 to -95.0
  const getMapPosition = (lat: number, lng: number) => {
    if (mapRegion === 'fargo') {
      // Focus on Fargo-Moorhead Metro (Lat ~46.7 to 47.0, Lng ~-97.1 to -96.7)
      const x = ((lng - (-97.15)) / ((-96.7) - (-97.15))) * 80 + 10;
      const y = (1 - (lat - 46.7) / (47.0 - 46.7)) * 80 + 10;
      return { x: Math.min(Math.max(x, 8), 92), y: Math.min(Math.max(y, 8), 92) };
    }

    // Default Regional Upper Midwest Canvas
    const minLat = 43.2;
    const maxLat = 47.6;
    const minLng = -101.2;
    const maxLng = -95.4;

    const x = ((lng - minLng) / (maxLng - minLng)) * 82 + 9;
    const y = (1 - (lat - minLat) / (maxLat - minLat)) * 82 + 9;
    return { x: Math.min(Math.max(x, 8), 92), y: Math.min(Math.max(y, 8), 92) };
  };

  return (
    <div className="relative w-full h-[600px] bg-[#0E1E38] rounded-2xl overflow-hidden border border-slate-700/80 shadow-2xl flex flex-col" id="interactive-property-map">
      {/* Top Map Toolbar */}
      <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        {/* Region Selector Pills */}
        <div className="flex items-center gap-1.5 bg-slate-900/90 backdrop-blur-md p-1.5 rounded-xl border border-slate-700 pointer-events-auto shadow-md">
          <button
            onClick={() => setMapRegion('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              mapRegion === 'all' ? 'bg-amber-500 text-slate-950 shadow-xs' : 'text-slate-300 hover:text-white'
            }`}
          >
            All Tri-State (ND/SD/MN)
          </button>
          <button
            onClick={() => setMapRegion('fargo')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              mapRegion === 'fargo' ? 'bg-amber-500 text-slate-950 shadow-xs' : 'text-slate-300 hover:text-white'
            }`}
          >
            Fargo-Moorhead Metro
          </button>
        </div>

        {/* Legend / Listings Count */}
        <div className="bg-slate-900/90 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-slate-700 text-xs font-semibold text-white pointer-events-auto flex items-center gap-2 shadow-md">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>{properties.length} Properties Located</span>
        </div>
      </div>

      {/* Styled Interactive Map Canvas */}
      <div className="relative flex-1 w-full h-full bg-[#112445] overflow-hidden select-none">
        {/* Stylized Geo Map Grids & Waterways Background */}
        <svg className="w-full h-full opacity-30 absolute inset-0" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#254373" strokeWidth="0.75" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          {/* Red River Valley stylization line */}
          <path d="M 55% 0% Q 58% 30% 56% 50% T 57% 100%" fill="none" stroke="#38BDF8" strokeWidth="4" strokeDasharray="8 4" opacity="0.6" />
          {/* Interstate 94 corridor */}
          <path d="M 0% 45% L 100% 45%" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 4" opacity="0.4" />
          {/* Interstate 29 corridor */}
          <path d="M 56% 0% L 56% 100%" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 4" opacity="0.4" />
        </svg>

        {/* Regional Territory Labels */}
        <div className="absolute top-1/4 left-1/5 text-slate-500/50 font-serif font-black text-2xl tracking-widest pointer-events-none uppercase">
          North Dakota
        </div>
        <div className="absolute top-1/3 right-1/6 text-slate-500/50 font-serif font-black text-2xl tracking-widest pointer-events-none uppercase">
          Minnesota Lakes
        </div>
        <div className="absolute bottom-1/6 left-1/4 text-slate-500/50 font-serif font-black text-2xl tracking-widest pointer-events-none uppercase">
          South Dakota
        </div>

        {/* Property Pins */}
        {properties.map((prop) => {
          const { x, y } = getMapPosition(prop.coordinates.lat, prop.coordinates.lng);
          const isSelected = activePin?.id === prop.id;

          return (
            <div
              key={prop.id}
              style={{ left: `${x}%`, top: `${y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-30 transition-all cursor-pointer"
              onClick={() => setActivePin(prop)}
            >
              {/* Pin Marker Pill */}
              <div 
                className={`relative flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold shadow-lg transition-transform ${
                  isSelected 
                    ? 'bg-amber-400 text-slate-950 scale-125 ring-4 ring-amber-400/40 z-40' 
                    : 'bg-[#0F2C59] hover:bg-amber-500 text-white hover:text-slate-950 hover:scale-110 border border-amber-400/50'
                }`}
              >
                {prop.status === 'auction' ? (
                  <Gavel className="w-3 h-3 text-amber-300 group-hover:text-slate-950" />
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                )}
                <span>{formatCurrency(prop.price)}</span>
              </div>
            </div>
          );
        })}

        {/* Selected Property Floating Preview Card */}
        {activePin && (
          <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-96 bg-white rounded-xl shadow-2xl p-4 border border-slate-200 z-40 animate-fade-in">
            <div className="flex gap-3">
              <img
                src={activePin.images[0]}
                alt={activePin.title}
                className="w-24 h-24 rounded-lg object-cover shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <span className="text-base font-extrabold text-[#0F2C59]">
                    {formatCurrency(activePin.price)}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActivePin(null);
                    }}
                    className="text-slate-400 hover:text-slate-700 text-xs font-bold p-1"
                  >
                    ✕
                  </button>
                </div>
                <h4 className="text-xs font-bold text-slate-800 truncate mt-0.5">
                  {activePin.title}
                </h4>
                <p className="text-[11px] text-slate-500 truncate mt-0.5">
                  {activePin.address}, {activePin.city}, {activePin.state}
                </p>

                <div className="flex items-center gap-2 mt-2 text-[11px] font-semibold text-slate-700">
                  {activePin.bedrooms > 0 ? (
                    <span>{activePin.bedrooms}b • {activePin.bathrooms}ba • {activePin.sqft.toLocaleString()} sqft</span>
                  ) : (
                    <span>{activePin.lotAcres} Acres • {activePin.propertyType.replace('_', ' ')}</span>
                  )}
                </div>

                <button
                  onClick={() => onSelectProperty(activePin)}
                  className="mt-3 w-full py-1.5 bg-[#0F2C59] hover:bg-[#163A6E] text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1"
                >
                  <span>View Full Listing</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Map Footer Helper */}
      <div className="bg-slate-900 px-4 py-2 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
        <span className="flex items-center gap-1.5">
          <Navigation className="w-3 h-3 text-amber-400" />
          Click any price pin to view property specifications and schedule a tour.
        </span>
        <span className="hidden sm:inline text-slate-500">
          Dakota Plains Realty Geographic Mapping Engine
        </span>
      </div>
    </div>
  );
};
