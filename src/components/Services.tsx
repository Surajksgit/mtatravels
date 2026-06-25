import React, { useState } from 'react';
import { SERVICES } from '../data';
import { ServiceDetail } from '../types';
import { ShieldCheck, ChevronRight, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ServicesProps {
  onSelectService: (serviceType: 'airport' | 'local' | 'distance') => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  const handleBookNow = (serviceId: string) => {
    // Scroll to booking and pre-select service
    const serviceType = serviceId as 'airport' | 'local' | 'distance';
    onSelectService(serviceType);
    
    const bookingSection = document.getElementById('quote');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="services" className="py-24 bg-slate-50/50 border-t border-b border-slate-100 text-slate-900 relative">
      {/* Background styling elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_30%,#f1f5f9,transparent_40%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 bg-blue-50 rounded-full text-xs font-mono text-blue-600 border border-blue-100">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>FAA, USDOT, & Local Licensed Services</span>
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-slate-900">
            Premium Transport Services <br className="hidden sm:inline" />
            Tailored For Any Agenda
          </h2>
          
          <p className="text-base sm:text-lg text-slate-500 font-sans leading-relaxed">
            Whether arriving at an international terminal, organizing an elite wedding shuttle, or planning an inter-state business road trip, our luxury van and certified driver ensure a five-star journey.
          </p>
        </div>

        {/* Dynamic Bento Grid of Services */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service: ServiceDetail, index: number) => {
            const isExpanded = expandedId === service.id;
            
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`flex flex-col bg-white border rounded-2xl overflow-hidden transition-all duration-300 ${
                  isExpanded ? 'border-blue-500/40 shadow-xl shadow-blue-500/5' : 'border-slate-100 hover:border-slate-200 hover:shadow-md hover:shadow-slate-100'
                }`}
              >
                
                {/* Service Image Section */}
                <div className="relative h-48 sm:h-56 overflow-hidden bg-slate-100">
                  <img
                    src={service.imageUrl}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  
                  {/* Service pricing indicator overlay */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <div>
                      <p className="text-[10px] text-slate-300 font-mono uppercase tracking-wider">Estimated Rates From</p>
                      <p className="text-xl font-bold font-sans text-white">
                        ${service.basePrice} 
                        <span className="text-xs text-slate-300 font-normal font-mono"> / {service.pricePerUnit}</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Service Text Content */}
                <div className="p-6 flex-1 flex flex-col justify-between text-left">
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold font-sans text-slate-900 group-hover:text-blue-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs text-blue-600 font-semibold font-sans tracking-wide">
                      {service.tagline}
                    </p>
                    <p className="text-sm text-slate-500 leading-relaxed font-sans">
                      {service.description}
                    </p>
                  </div>

                  {/* Expandable Core Features Detail */}
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <button
                      onClick={() => toggleExpand(service.id)}
                      className="flex items-center justify-between w-full py-1 text-xs font-mono font-bold text-slate-400 hover:text-slate-900 transition-colors cursor-pointer"
                    >
                      <span>{isExpanded ? 'HIDE AMENITIES' : 'VIEW PREMIUM AMENITIES'}</span>
                      {isExpanded ? <ChevronUp className="h-4 w-4 text-slate-600" /> : <ChevronDown className="h-4 w-4 text-slate-400" />}
                    </button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.ul
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-3 space-y-2 text-sm text-slate-600"
                        >
                          {service.features.map((feat, fIdx) => (
                            <li key={fIdx} className="flex items-start space-x-2.5">
                              <CheckCircle2 className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
                              <span className="font-sans text-xs text-slate-600 leading-tight">{feat}</span>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Primary CTA button */}
                  <div className="mt-6 pt-2">
                    <button
                      onClick={() => handleBookNow(service.id)}
                      className="w-full flex items-center justify-center py-3 px-4 bg-slate-900 hover:bg-slate-800 text-sm font-semibold rounded-full text-white transition-all group cursor-pointer"
                    >
                      <span>Book {service.title.split(' ')[0]}</span>
                      <ChevronRight className="ml-1.5 h-4 w-4 group-hover:translate-x-1 transition-transform text-white/80" />
                    </button>
                  </div>

                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Micro Guarantee Label */}
        <div className="mt-12 p-4 bg-white border border-slate-100 rounded-2xl flex flex-col sm:flex-row items-center justify-between max-w-4xl mx-auto space-y-3 sm:space-y-0 text-left shadow-sm">
          <div className="flex items-center space-x-3">
            <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse shrink-0" />
            <p className="text-xs sm:text-sm text-slate-600 font-sans">
              <strong>Need a bespoke itinerary?</strong> We accommodate multi-city corporate events, VIP convoys, and long-term production shuttle contracts.
            </p>
          </div>
          <button 
            onClick={() => handleBookNow('local')}
            className="text-xs font-mono font-bold text-blue-600 hover:text-blue-700 shrink-0 border-b border-blue-600/30 pb-0.5 cursor-pointer"
          >
            CUSTOM REQUEST →
          </button>
        </div>

      </div>
    </section>
  );
}
