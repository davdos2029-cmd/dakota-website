import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageSquare, 
  CheckCircle2, 
  Send, 
  Building2, 
  ShieldCheck, 
  ExternalLink,
  Calendar
} from 'lucide-react';
import { COMPANY_INFO } from '../data/content';
import { Agent } from '../types';

interface ContactPageProps {
  initialAgent?: Agent | null;
}

export const ContactPage: React.FC<ContactPageProps> = ({ initialAgent }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState(initialAgent ? `Inquiry for ${initialAgent.name}` : 'Buying a Home in ND/MN');
  const [message, setMessage] = useState('');
  const [preferredContact, setPreferredContact] = useState('phone');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const fullAddress = `${COMPANY_INFO.address}, ${COMPANY_INFO.city}, ${COMPANY_INFO.state} ${COMPANY_INFO.zip}`;

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-12 px-4 sm:px-6 lg:px-8 space-y-12" id="contact-page-root">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            Fargo Headquarters & Regional Support
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#0F2C59]">
            Connect with Dakota Plains Realty
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Have questions about buying, selling, farmland leasing, or an upcoming auction? Our team is available 7 days a week to provide straightforward, expert guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Office Information & Details */}
          <div className="lg:col-span-5 space-y-6">
            {/* Headquarters Card */}
            <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-[#0F2C59] text-amber-400">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl text-[#0F2C59]">Fargo Corporate Office</h3>
                  <p className="text-xs text-slate-500">Main Regional Headquarters</p>
                </div>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-900">{COMPANY_INFO.address}</p>
                    <p className="text-slate-600">{COMPANY_INFO.city}, {COMPANY_INFO.state} {COMPANY_INFO.zip}</p>
                    <p className="text-slate-500 text-xs mt-0.5">(Conveniently located off 52nd Ave S near I-29)</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <a 
                      href={`tel:${COMPANY_INFO.phone.replace(/[^0-9]/g, '')}`} 
                      className="font-bold text-[#0F2C59] hover:text-amber-700 text-base"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                    <p className="text-slate-500 text-xs mt-0.5">Toll-Free & Direct Line</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <a 
                      href={`mailto:${COMPANY_INFO.email}`} 
                      className="font-bold text-[#0F2C59] hover:text-amber-700"
                    >
                      {COMPANY_INFO.email}
                    </a>
                    <p className="text-slate-500 text-xs mt-0.5">Direct Client Services Team</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-900">{COMPANY_INFO.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* If contact was opened for a specific agent */}
            {initialAgent && (
              <div className="bg-amber-50/80 border border-amber-200 p-5 rounded-2xl flex items-center gap-4">
                <img
                  src={initialAgent.image}
                  alt={initialAgent.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-amber-500"
                />
                <div>
                  <span className="text-[10px] uppercase font-bold text-amber-800 tracking-wider">Direct Message To</span>
                  <h4 className="font-serif font-bold text-base text-[#0F2C59]">{initialAgent.name}</h4>
                  <p className="text-xs text-slate-600">{initialAgent.title}</p>
                  <p className="text-xs font-semibold text-amber-700 mt-1">{initialAgent.phone}</p>
                </div>
              </div>
            )}

            {/* Stylized Google Map Preview Widget */}
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-900 relative aspect-16/9">
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80"
                alt="Map Pin"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-[#0F2C59]/40 flex flex-col items-center justify-center p-4 text-center text-white">
                <div className="p-2.5 bg-amber-500 text-slate-950 rounded-full shadow-lg mb-2">
                  <MapPin className="w-6 h-6" />
                </div>
                <p className="font-bold text-sm">{COMPANY_INFO.address}</p>
                <p className="text-xs text-slate-200">{COMPANY_INFO.city}, {COMPANY_INFO.state} {COMPANY_INFO.zip}</p>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(fullAddress)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 px-3 py-1.5 bg-white text-[#0F2C59] font-bold text-xs rounded-lg shadow-sm hover:bg-slate-100 transition-colors inline-flex items-center gap-1"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact & Message Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 sm:p-10 rounded-2xl border border-slate-200 shadow-sm space-y-6">
              <div>
                <h3 className="text-2xl font-serif font-bold text-[#0F2C59]">
                  Send a Message to Our Broker Team
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Fill out the form below and a licensed specialist will respond promptly.
                </p>
              </div>

              {submitted ? (
                <div className="py-12 px-6 text-center bg-emerald-50 border border-emerald-200 rounded-2xl space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="text-xl font-serif font-bold text-emerald-950">Thank You, {name}!</h4>
                  <p className="text-xs sm:text-sm text-emerald-800 max-w-md mx-auto leading-relaxed">
                    Your inquiry has been routed to our licensed broker team. We will review your message and reach out via your preferred method ({preferredContact}) within 2-4 business hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-5 py-2 bg-[#0F2C59] text-white font-bold text-xs rounded-lg shadow-sm"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Sarah Jenkins"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full p-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="sarah@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full p-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="(701) 555-0199"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full p-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Topic / Area of Interest</label>
                      <select
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full p-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 bg-white"
                      >
                        <option>Buying a Home in ND/MN/SD</option>
                        <option>Selling a Residential Property</option>
                        <option>Farmland, Ranches & Agricultural Land</option>
                        <option>DPR Live / Online Real Estate Auction</option>
                        <option>Comparative Market Valuation (CMA)</option>
                        <option>Lakefront / Recreational Property</option>
                        <option>Commercial Real Estate</option>
                        <option>Agent Career Inquiry</option>
                        <option>General Question</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Contact Method</label>
                    <div className="flex gap-4 text-xs font-semibold text-slate-700">
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="radio"
                          name="preferred"
                          value="phone"
                          checked={preferredContact === 'phone'}
                          onChange={() => setPreferredContact('phone')}
                          className="accent-[#0F2C59]"
                        />
                        <span>Phone Call</span>
                      </label>
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="radio"
                          name="preferred"
                          value="email"
                          checked={preferredContact === 'email'}
                          onChange={() => setPreferredContact('email')}
                          className="accent-[#0F2C59]"
                        />
                        <span>Email</span>
                      </label>
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="radio"
                          name="preferred"
                          value="text"
                          checked={preferredContact === 'text'}
                          onChange={() => setPreferredContact('text')}
                          className="accent-[#0F2C59]"
                        />
                        <span>Text Message</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Your Message or Property Address *</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Tell us what you're looking for, specific property questions, or preferred showing times..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full p-3 text-xs sm:text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#0F2C59] hover:bg-[#163A6E] text-white font-bold text-sm rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4 text-amber-400" />
                    <span>Send Message to Dakota Plains Realty</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
