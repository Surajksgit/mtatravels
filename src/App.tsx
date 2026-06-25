import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import VanTour from './components/VanTour';
import BookingForm from './components/BookingForm';
import TrustAndSeo from './components/TrustAndSeo';
import MyBookings from './components/MyBookings';
import { ShieldCheck, Phone, Mail, Clock, Route, Heart, Sparkles, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedServiceType, setSelectedServiceType] = useState<'airport' | 'local' | 'distance'>('airport');
  const [bookingCount, setBookingCount] = useState(0);

  // Sync active booking count from localStorage
  const syncBookingCount = () => {
    const raw = localStorage.getItem('mta_bookings');
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        const activeRides = parsed.filter((b: any) => b.status === 'pending' || b.status === 'confirmed');
        setBookingCount(activeRides.length);
      } catch (e) {
        setBookingCount(0);
      }
    } else {
      setBookingCount(0);
    }
  };

  useEffect(() => {
    syncBookingCount();
    
    // Smooth scrolling active state detection
    const handleScroll = () => {
      const sections = ['home', 'services', 'van', 'quote', 'trust', 'my-bookings-container'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            if (section === 'my-bookings-container') {
              setActiveSection('my-bookings');
            } else {
              setActiveSection(section);
            }
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Pre-fill trip category and scroll to Quote form
  const handleSelectService = (serviceType: 'airport' | 'local' | 'distance') => {
    setSelectedServiceType(serviceType);
    setActiveSection('quote');
  };

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      
      {/* Dynamic Header Announcement Banner */}
      <div className="bg-slate-900 text-white text-center py-2.5 px-4 text-xs font-semibold flex items-center justify-center space-x-2 relative z-50">
        <Sparkles className="h-4 w-4 text-blue-400 animate-pulse" />
        <span>USA Multi-State Private Transit • 14-Seat Executive Sprinter Elite Trim • 24/7 Chauffeur Dispatch</span>
      </div>

      {/* Main Premium Navbar */}
      <Navbar 
        onNavigate={handleNavigate} 
        activeSection={activeSection} 
        bookingCount={bookingCount} 
      />

      {/* Hero Header */}
      <Hero onNavigate={handleNavigate} />

      {/* Core Services Section */}
      <Services onSelectService={handleSelectService} />

      {/* Virtual Cabin Hotspot Tour */}
      <VanTour />

      {/* Interactive Booking & Estimator Form */}
      <BookingForm 
        selectedType={selectedServiceType} 
        onBookingCreated={syncBookingCount} 
      />

      {/* Trust elements: Reviews, FAQ, compliance & Coverage */}
      <TrustAndSeo />

      {/* Local bookings manager tab */}
      <MyBookings onBookingChanged={syncBookingCount} />

      {/* Final SEO Trust Footer */}
      <footer className="bg-white text-slate-500 border-t border-slate-100 py-16 text-left relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand/SEO Summary Column */}
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="p-2 bg-blue-50 rounded-lg mr-2.5">
                <Route className="h-5 w-5 text-blue-600 stroke-[2.5]" />
              </div>
              <span className="text-lg font-bold tracking-tight text-slate-900 font-sans">MTA Travels</span>
            </div>
            
            <p className="text-xs leading-relaxed font-sans text-slate-500">
              Mta Travels operates elite private shuttle services throughout major US metropolitan hubs. Specialize in executive-class airport terminal transfers, long-distance luxury road trips, and hourly local events.
            </p>

            <div className="space-y-1 text-xs font-mono text-slate-400">
              <p>Standard Commercial Carrier Bond Protected</p>
            </div>
          </div>

          {/* Direct Services List Column */}
          <div className="space-y-4 text-xs font-sans">
            <h4 className="font-bold text-slate-900 tracking-widest font-mono uppercase text-[11px]">Travel Options</h4>
            <ul className="space-y-2.5 text-slate-500">
              <li>
                <button 
                  onClick={() => handleSelectService('airport')}
                  className="hover:text-blue-600 transition-colors cursor-pointer"
                >
                  Airport Transfers (JFK/LGA/EWR/LAX)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleSelectService('local')}
                  className="hover:text-blue-600 transition-colors cursor-pointer"
                >
                  Local Hourly Event Shuttle Charters
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleSelectService('distance')}
                  className="hover:text-blue-600 transition-colors cursor-pointer"
                >
                  Inter-City Long-Distance Transfers
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    const el = document.getElementById('van');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-blue-600 transition-colors cursor-pointer"
                >
                  Inspect Executive Mercedes Sprinter Specs
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Contact & Dispatcher Hours Column */}
          <div className="space-y-4 text-xs font-sans">
            <h4 className="font-bold text-slate-900 tracking-widest font-mono uppercase text-[11px]">Dispatcher Contacts</h4>
            <ul className="space-y-3 text-slate-500">
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-blue-600 shrink-0" />
                <a href="tel:+18005550195" className="hover:text-blue-600 transition-colors font-semibold font-mono text-slate-800">
                  +1 (800) 555-0195
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-blue-600 shrink-0" />
                <a href="mailto:dispatch@mtatravels.example.com" className="hover:text-blue-600 transition-colors">
                  dispatch@mtatravels.example.com
                </a>
              </li>
              <li className="flex items-center space-x-2 text-slate-500">
                <Clock className="h-4 w-4 text-blue-600 shrink-0" />
                <span>Operating 24/7/365 Nationwide</span>
              </li>
              <li className="flex items-start space-x-2 text-slate-500">
                <MapPin className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                <span>Main Office: Houston, TX 77001</span>
              </li>
            </ul>
          </div>

          {/* SEO Local trust signals Column */}
          <div className="space-y-4 text-xs font-sans">
            <h4 className="font-bold text-slate-900 tracking-widest font-mono uppercase text-[11px]">Five-Star Trust</h4>
            <p className="leading-relaxed text-slate-500">
              Operating a single premium Mercedes-Benz Sprinter allows us to focus entirely on precision scheduling, absolute vehicle hygiene, and premium bespoke hospitality.
            </p>
            
            <div className="pt-2 flex items-center space-x-2 text-[10px] text-emerald-600 font-mono font-bold uppercase">
              <ShieldCheck className="h-4.5 w-4.5" />
              <span>Full Liability Bond Protection Active</span>
            </div>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-sans">
          <p>© {new Date().getFullYear()} Mta Travels Inc. All rights reserved.</p>
          <p className="flex items-center">
            Designed for supreme safety & comfort across the United States.
            <Heart className="h-3 w-3 text-red-500 mx-1 fill-current" />
          </p>
        </div>
      </footer>

    </div>
  );
}
