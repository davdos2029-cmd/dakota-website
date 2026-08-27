import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Heart, 
  Menu, 
  X, 
  Search, 
  Home, 
  Building2, 
  Gavel, 
  Users, 
  Info, 
  Mail, 
  MapPin, 
  ChevronDown,
  Sparkles,
  Calculator
} from 'lucide-react';
import { Logo } from './Logo';
import { PageView } from '../types';

interface NavbarProps {
  currentPage: PageView;
  setCurrentPage: (page: PageView) => void;
  savedCount: number;
  onOpenSaved: () => void;
  onOpenValuation: () => void;
  onOpenMortgageCalc: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  setCurrentPage,
  savedCount,
  onOpenSaved,
  onOpenValuation,
  onOpenMortgageCalc
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string; page: PageView; icon?: React.ReactNode }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Listings', page: 'listings' },
    { label: 'Buy', page: 'buy' },
    { label: 'Sell', page: 'sell' },
    { label: 'Auctions & Land', page: 'auctions' },
    { label: 'Communities', page: 'communities' },
    { label: 'About Us', page: 'about' },
    { label: 'Our Agents', page: 'agents' },
    { label: 'Contact', page: 'contact' },
  ];

  const handleNavClick = (page: PageView) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-[#0A1D38] text-slate-300 text-xs py-1.5 px-4 sm:px-8 border-b border-slate-800 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              5302 51st Ave S, Suite B, Fargo, ND 58104
            </span>
            <span className="text-slate-500">•</span>
            <span className="text-amber-300 font-medium">
              Licensed in North Dakota, South Dakota & Minnesota
            </span>
          </div>

          <div className="flex items-center gap-5">
            <button 
              onClick={onOpenMortgageCalc}
              className="flex items-center gap-1 text-slate-300 hover:text-amber-400 transition-colors"
            >
              <Calculator className="w-3.5 h-3.5 text-amber-400" />
              Mortgage Calculator
            </button>
            <span className="text-slate-500">•</span>
            <a 
              href="tel:7015667080" 
              className="flex items-center gap-1.5 font-semibold text-white hover:text-amber-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              (701) 566-7080
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header 
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3.5 border-b border-slate-200/80' 
            : 'bg-white py-4 border-b border-slate-100'
        }`}
        id="main-navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <button 
            onClick={() => handleNavClick('home')}
            className="flex items-center text-left focus:outline-none group"
            id="nav-logo-btn"
          >
            <Logo variant="dark" size="md" />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1 lg:gap-2" aria-label="Main Navigation">
            {navItems.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <button
                  key={item.page}
                  onClick={() => handleNavClick(item.page)}
                  id={`nav-link-${item.page}`}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all relative ${
                    isActive
                      ? 'text-[#0F2C59] bg-amber-500/10 font-bold'
                      : 'text-slate-700 hover:text-[#0F2C59] hover:bg-slate-100/70'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-amber-600 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Saved Properties Pill */}
            <button
              onClick={onOpenSaved}
              id="nav-saved-btn"
              className="relative p-2 sm:px-3 sm:py-2 rounded-lg text-slate-700 hover:text-[#0F2C59] hover:bg-slate-100 border border-slate-200 flex items-center gap-1.5 transition-all text-sm font-medium"
              title="Saved Properties"
              aria-label="View Saved Properties"
            >
              <Heart className={`w-4 h-4 ${savedCount > 0 ? 'text-rose-500 fill-rose-500' : 'text-slate-600'}`} />
              <span className="hidden sm:inline">Saved</span>
              {savedCount > 0 && (
                <span className="bg-rose-500 text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center -ml-0.5 shadow-sm">
                  {savedCount}
                </span>
              )}
            </button>

            {/* Quick Valuation CTA */}
            <button
              onClick={onOpenValuation}
              id="nav-valuation-cta"
              className="hidden lg:flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-amber-950 bg-amber-100/90 hover:bg-amber-200/90 border border-amber-300/80 rounded-lg transition-colors shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-700" />
              Home Valuation
            </button>

            {/* Get Started / Contact Us Button */}
            <button
              onClick={() => handleNavClick('contact')}
              id="nav-contact-cta"
              className="px-4 py-2 text-sm font-bold text-white bg-[#0F2C59] hover:bg-[#163A6E] active:bg-[#0A1D38] rounded-lg shadow-sm hover:shadow transition-all"
            >
              Contact Us
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="nav-mobile-toggle"
              className="xl:hidden p-2 text-slate-700 hover:text-slate-900 rounded-lg border border-slate-200 hover:bg-slate-100"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs xl:hidden animate-fade-in"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div 
            className="fixed top-0 right-0 bottom-0 w-5/6 max-w-sm bg-white shadow-2xl z-50 flex flex-col p-6 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-5 border-b border-slate-100">
              <Logo variant="dark" size="sm" />
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-slate-500 hover:text-slate-800 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Direct Phone banner */}
            <div className="my-4 p-3 bg-amber-50 border border-amber-200/70 rounded-xl flex items-center justify-between">
              <div>
                <p className="text-xs text-amber-900 font-semibold">Speak with an Agent</p>
                <a href="tel:7015667080" className="text-sm font-bold text-[#0F2C59]">
                  (701) 566-7080
                </a>
              </div>
              <a 
                href="tel:7015667080" 
                className="p-2 bg-amber-500 text-white rounded-lg shadow-sm"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>

            {/* Nav Links */}
            <div className="flex flex-col gap-1 py-2 flex-1">
              {navItems.map((item) => {
                const isActive = currentPage === item.page;
                return (
                  <button
                    key={item.page}
                    onClick={() => handleNavClick(item.page)}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors text-left ${
                      isActive 
                        ? 'bg-[#0F2C59] text-white font-bold' 
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />}
                  </button>
                );
              })}
            </div>

            {/* Drawer Footer Actions */}
            <div className="pt-4 border-t border-slate-100 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenValuation();
                }}
                className="w-full py-2.5 px-4 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-lg text-sm flex items-center justify-center gap-2 shadow-sm"
              >
                <Sparkles className="w-4 h-4" />
                Free Home Valuation
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenMortgageCalc();
                }}
                className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-lg text-sm flex items-center justify-center gap-2"
              >
                <Calculator className="w-4 h-4" />
                Mortgage Calculator
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
