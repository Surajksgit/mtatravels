import React, { useState } from 'react';
import { VAN_FEATURES } from '../data';
import { VanFeature } from '../types';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function VanTour() {
  const [selectedFeature, setSelectedFeature] = useState<VanFeature>(VAN_FEATURES[0]);

  // Helper to resolve Lucide Icon components dynamically
  const renderIcon = (iconName: string, className = "h-5 w-5") => {
    // Falls back to Sparkles if not found
    const IconComponent = (Icons as any)[iconName] || Icons.Sparkles;
    return <IconComponent className={className} />;
  };

  return (
    <section id="van" className="py-24 bg-white text-slate-900 relative border-b border-slate-100">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_right_bottom,#f8fafc_0%,transparent_50%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Titles */}
        <div className="text-left max-w-3xl mb-16 space-y-4">
          <span className="text-xs font-mono tracking-widest text-blue-600 uppercase font-semibold">Virtual Showroom</span>
          <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-slate-900">
            Our Premium Fleet: <br className="hidden sm:inline" />
            Mercedes-Benz Sprinter Executive
          </h2>
          <p className="text-base sm:text-lg text-slate-500 font-sans max-w-2xl">
            We operate a single, meticulously detailed, ultra-high-specification executive passenger van. Designed for discerning corporate executives, private family groups, and specialized airport transfers.
          </p>
        </div>

        {/* Showroom Interactive Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Interactive Image Hotspots Panel (7 columns) */}
          <div className="lg:col-span-7 relative">
            <div className="relative rounded-3xl overflow-hidden border border-slate-150 shadow-xl bg-slate-50 group">
              {/* Luxury Van Interior Image */}
              <img
                src="https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&q=80&w=1200"
                alt="Luxury Sprinter Passenger Interior Cabin"
                className="w-full aspect-[16/10] object-cover opacity-90 group-hover:scale-[1.01] transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />

              {/* Live Interactive Pulse Hotspots */}
              {VAN_FEATURES.map((feat: VanFeature) => {
                const isSelected = selectedFeature.id === feat.id;
                
                return (
                  <button
                    key={feat.id}
                    onClick={() => setSelectedFeature(feat)}
                    style={{ left: `${feat.xPercent}%`, top: `${feat.yPercent}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group/btn focus:outline-none z-20 cursor-pointer"
                  >
                    {/* Ring Pulse */}
                    <span className={`absolute inline-flex rounded-full opacity-75 animate-ping ${
                      isSelected ? 'h-10 w-10 bg-blue-500' : 'h-8 w-8 bg-slate-300 group-hover/btn:bg-blue-400'
                    }`} />
                    
                    {/* Inner core */}
                    <span className={`relative flex items-center justify-center rounded-full border transition-all duration-300 shadow-lg ${
                      isSelected 
                        ? 'h-8 w-8 bg-blue-600 border-blue-600 text-white scale-110' 
                        : 'h-6 w-6 bg-white/95 border-slate-200 text-slate-700 hover:bg-blue-600 hover:text-white hover:border-blue-600'
                    }`}>
                      {renderIcon(feat.icon, isSelected ? 'h-4 w-4' : 'h-3 w-3')}
                    </span>
                  </button>
                );
              })}

              <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-lg border border-slate-200 text-[10px] font-sans text-slate-600 shadow-sm">
                👆 Click the pulsing icons on the van interior to inspect features
              </div>
            </div>
          </div>

          {/* Right Column: Spec Detail Explainer Card (5 columns) */}
          <div className="lg:col-span-5 text-left space-y-6">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedFeature.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="bg-slate-50 border border-slate-100 rounded-3xl p-8 shadow-sm space-y-6 relative overflow-hidden"
              >
                {/* Decorative Blue Corner Splash */}
                <div className="absolute -top-12 -right-12 w-24 h-24 bg-blue-500/5 rounded-full blur-xl" />

                <div className="flex items-center space-x-4">
                  <div className="p-3.5 bg-blue-50 border border-blue-100 text-blue-600 rounded-2xl">
                    {renderIcon(selectedFeature.icon, "h-6 w-6")}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-blue-600 tracking-wider font-semibold uppercase">CABIN SPECIALTY</span>
                    <h3 className="text-2xl font-bold font-sans text-slate-900">{selectedFeature.name}</h3>
                  </div>
                </div>

                <p className="text-base text-slate-600 font-sans leading-relaxed">
                  {selectedFeature.description}
                </p>

                {/* Technical highlights bullet grid */}
                <div className="border-t border-slate-200 pt-6 space-y-3">
                  <span className="text-[10px] font-mono text-slate-400 tracking-widest block uppercase">STANDARD AMENITIES INCLUDED</span>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center space-x-2 text-xs text-slate-600 font-sans">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                      <span>Complimentary Wi-Fi</span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-slate-600 font-sans">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                      <span>Cold Bottled Water</span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-slate-600 font-sans">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                      <span>Sanitized Interior</span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-slate-600 font-sans">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                      <span>Reading Lights</span>
                    </div>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

            {/* Features Navigation List */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-slate-400 tracking-widest block uppercase">SELECT FEATURE DIRECTLY</span>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2">
                {VAN_FEATURES.map((feat) => {
                  const isSelected = selectedFeature.id === feat.id;
                  return (
                    <button
                      key={feat.id}
                      onClick={() => setSelectedFeature(feat)}
                      className={`flex items-center space-x-2.5 px-4 py-2.5 rounded-xl border text-xs font-medium text-left transition-all cursor-pointer ${
                        isSelected 
                          ? 'bg-slate-900 border-slate-950 text-white' 
                          : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'
                      }`}
                    >
                      {renderIcon(feat.icon, `h-4 w-4 ${isSelected ? 'text-white' : 'text-slate-400'}`)}
                      <span className="truncate">{feat.name.split(' ').slice(0, 2).join(' ')}</span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
