import React from 'react';
import { Shield, Sparkles, MapPin, ArrowRight, Star, Clock } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onNavigate: (section: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const currentLocalDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  const scrollSection = (id: string) => {
    onNavigate(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div id="home" className="relative bg-white text-slate-900 overflow-hidden min-h-[90vh] flex items-center">
      {/* Background Graphic Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50/50 to-white z-0" />
      
      {/* Decorative Light Glows */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-blue-50/40 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-slate-100/40 rounded-full blur-[100px] pointer-events-none" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Brand Value Proposition */}
        <div className="lg:col-span-7 space-y-8 text-left">
          
          {/* Live Status Badge */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-full text-xs font-mono text-slate-700"
          >
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
            </span>
            <span>Premium Van Active • Available Today, {currentLocalDate}</span>
          </motion.div>
 
          {/* Hero Headline */}
          <div className="space-y-4">
            <motion.h1 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-6xl font-sans font-bold tracking-tight leading-[1.1] text-slate-900"
            >
              Elite Passenger Travel <br className="hidden sm:inline" />
              <span className="text-blue-600">
                With Ultimate Comfort
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 max-w-2xl font-sans leading-relaxed"
            >
              Experience premium private transit across the USA. MTA Travels operates a state-of-the-art, high-capacity executive passenger van. Specializing in comfortable airport pickups, long-distance road trips, and custom local hourly charters with elite service.
            </motion.p>
          </div>
 
          {/* Core Trust Badges */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2"
          >
            <div className="flex items-center space-x-2 text-slate-600 text-sm">
              <div className="p-1 bg-blue-50 rounded-lg text-blue-600 border border-blue-100">
                <Shield className="h-4 w-4" />
              </div>
              <span className="font-medium">USDOT & MC Certified</span>
            </div>
            
            <div className="flex items-center space-x-2 text-slate-600 text-sm">
              <div className="p-1 bg-blue-50 rounded-lg text-blue-600 border border-blue-100">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="font-medium">14-Seat Executive Trim</span>
            </div>
 
            <div className="flex items-center space-x-2 text-slate-600 text-sm col-span-2 sm:col-span-1">
              <div className="p-1 bg-blue-50 rounded-lg text-blue-600 border border-blue-100">
                <Clock className="h-4 w-4" />
              </div>
              <span className="font-medium">Guaranteed Punctual</span>
            </div>
          </motion.div>
 
          {/* CTAs */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-4"
          >
            <button
              onClick={() => scrollSection('quote')}
              className="flex items-center justify-center px-8 py-4 bg-slate-900 hover:bg-slate-850 text-white font-bold rounded-full shadow-lg shadow-slate-900/10 transition-all duration-200 group cursor-pointer"
            >
              Calculate Quote
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button
              onClick={() => scrollSection('van')}
              className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-semibold rounded-full transition-colors cursor-pointer"
            >
              Explore Our Van
            </button>
          </motion.div>
 
          {/* Dynamic Trust Score */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center space-x-3 pt-4 border-t border-slate-100 max-w-md"
          >
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <span className="text-sm text-slate-500 font-sans">
              <strong className="text-slate-900 font-semibold">4.9 / 5.0</strong> on Google Reviews (120+ trips completed)
            </span>
          </motion.div>
 
        </div>
 
        {/* Right Side: Showcase Media (Responsive Card) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 relative"
        >
          {/* Decorative frame shadow */}
          <div className="absolute inset-0 bg-blue-500/5 rounded-3xl blur-2xl transform rotate-3" />
          
          <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-3 shadow-xl">
            {/* Real Unsplash photo of a premium Mercedes Sprinter van / luxury tour transit */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-950">
              <img
                src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800"
                alt="MTA Travels Executive Sprinter Transit Van"
                className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80" />
              
              {/* Badge Over Photo */}
              <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-200 text-[11px] font-mono font-semibold text-slate-900">
                14-SEATER EXECUTIVE TRANSIT
              </div>
 
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-xs text-blue-400 font-mono font-medium">FLEET HIGHLIGHT</p>
                <h3 className="text-lg font-bold font-sans text-white">Mercedes-Benz Sprinter Executive</h3>
                <p className="text-xs text-slate-300">Customized with captain chairs, ambient lights & XL luggage bay.</p>
              </div>
            </div>
 
            {/* Micro details panel under image */}
            <div className="grid grid-cols-2 gap-3 p-4 bg-slate-50/50 rounded-b-2xl text-left border-t border-slate-100">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-mono uppercase">Starting Price</span>
                <p className="text-lg font-bold font-sans text-slate-900">$85<span className="text-xs text-slate-500 font-normal">/hour</span></p>
              </div>
              <div className="space-y-1 border-l border-slate-200 pl-4">
                <span className="text-[10px] text-slate-400 font-mono uppercase">Coverage</span>
                <p className="text-sm font-semibold font-sans text-slate-700">All US Cities / Airports</p>
              </div>
            </div>
 
          </div>
 
          {/* Float badge indicator */}
          <div className="absolute -bottom-6 -right-2 bg-white border border-slate-100 rounded-2xl p-4 shadow-lg flex items-center space-x-3 hidden sm:flex">
            <div className="p-2.5 bg-blue-50 rounded-xl text-blue-600 border border-blue-100">
              <MapPin className="h-5 w-5" />
            </div>
            <div className="text-left">
              <p className="text-[10px] text-slate-400 font-mono">POPULAR TRANSFERS</p>
              <p className="text-xs font-bold text-slate-900">JFK / LGA / EWR Airports</p>
            </div>
          </div>
 
        </motion.div>
 
      </div>
    </div>
  );
}
