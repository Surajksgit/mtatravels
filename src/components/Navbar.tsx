import React, { useState } from 'react';
import { Route, Phone, Calendar, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onNavigate: (section: string) => void;
  activeSection: string;
  bookingCount: number;
}

export default function Navbar({ onNavigate, activeSection, bookingCount }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Home', value: 'home' },
    { label: 'Our Services', value: 'services' },
    { label: 'The Premium Van', value: 'van' },
    { label: 'Calculate Quote', value: 'quote' },
    { label: 'Trust & Reviews', value: 'trust' },
  ];

  const handleNavClick = (value: string) => {
    onNavigate(value);
    setIsOpen(false);
    
    // Smooth scroll to the component if it exists
    const element = document.getElementById(value);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 text-slate-950 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand */}
          <div className="flex items-center cursor-pointer font-sans" onClick={() => handleNavClick('home')} id="nav-logo">
            <div className="w-10 h-10 bg-slate-900 flex items-center justify-center rounded-lg mr-3 shadow-sm">
              <span className="text-white font-bold text-xl">M</span>
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                Mta Travels
              </span>
              <p className="text-[10px] tracking-widest text-slate-400 font-mono uppercase">Premium Private Transit</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => handleNavClick(item.value)}
                className={`py-2 text-sm font-medium transition-all duration-200 ${
                  activeSection === item.value
                    ? 'text-slate-900 font-bold border-b-2 border-slate-900'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Call and Book CTAs */}
          <div className="hidden md:flex items-center space-x-6">
            <a
              href="tel:+18005550195"
              className="flex items-center text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors"
            >
              <div className="p-2 bg-slate-50 rounded-full border border-slate-100 mr-2.5 hover:border-slate-300 transition-colors">
                <Phone className="h-4 w-4 text-slate-700" />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-mono">CALL 24/7</p>
                <p className="text-sm font-sans text-slate-800">+1 (800) 555-0195</p>
              </div>
            </a>

            <button
              onClick={() => handleNavClick('my-bookings')}
              className={`relative flex items-center px-5 py-2.5 rounded-full text-xs font-semibold border transition-all duration-200 ${
                activeSection === 'my-bookings'
                  ? 'bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-600/10'
                  : 'bg-slate-900 text-white border-slate-950 hover:bg-slate-800'
              }`}
            >
              <Calendar className="h-3.5 w-3.5 mr-2" />
              My Bookings
              {bookingCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-white animate-pulse">
                  {bookingCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center space-x-3">
            <button
              onClick={() => handleNavClick('my-bookings')}
              className="relative p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors"
            >
              <Calendar className="h-5 w-5" />
              {bookingCount > 0 && (
                <span className="absolute top-1 right-1 bg-blue-600 w-2.5 h-2.5 rounded-full ring-1 ring-white" />
              )}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-50 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white border-t border-slate-100"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.value}
                  onClick={() => handleNavClick(item.value)}
                  className={`block w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-all ${
                    activeSection === item.value
                      ? 'text-slate-900 bg-slate-50 font-bold border-l-4 border-slate-900'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50/60'
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <div className="pt-4 border-t border-slate-100 flex flex-col space-y-3 px-4">
                <a
                  href="tel:+18005550195"
                  className="flex items-center space-x-3 text-slate-600 hover:text-slate-900 transition-colors"
                >
                  <Phone className="h-5 w-5 text-slate-500" />
                  <div>
                    <p className="text-[10px] text-slate-400 font-mono">CALL 24/7 SUPPORT</p>
                    <p className="text-base text-slate-800">+1 (800) 555-0195</p>
                  </div>
                </a>

                <button
                  onClick={() => handleNavClick('my-bookings')}
                  className="w-full flex items-center justify-center py-3 px-4 bg-slate-900 text-white rounded-xl font-medium"
                >
                  <Calendar className="h-4 w-4 mr-2 text-slate-300" />
                  View & Manage Bookings ({bookingCount})
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
