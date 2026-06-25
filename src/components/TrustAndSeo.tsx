import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../data';
import { ShieldCheck, Star, HelpCircle, ChevronDown, ChevronUp, MapPin, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const FAQS = [
  {
    q: 'How many passengers and bags can fit in your premium van?',
    a: 'Our Mercedes-Benz Sprinter Executive has a seating capacity of exactly 14 passengers. Each passenger can bring one large luggage bag and one small carry-on bag. There is a deep, extra-large cargo hold behind the rear seats designed specifically for oversized suitcases, golf clubs, and strollers.'
  },
  {
    q: 'Do you offer real-time flight tracking for airport transfers?',
    a: 'Yes, absolutely. We track all incoming commercial flights using the flight number provided in your booking. If your flight is delayed or lands early, your chauffeur will automatically adjust their terminal arrival time. There are no surcharges for flight delays.'
  },
  {
    q: 'What is your cancellation policy?',
    a: 'We offer full complimentary cancellation up to 24 hours prior to your scheduled pickup time. Cancellations made within less than 24 hours may incur a standard reservation holding fee.'
  },
  {
    q: 'Are child safety seats provided?',
    a: 'Yes. Upon request, we can pre-install forward-facing toddler seats, rear-facing infant carriers, or booster seats. You can select this option in our Complementary Accommodations list on our booking form.'
  },
  {
    q: 'Is MTA Travels fully licensed and insured?',
    a: 'MTA Travels is fully licensed, bonded, and registered. We carry standard commercial passenger liability insurance and passenger safety coverage.'
  }
];

const METRO_COVERAGE = [
  { region: 'Northeast Corridor', hubs: ['JFK Airport', 'LGA Airport', 'EWR Newark', 'Manhattan / Queens / Brooklyn', 'Boston Metro'] },
  { region: 'Texas Triangle', hubs: ['Dallas/Fort Worth (DFW)', 'Houston Intercontinental', 'Austin-Bergstrom'] },
  { region: 'California Hubs', hubs: ['Los Angeles (LAX)', 'San Francisco (SFO)', 'San Jose (SJC)', 'Silicon Valley'] },
  { region: 'Florida Coast', hubs: ['Miami International (MIA)', 'Fort Lauderdale (FLL)', 'Orlando Metro'] }
];

export default function TrustAndSeo() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Inject LocalBusiness structured Schema Markup on mount (Excellent SEO practice)
  useEffect(() => {
    const schemaData = {
      '@context': 'https://schema.org',
      '@type': 'TaxiService',
      'name': 'MTA Travels Private Transport',
      'description': 'Premium 14-passenger rental van transportation operating nationwide, specializing in airport pickups and long-distance travel.',
      'url': window.location.origin,
      'telephone': '+1-800-555-0195',
      'address': {
        '@type': 'PostalAddress',
        'addressLocality': 'Houston',
        'addressRegion': 'TX',
        'postalCode': '77001',
        'addressCountry': 'US'
      },
      'geo': {
        '@type': 'GeoCoordinates',
        'latitude': '29.7604',
        'longitude': '-95.3698'
      },
      'areaServed': ['NY', 'NJ', 'TX', 'CA', 'FL', 'MA'],
      'aggregateRating': {
        '@type': 'AggregateRating',
        'ratingValue': '4.9',
        'reviewCount': '124'
      }
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify(schemaData);
    script.id = 'mta-travels-seo-schema';
    
    // Clean up existing schema if hot-reloaded
    const existingScript = document.getElementById('mta-travels-seo-schema');
    if (existingScript) {
      existingScript.remove();
    }
    
    document.head.appendChild(script);
    
    return () => {
      const addedScript = document.getElementById('mta-travels-seo-schema');
      if (addedScript) {
        addedScript.remove();
      }
    };
  }, []);

  return (
    <section id="trust" className="py-24 bg-slate-50 text-slate-900 text-left relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute bottom-10 left-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-10 right-0 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-24">
        
        {/* Testimonials Review Slider Grid */}
        <div className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-mono text-blue-600 font-bold uppercase tracking-widest">REAL PASSENGER EXPERIENCES</span>
            <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-slate-900">Client Reviews</h2>
            <p className="text-slate-500 text-sm sm:text-base">
              Read transparent feedback from corporate event managers, tourist families, and business travelers who choose MTA Travels.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((test) => (
              <div 
                key={test.id}
                className="p-6 bg-white border border-slate-200 rounded-3xl flex flex-col justify-between hover:border-slate-300 transition-colors shadow-sm"
              >
                <div className="space-y-4">
                  {/* Rating Stars */}
                  <div className="flex text-amber-500">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="h-4.5 w-4.5 fill-current" />
                    ))}
                  </div>

                  <p className="text-sm italic text-slate-600 font-sans leading-relaxed">
                    "{test.comment}"
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-mono">
                  <div>
                    <p className="font-bold text-slate-900 font-sans">{test.name}</p>
                    <p className="text-slate-400 text-[10px]">{test.location}</p>
                  </div>
                  <span className="text-[10px] text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100 font-medium">
                    {test.tripType}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Accordion FAQ + Coverage Area Bento Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-12 border-t border-slate-200">
          
          {/* FAQ Column (7 Columns) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-mono text-blue-600 uppercase font-semibold">ANSWERS BY DISPATCH</span>
              <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900">Frequently Asked Questions</h3>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={idx}
                    className="border border-slate-200 bg-white rounded-2xl overflow-hidden transition-colors shadow-sm"
                  >
                    <button
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between p-5 text-left text-sm sm:text-base font-semibold text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      {isOpen ? <ChevronUp className="h-5 w-5 text-blue-600" /> : <ChevronDown className="h-5 w-5 text-slate-400" />}
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="border-t border-slate-100"
                        >
                          <div className="p-5 text-xs sm:text-sm text-slate-500 leading-relaxed font-sans bg-slate-50/50">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Coverage Map / Compliance Info Column (5 Columns) */}
          <div className="lg:col-span-5 space-y-6 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm relative">
            
            <div className="space-y-4">
              <div className="flex items-center space-x-2.5 text-blue-600 font-semibold font-sans text-sm">
                <MapPin className="h-5 w-5" />
                <span>Local & Interstate Service Regions</span>
              </div>
              <p className="text-xs text-slate-500 font-sans leading-relaxed">
                Although we operate a single high-end premium van, we provide door-to-door shuttle transfers, long distance journeys, and airport pickups spanning several major US metropolitan corridors:
              </p>
            </div>

            {/* Coverage region checklists */}
            <div className="space-y-4 border-t border-slate-100 pt-4">
              {METRO_COVERAGE.map((cov, cIdx) => (
                <div key={cIdx} className="space-y-1">
                  <p className="text-[10px] font-mono font-bold text-slate-900 tracking-widest uppercase">{cov.region}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {cov.hubs.map((h, hIdx) => (
                      <span key={hIdx} className="bg-slate-50 border border-slate-100 text-slate-600 text-[10px] font-mono px-2 py-0.5 rounded">
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Licensing details block */}
            <div className="border-t border-slate-100 pt-6 mt-6 flex items-start space-x-3 text-xs text-slate-400">
              <Award className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900 font-sans">Commercial Insurance Coverage</p>
                <p className="text-[11px] leading-relaxed font-mono text-slate-500">
                  Full Passenger Liability Insurance Active <br />
                  Standard Commercial Carrier Bond Protected
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
