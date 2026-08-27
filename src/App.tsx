import React, { useState, useEffect } from 'react';
import { PageView, PropertyListing, Agent, SearchFilters } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ListingsPage } from './pages/ListingsPage';
import { BuyPage } from './pages/BuyPage';
import { SellPage } from './pages/SellPage';
import { AboutPage } from './pages/AboutPage';
import { AgentsPage } from './pages/AgentsPage';
import { AuctionsPage } from './pages/AuctionsPage';
import { CommunitiesPage } from './pages/CommunitiesPage';
import { ContactPage } from './pages/ContactPage';
import { PropertyModal } from './components/PropertyModal';
import { MortgageCalculator } from './components/MortgageCalculator';
import { ValuationModal } from './components/ValuationModal';
import { SavedPropertiesDrawer } from './components/SavedPropertiesDrawer';
import { PROPERTY_LISTINGS } from './data/listings';

export function App() {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [selectedProperty, setSelectedProperty] = useState<PropertyListing | null>(null);
  
  // Saved properties state with local storage fallback
  const [savedPropertyIds, setSavedPropertyIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('dpr_saved_properties');
      return stored ? JSON.parse(stored) : ['prop-1', 'prop-3'];
    } catch {
      return ['prop-1', 'prop-3'];
    }
  });

  // Modal controls
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);
  const [isValuationModalOpen, setIsValuationModalOpen] = useState(false);
  const [isMortgageCalcOpen, setIsMortgageCalcOpen] = useState(false);
  const [selectedContactAgent, setSelectedContactAgent] = useState<Agent | null>(null);
  const [searchFilters, setSearchFilters] = useState<Partial<SearchFilters>>({});

  useEffect(() => {
    try {
      localStorage.setItem('dpr_saved_properties', JSON.stringify(savedPropertyIds));
    } catch (e) {
      console.warn('LocalStorage not available');
    }
  }, [savedPropertyIds]);

  const handleToggleSave = (propertyId: string) => {
    setSavedPropertyIds(prev => 
      prev.includes(propertyId) 
        ? prev.filter(id => id !== propertyId) 
        : [...prev, propertyId]
    );
  };

  const handleClearAllSaved = () => {
    setSavedPropertyIds([]);
  };

  const handleHeroSearchSubmit = (params: { city?: string; propertyType?: string; maxPrice?: number }) => {
    setSearchFilters(params);
    setCurrentPage('listings');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCommunity = (cityName: string) => {
    setSearchFilters({ city: cityName });
    setCurrentPage('listings');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContactAgent = (agent: Agent) => {
    setSelectedContactAgent(agent);
    setCurrentPage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePageChange = (page: PageView) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const savedPropertyListings = PROPERTY_LISTINGS.filter(p => savedPropertyIds.includes(p.id));

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-slate-900 font-sans antialiased selection:bg-amber-400 selection:text-slate-950">
      {/* Primary Sticky Header */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={handlePageChange}
        savedCount={savedPropertyIds.length}
        onOpenSavedDrawer={() => setIsSavedDrawerOpen(true)}
        onOpenValuation={() => setIsValuationModalOpen(true)}
      />

      {/* Main Routed Page Content */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onSelectProperty={setSelectedProperty}
            savedPropertyIds={savedPropertyIds}
            onToggleSave={handleToggleSave}
            setCurrentPage={handlePageChange}
            onOpenValuation={() => setIsValuationModalOpen(true)}
            onOpenMortgageCalc={() => setIsMortgageCalcOpen(true)}
            onSearchSubmit={handleHeroSearchSubmit}
            onContactAgent={handleContactAgent}
          />
        )}

        {currentPage === 'listings' && (
          <ListingsPage
            onSelectProperty={setSelectedProperty}
            savedPropertyIds={savedPropertyIds}
            onToggleSave={handleToggleSave}
            initialFilters={searchFilters}
          />
        )}

        {currentPage === 'buy' && (
          <BuyPage
            setCurrentPage={handlePageChange}
            onOpenMortgageCalc={() => setIsMortgageCalcOpen(true)}
          />
        )}

        {currentPage === 'sell' && (
          <SellPage
            onOpenValuation={() => setIsValuationModalOpen(true)}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage setCurrentPage={handlePageChange} />
        )}

        {currentPage === 'agents' && (
          <AgentsPage
            onContactAgent={handleContactAgent}
            onViewAgentListings={(agentId) => {
              // Could filter listings by agent
              setCurrentPage('listings');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentPage === 'auctions' && (
          <AuctionsPage onSelectProperty={setSelectedProperty} />
        )}

        {currentPage === 'communities' && (
          <CommunitiesPage onSelectCommunity={handleSelectCommunity} />
        )}

        {currentPage === 'contact' && (
          <ContactPage initialAgent={selectedContactAgent} />
        )}
      </main>

      {/* Primary Footer */}
      <Footer
        setCurrentPage={handlePageChange}
        onOpenValuation={() => setIsValuationModalOpen(true)}
      />

      {/* Global Interactive Modals & Drawers */}
      <PropertyModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
        isSaved={selectedProperty ? savedPropertyIds.includes(selectedProperty.id) : false}
        onToggleSave={handleToggleSave}
        onOpenMortgageCalc={() => {
          setSelectedProperty(null);
          setIsMortgageCalcOpen(true);
        }}
      />

      <MortgageCalculator
        isOpen={isMortgageCalcOpen}
        onClose={() => setIsMortgageCalcOpen(false)}
        defaultPrice={selectedProperty ? selectedProperty.price : 450000}
      />

      <ValuationModal
        isOpen={isValuationModalOpen}
        onClose={() => setIsValuationModalOpen(false)}
      />

      <SavedPropertiesDrawer
        isOpen={isSavedDrawerOpen}
        onClose={() => setIsSavedDrawerOpen(false)}
        savedProperties={savedPropertyListings}
        onRemoveSaved={handleToggleSave}
        onSelectProperty={(prop) => {
          setIsSavedDrawerOpen(false);
          setSelectedProperty(prop);
        }}
        onClearAll={handleClearAllSaved}
      />
    </div>
  );
}

export default App;
