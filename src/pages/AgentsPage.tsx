import React, { useState, useMemo } from 'react';
import { 
  Search, 
  MapPin, 
  Phone, 
  Mail, 
  Award, 
  ShieldCheck, 
  Users, 
  Filter, 
  Sparkles,
  MessageSquare
} from 'lucide-react';
import { Agent } from '../types';
import { AgentCard } from '../components/AgentCard';
import { AGENTS_DATA } from '../data/agents';

interface AgentsPageProps {
  onContactAgent: (agent: Agent) => void;
  onViewAgentListings?: (agentId: string) => void;
}

export const AgentsPage: React.FC<AgentsPageProps> = ({
  onContactAgent,
  onViewAgentListings
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');

  const filteredAgents = useMemo(() => {
    return AGENTS_DATA.filter((agent) => {
      // Name or Bio Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = agent.name.toLowerCase().includes(q);
        const matchBio = agent.bio.toLowerCase().includes(q);
        const matchTitle = agent.title.toLowerCase().includes(q);
        if (!matchName && !matchBio && !matchTitle) return false;
      }

      // State License Filter
      if (selectedState && !agent.licenses.includes(selectedState as any)) {
        return false;
      }

      // Specialty Filter
      if (selectedSpecialty && !agent.specialties.some(s => s.toLowerCase().includes(selectedSpecialty.toLowerCase()))) {
        return false;
      }

      return true;
    });
  }, [searchQuery, selectedState, selectedSpecialty]);

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-12 px-4 sm:px-6 lg:px-8 space-y-10" id="agents-page-root">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            Professional Representation
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#0F2C59]">
            Our Team of Licensed Realtors®
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Meet the experienced, hyper-local real estate professionals of Dakota Plains Realty. Licensed in North Dakota, South Dakota, and Minnesota to serve all your buying, selling, and auction needs.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search agent by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* State License Filter */}
            <div>
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:border-amber-500"
              >
                <option value="">All State Licenses (ND, SD, MN)</option>
                <option value="ND">Licensed in North Dakota</option>
                <option value="MN">Licensed in Minnesota</option>
                <option value="SD">Licensed in South Dakota</option>
              </select>
            </div>

            {/* Specialty Filter */}
            <div>
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="w-full py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:border-amber-500"
              >
                <option value="">All Areas of Practice</option>
                <option value="Residential">Residential Homes & Estates</option>
                <option value="Farm">Farmland & Ag Properties</option>
                <option value="Lake">Lake & Waterfront Retreats</option>
                <option value="Commercial">Commercial Real Estate</option>
                <option value="Auction">Real Estate Auctions</option>
                <option value="First-Time">First-Time Homebuyers</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs text-slate-600">
            <span>Showing <strong>{filteredAgents.length}</strong> Realtors®</span>
            {(searchQuery || selectedState || selectedSpecialty) && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedState('');
                  setSelectedSpecialty('');
                }}
                className="text-amber-700 font-bold hover:underline"
              >
                Clear Agent Filters
              </button>
            )}
          </div>
        </div>

        {/* Agents Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredAgents.map((agent) => (
            <AgentCard
              key={agent.id}
              agent={agent}
              onContactAgent={onContactAgent}
              onViewAgentListings={onViewAgentListings}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
