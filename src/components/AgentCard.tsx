import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Award, 
  Briefcase, 
  MessageSquare, 
  CheckCircle2, 
  ExternalLink,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { Agent, PropertyListing } from '../types';

interface AgentCardProps {
  agent: Agent;
  onContactAgent: (agent: Agent) => void;
  onViewAgentListings?: (agentId: string) => void;
}

export const AgentCard: React.FC<AgentCardProps> = ({
  agent,
  onContactAgent,
  onViewAgentListings
}) => {
  const [showBioModal, setShowBioModal] = useState(false);

  return (
    <>
      <div 
        className="bg-white rounded-xl border border-slate-200/90 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group transform hover:-translate-y-1"
        id={`agent-card-${agent.id}`}
      >
        {/* Agent Headshot Container */}
        <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
          <img
            src={agent.image}
            alt={agent.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />

          {/* Licenses Badges */}
          <div className="absolute top-3 left-3 flex gap-1.5 z-10">
            {agent.licenses.map(lic => (
              <span key={lic} className="bg-amber-500 text-slate-950 text-[10px] font-black uppercase px-2 py-0.5 rounded shadow-xs">
                {lic} Licensed
              </span>
            ))}
          </div>

          {/* Experience pill */}
          <div className="absolute bottom-3 left-3 z-10 text-white">
            <span className="text-xs font-semibold text-amber-300 block">{agent.experienceYears}+ Years Local Experience</span>
            <h3 className="font-serif font-bold text-lg leading-tight text-white">{agent.name}</h3>
          </div>
        </div>

        {/* Card Content */}
        <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-[#0F2C59]">{agent.title}</span>
              {agent.activeListingsCount && (
                <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                  {agent.activeListingsCount} Active Listings
                </span>
              )}
            </div>

            <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
              {agent.bio}
            </p>

            {/* Specialties Tags */}
            <div className="mt-3 flex flex-wrap gap-1">
              {agent.specialties.slice(0, 3).map((spec, i) => (
                <span key={i} className="text-[10px] font-medium text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                  {spec}
                </span>
              ))}
            </div>
          </div>

          {/* Card Footer Actions */}
          <div className="pt-3 border-t border-slate-100 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <a 
                href={`tel:${agent.phone.replace(/[^0-9]/g, '')}`}
                className="flex items-center gap-1.5 text-slate-700 hover:text-amber-700 font-semibold transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-amber-600" />
                <span>{agent.phone}</span>
              </a>

              <button
                onClick={() => setShowBioModal(true)}
                className="text-[11px] text-amber-700 font-bold hover:underline"
              >
                Full Bio →
              </button>
            </div>

            <button
              onClick={() => onContactAgent(agent)}
              className="w-full py-2 bg-[#0F2C59] hover:bg-[#163A6E] text-white font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-xs"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              Contact {agent.name.split(' ')[0]}
            </button>
          </div>
        </div>
      </div>

      {/* Full Bio Modal */}
      {showBioModal && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowBioModal(false)}
        >
          <div 
            className="bg-white max-w-lg w-full rounded-2xl p-6 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-4">
              <img
                src={agent.image}
                alt={agent.name}
                className="w-20 h-20 rounded-xl object-cover border-2 border-amber-500"
              />
              <div>
                <h3 className="text-xl font-bold text-[#0F2C59] font-serif">{agent.name}</h3>
                <p className="text-xs font-semibold text-amber-700">{agent.title}</p>
                <p className="text-xs text-slate-500 mt-0.5">{agent.office}</p>
                <div className="flex gap-1.5 mt-2">
                  {agent.licenses.map(lic => (
                    <span key={lic} className="text-[10px] font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded">
                      Licensed: {lic}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">About & Experience</h4>
              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                {agent.bio}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Practice Specialties</h4>
              <div className="flex flex-wrap gap-1.5">
                {agent.specialties.map((spec, idx) => (
                  <span key={idx} className="text-xs bg-slate-100 text-slate-800 px-2.5 py-1 rounded-md font-medium">
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex gap-2">
              <a
                href={`tel:${agent.phone.replace(/[^0-9]/g, '')}`}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-600" />
                Call Agent
              </a>
              <button
                onClick={() => {
                  setShowBioModal(false);
                  onContactAgent(agent);
                }}
                className="flex-1 py-2.5 bg-[#0F2C59] hover:bg-[#163A6E] text-white font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 transition-colors"
              >
                <Mail className="w-4 h-4" />
                Send Message
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
