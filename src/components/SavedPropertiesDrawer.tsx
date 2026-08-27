import React from 'react';
import { 
  X, 
  Trash2, 
  ExternalLink, 
  Heart, 
  MapPin, 
  Bed, 
  Bath, 
  Square,
  ArrowRight,
  Phone
} from 'lucide-react';
import { PropertyListing } from '../types';

interface SavedPropertiesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedProperties: PropertyListing[];
  onRemoveSaved: (id: string) => void;
  onSelectProperty: (property: PropertyListing) => void;
  onClearAll: () => void;
}

export const SavedPropertiesDrawer: React.FC<SavedPropertiesDrawerProps> = ({
  isOpen,
  onClose,
  savedProperties,
  onRemoveSaved,
  onSelectProperty,
  onClearAll
}) => {
  if (!isOpen) return null;

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex justify-end"
      onClick={onClose}
      id="saved-properties-drawer"
    >
      <div 
        className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col z-50 animate-slide-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
            <h3 className="font-serif font-bold text-lg text-[#0F2C59]">
              Saved Properties ({savedProperties.length})
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {savedProperties.length === 0 ? (
            <div className="text-center py-16 px-4">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3 text-slate-400">
                <Heart className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-slate-800 text-base mb-1">No Saved Properties Yet</h4>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Click the heart icon on any listing to bookmark your favorite homes, acreages, and ranches for fast access.
              </p>
            </div>
          ) : (
            savedProperties.map((prop) => (
              <div 
                key={prop.id}
                className="p-3 bg-white rounded-xl border border-slate-200 hover:border-amber-400 shadow-xs flex gap-3 group transition-all"
              >
                <img
                  src={prop.images[0]}
                  alt={prop.title}
                  className="w-24 h-24 rounded-lg object-cover shrink-0 cursor-pointer"
                  onClick={() => {
                    onClose();
                    onSelectProperty(prop);
                  }}
                />
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-start justify-between gap-1">
                      <span className="font-extrabold text-[#0F2C59] text-base">
                        {formatCurrency(prop.price)}
                      </span>
                      <button
                        onClick={() => onRemoveSaved(prop.id)}
                        className="text-slate-400 hover:text-rose-500 p-1 transition-colors"
                        title="Remove from saved"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <h4 
                      onClick={() => {
                        onClose();
                        onSelectProperty(prop);
                      }}
                      className="text-xs font-semibold text-slate-800 truncate cursor-pointer hover:text-amber-700 mt-0.5"
                    >
                      {prop.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5 truncate">
                      <MapPin className="w-3 h-3 text-amber-600 shrink-0" />
                      {prop.city}, {prop.state}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px] text-slate-600">
                    <span>
                      {prop.bedrooms > 0 ? `${prop.bedrooms}b • ${prop.bathrooms}ba` : `${prop.lotAcres} Acres`}
                    </span>
                    <button
                      onClick={() => {
                        onClose();
                        onSelectProperty(prop);
                      }}
                      className="text-amber-700 font-bold hover:underline flex items-center gap-0.5"
                    >
                      <span>View</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        {savedProperties.length > 0 && (
          <div className="p-4 border-t border-slate-200 bg-slate-50 space-y-2">
            <button
              onClick={onClearAll}
              className="w-full py-2 text-xs font-semibold text-slate-600 hover:text-rose-600 transition-colors"
            >
              Clear All Saved Properties
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
