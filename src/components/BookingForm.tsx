import React, { useState, useEffect } from 'react';
import { PRICING_RULES, US_AIRPORTS } from '../data';
import { Booking } from '../types';
import { Info, HelpCircle, Calendar, Users, Briefcase, PlusCircle, Check, ArrowRight, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BookingFormProps {
  selectedType: 'airport' | 'local' | 'distance';
  onBookingCreated: () => void;
}

export default function BookingForm({ selectedType, onBookingCreated }: BookingFormProps) {
  // Booking Wizard Steps: 1 = Trip Specs, 2 = Contact Info & Special Requests, 3 = Confirmation Receipt
  const [step, setStep] = useState(1);

  // Core Booking State
  const [tripType, setTripType] = useState<'airport' | 'local' | 'distance'>(selectedType);
  const [pickupAddress, setPickupAddress] = useState('');
  const [dropoffAddress, setDropoffAddress] = useState('');
  const [airportCode, setAirportCode] = useState(US_AIRPORTS[0].code);
  const [flightNumber, setFlightNumber] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [pickupTime, setPickupTime] = useState('');
  const [passengerCount, setPassengerCount] = useState(2);
  const [luggageCount, setLuggageCount] = useState(2);
  const [localHours, setLocalHours] = useState(PRICING_RULES.local.minimumHours);
  const [distanceEstimate, setDistanceEstimate] = useState(50); // mock distance miles

  // Customer Contact Info
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  
  // Selected Amenities
  const [specialRequests, setSpecialRequests] = useState<string[]>([]);

  // Generated pricing state
  const [pricingBreakdown, setPricingBreakdown] = useState({
    base: 0,
    mileageOrHours: 0,
    discount: 0,
    surcharge: 0,
    total: 0
  });

  // Keep trip type in sync if parent changes it
  useEffect(() => {
    setTripType(selectedType);
  }, [selectedType]);

  // Dynamic Pricing Calculation Engine
  useEffect(() => {
    let base = 0;
    let variableRate = 0;
    let discount = 0;
    let surcharge = 0;
    let total = 0;

    if (tripType === 'airport') {
      const selectedAirport = US_AIRPORTS.find(a => a.code === airportCode);
      const distance = selectedAirport ? selectedAirport.defaultDistance : 20;
      
      base = PRICING_RULES.airport.baseRate;
      variableRate = distance * PRICING_RULES.airport.perMileRate;
      
      if (luggageCount > 10) {
        surcharge = PRICING_RULES.airport.luggageSurcharge;
      }
      
      total = base + variableRate + surcharge;
    } 
    else if (tripType === 'local') {
      base = PRICING_RULES.local.hourlyRate * PRICING_RULES.local.minimumHours;
      const extraHours = Math.max(0, localHours - PRICING_RULES.local.minimumHours);
      variableRate = extraHours * PRICING_RULES.local.hourlyRate;
      total = base + variableRate;
    } 
    else if (tripType === 'distance') {
      base = PRICING_RULES.distance.baseRate;
      variableRate = distanceEstimate * PRICING_RULES.distance.perMileRate;
      
      if (distanceEstimate > PRICING_RULES.distance.longDistanceThreshold) {
        discount = (base + variableRate) * PRICING_RULES.distance.multiDayDiscount;
      }
      
      total = (base + variableRate) - discount;
    }

    setPricingBreakdown({
      base: Math.round(base),
      mileageOrHours: Math.round(variableRate),
      discount: Math.round(discount),
      surcharge: Math.round(surcharge),
      total: Math.max(0, Math.round(total))
    });

  }, [tripType, airportCode, luggageCount, localHours, distanceEstimate]);

  const toggleSpecialRequest = (req: string) => {
    if (specialRequests.includes(req)) {
      setSpecialRequests(specialRequests.filter(r => r !== req));
    } else {
      setSpecialRequests([...specialRequests, req]);
    }
  };

  const validateStep1 = () => {
    if (!pickupDate || !pickupTime) {
      alert('Please specify a valid pickup date and time.');
      return false;
    }
    if (tripType === 'airport') {
      if (!pickupAddress && !dropoffAddress) {
        alert('Please specify either a pickup or dropoff street address.');
        return false;
      }
    } else {
      if (!pickupAddress || !dropoffAddress) {
        alert('Both pickup and dropoff addresses are required.');
        return false;
      }
    }
    if (passengerCount > PRICING_RULES.capacity.maxPassengers) {
      alert(`The maximum seating capacity is ${PRICING_RULES.capacity.maxPassengers} passengers.`);
      return false;
    }
    if (luggageCount > PRICING_RULES.capacity.maxLuggage) {
      alert(`The maximum cargo capacity is ${PRICING_RULES.capacity.maxLuggage} bags.`);
      return false;
    }
    return true;
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (validateStep1()) setStep(2);
    }
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerEmail || !customerPhone) {
      alert('Please fill out all required personal contact details.');
      return;
    }

    const selectedAirport = tripType === 'airport' ? US_AIRPORTS.find(a => a.code === airportCode)?.name : undefined;

    const newBooking: Booking = {
      id: 'MTA-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
      customerName,
      customerEmail,
      customerPhone,
      tripType,
      pickupAddress: tripType === 'airport' && !pickupAddress ? `Terminal Pickup (${selectedAirport})` : pickupAddress,
      dropoffAddress: tripType === 'airport' && !dropoffAddress ? `Terminal Dropoff (${selectedAirport})` : dropoffAddress,
      airportName: selectedAirport,
      flightNumber: flightNumber || undefined,
      pickupDate,
      pickupTime,
      passengerCount,
      luggageCount,
      specialRequests,
      estimatedDistance: tripType === 'distance' ? distanceEstimate : tripType === 'airport' ? 25 : undefined,
      estimatedDuration: tripType === 'local' ? localHours : undefined,
      estimatedPrice: pricingBreakdown.total,
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    // Store in LocalStorage
    const existingBookingsRaw = localStorage.getItem('mta_bookings');
    const existingBookings: Booking[] = existingBookingsRaw ? JSON.parse(existingBookingsRaw) : [];
    existingBookings.unshift(newBooking);
    localStorage.setItem('mta_bookings', JSON.stringify(existingBookings));

    // Update parent booking count
    onBookingCreated();
    setStep(3);
  };

  const resetForm = () => {
    setStep(1);
    setPickupAddress('');
    setDropoffAddress('');
    setFlightNumber('');
    setPassengerCount(2);
    setLuggageCount(2);
    setCustomerName('');
    setCustomerEmail('');
    setCustomerPhone('');
    setSpecialRequests([]);
  };

  return (
    <section id="quote" className="py-24 bg-white text-slate-900 relative border-b border-slate-100">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header section */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono tracking-widest text-blue-600 uppercase font-semibold">PREMIUM BOOKING ENGINE</span>
          <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-slate-900">Calculate & Reserve</h2>
          <p className="text-base text-slate-500 font-sans">
            Get an instant transparent estimate for your trip. Your reservations are processed instantly as pending requests, requiring zero deposit today.
          </p>
        </div>

        {/* Master Booking Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start max-w-6xl mx-auto">
          
          {/* LEFT PANEL: Multi-step Form Controls (7 Columns) */}
          <div className="lg:col-span-7 bg-slate-50/50 border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm relative text-left">
            
            {/* Step Indicators */}
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-200">
              <div className="flex items-center space-x-2">
                <span className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold font-mono ${
                  step >= 1 ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-400'
                }`}>1</span>
                <span className="text-xs sm:text-sm font-semibold text-slate-800">Trip Specifics</span>
              </div>
              <div className="h-[1px] bg-slate-200 flex-1 mx-4" />
              <div className="flex items-center space-x-2">
                <span className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold font-mono ${
                  step >= 2 ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-400'
                }`}>2</span>
                <span className="text-xs sm:text-sm font-semibold text-slate-800">Contact & Requests</span>
              </div>
              <div className="h-[1px] bg-slate-200 flex-1 mx-4 hidden sm:block" />
              <div className="flex items-center space-x-2 hidden sm:flex">
                <span className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold font-mono ${
                  step === 3 ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-400'
                }`}>3</span>
                <span className="text-xs sm:text-sm font-semibold text-slate-800">Confirmation</span>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {/* STEP 1: SPECIFICS */}
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-6"
                >
                  {/* Trip Type Selector tabs */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono font-bold text-slate-500 uppercase">1. Select Trip Category</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['airport', 'local', 'distance'] as const).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setTripType(type)}
                          className={`py-3 px-2 rounded-xl text-xs sm:text-sm font-semibold transition-all border cursor-pointer ${
                            tripType === type
                              ? 'bg-slate-900 border-slate-950 text-white shadow-sm'
                              : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'
                          }`}
                        >
                          {type === 'airport' && 'Airport Transfer'}
                          {type === 'local' && 'Local (Hourly)'}
                          {type === 'distance' && 'Long Distance'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Contextual routing fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {tripType === 'airport' && (
                      <div className="md:col-span-2 space-y-2">
                        <label className="text-xs font-mono font-bold text-slate-500 uppercase">Select Target Airport</label>
                        <select
                          value={airportCode}
                          onChange={(e) => setAirportCode(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:border-slate-400 outline-none text-sm shadow-sm"
                        >
                          {US_AIRPORTS.map((airport) => (
                            <option key={airport.code} value={airport.code}>
                              {airport.name} ({airport.code})
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    {tripType === 'airport' && (
                      <div className="space-y-2">
                        <label className="text-xs font-mono font-bold text-slate-500 uppercase">Flight Number (Optional)</label>
                        <input
                          type="text"
                          placeholder="e.g. UA 1892"
                          value={flightNumber}
                          onChange={(e) => setFlightNumber(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-slate-400 outline-none text-sm shadow-sm"
                        />
                      </div>
                    )}

                    {tripType === 'local' && (
                      <div className="space-y-2">
                        <label className="text-xs font-mono font-bold text-slate-500 uppercase font-semibold">Rental Duration (Hours)</label>
                        <div className="flex items-center space-x-2">
                          <input
                            type="range"
                            min={PRICING_RULES.local.minimumHours}
                            max="24"
                            value={localHours}
                            onChange={(e) => setLocalHours(Number(e.target.value))}
                            className="w-full accent-slate-900 h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                          />
                          <span className="px-3 py-1 bg-white rounded-lg text-sm font-mono border border-slate-200 font-bold text-slate-800 shadow-sm">
                            {localHours} hrs
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-500">Minimum rental requirement of {PRICING_RULES.local.minimumHours} hours.</p>
                      </div>
                    )}

                    {tripType === 'distance' && (
                      <div className="space-y-2">
                        <label className="text-xs font-mono font-bold text-slate-500 uppercase font-semibold">Estimated Distance (Miles)</label>
                        <div className="flex items-center space-x-2">
                          <input
                            type="number"
                            min="20"
                            max="2000"
                            value={distanceEstimate}
                            onChange={(e) => setDistanceEstimate(Math.max(20, Number(e.target.value)))}
                            className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800 outline-none text-sm focus:border-slate-400 shadow-sm"
                          />
                          <span className="text-xs text-slate-500 font-mono">Miles</span>
                        </div>
                        {distanceEstimate > PRICING_RULES.distance.longDistanceThreshold && (
                          <p className="text-[10px] text-emerald-600 font-semibold">✨ Super Distance Discount: 15% off applied!</p>
                        )}
                      </div>
                    )}

                    <div className="space-y-2 md:col-span-2">
                      <label className="text-xs font-mono font-bold text-slate-500 uppercase">
                        {tripType === 'airport' ? 'Pickup or Dropoff Street Address' : 'Pickup Full Address'}
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 102 West End Ave, NYC or Residence/Hotel"
                        value={pickupAddress}
                        onChange={(e) => setPickupAddress(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-slate-400 outline-none text-sm shadow-sm"
                      />
                    </div>

                    {tripType !== 'local' && (
                      <div className="space-y-2 md:col-span-2">
                        <label className="text-xs font-mono font-bold text-slate-500 uppercase">Dropoff Full Address</label>
                        <input
                          type="text"
                          placeholder="e.g. Hotel Majestic or Private Residence"
                          value={dropoffAddress}
                          onChange={(e) => setDropoffAddress(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-slate-400 outline-none text-sm shadow-sm"
                        />
                      </div>
                    )}
                  </div>

                  {/* Date and Time Pickers */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2 text-left">
                      <label className="text-xs font-mono font-bold text-slate-500 uppercase">Pickup Date</label>
                      <input
                        type="date"
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 outline-none text-sm focus:border-slate-400 shadow-sm cursor-pointer"
                      />
                    </div>
                    
                    <div className="space-y-2 text-left">
                      <label className="text-xs font-mono font-bold text-slate-500 uppercase">Pickup Time</label>
                      <input
                        type="time"
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 outline-none text-sm focus:border-slate-400 shadow-sm cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Capacities Section */}
                  <div className="grid grid-cols-2 gap-6 p-4 bg-white rounded-2xl border border-slate-200 shadow-sm">
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-mono font-bold text-slate-700 flex items-center">
                          <Users className="h-3.5 w-3.5 text-blue-600 mr-1.5" />
                          Passengers
                        </label>
                        <span className="text-xs font-mono text-slate-500">{passengerCount}/14</span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="14"
                        value={passengerCount}
                        onChange={(e) => setPassengerCount(Number(e.target.value))}
                        className="w-full accent-slate-900 h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                      />
                      {passengerCount === 14 && (
                        <p className="text-[10px] text-slate-500">⚠️ Maximum van passenger capacity reached.</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-mono font-bold text-slate-700 flex items-center">
                          <Briefcase className="h-3.5 w-3.5 text-blue-600 mr-1.5" />
                          Bags/Luggage
                        </label>
                        <span className="text-xs font-mono text-slate-500">{luggageCount}/18</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="18"
                        value={luggageCount}
                        onChange={(e) => setLuggageCount(Number(e.target.value))}
                        className="w-full accent-slate-900 h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                      />
                      {luggageCount > 10 && (
                        <p className="text-[10px] text-slate-500 font-mono">✈️ Heavy Cargo hold rate surcharge active.</p>
                      )}
                    </div>

                  </div>

                  {/* Continue CTA */}
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="w-full flex items-center justify-center py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-full transition-all duration-200 text-sm shadow-sm cursor-pointer"
                  >
                    <span>Proceed to Contact Details</span>
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                </motion.div>
              )}

              {/* STEP 2: CONTACT & SPECIAL REQUESTS */}
              {step === 2 && (
                <form onSubmit={handleSubmitBooking} className="space-y-6">
                  
                  {/* Contact Info Group */}
                  <div className="space-y-4">
                    <label className="text-xs font-mono font-bold text-blue-600 uppercase">2. Required Contact Details</label>
                    
                    <div className="space-y-2">
                      <label className="text-xs text-slate-500">Your Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-slate-400 outline-none text-sm shadow-sm"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs text-slate-500">Email Address</label>
                        <input
                          type="email"
                          required
                          placeholder="john@example.com"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-slate-400 outline-none text-sm shadow-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs text-slate-500">Mobile Phone</label>
                        <input
                          type="tel"
                          required
                          placeholder="+1 (555) 012-3456"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-slate-400 outline-none text-sm shadow-sm"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Premium Upgrades (Checkboxes) */}
                  <div className="space-y-3">
                    <label className="text-xs font-mono font-bold text-slate-500 uppercase">Complementary Premium Accommodations</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { id: 'wifi', label: 'In-Cabin Private High-Speed Wi-Fi', desc: 'Secure high-speed hotspot access' },
                        { id: 'water', label: 'Chilled Bottled Water Service', desc: 'Complimentary premium sparkling/still' },
                        { id: 'child', label: 'Toddler Safety Car Seat', desc: 'Pre-installed compliant infant seat' },
                        { id: 'greet', label: 'Terminal Meet & Greet Handshake', desc: 'Driver welcomes you inside' }
                      ].map((item) => {
                        const isChecked = specialRequests.includes(item.label);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => toggleSpecialRequest(item.label)}
                            className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                              isChecked
                                ? 'bg-slate-50 border-slate-900 text-slate-900'
                                : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                            }`}
                          >
                            <div className="flex items-center space-x-2.5">
                              <div className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 ${
                                isChecked ? 'bg-slate-900 border-slate-900 text-white' : 'border-slate-300'
                              }`}>
                                {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                              </div>
                              <span className="text-xs font-semibold text-slate-800 truncate">{item.label}</span>
                            </div>
                            <p className="text-[10px] text-slate-500 mt-1 pl-6">{item.desc}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Navigation Buttons */}
                  <div className="flex space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-6 py-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-full font-semibold text-slate-700 transition-colors flex items-center justify-center text-sm cursor-pointer"
                    >
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      Back
                    </button>
                    
                    <button
                      type="submit"
                      className="flex-1 flex items-center justify-center py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-full transition-all duration-200 text-sm shadow-sm cursor-pointer"
                    >
                      <PlusCircle className="mr-2 h-4 w-4" />
                      Confirm & Schedule Trip
                    </button>
                  </div>

                </form>
              )}

              {/* STEP 3: SUCCESS CONFIRMATION RECEIPT */}
              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6 text-center py-8"
                >
                  <div className="mx-auto h-14 w-14 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shadow-sm">
                    <Check className="h-7 w-7 stroke-[3]" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-slate-900">Reservation Request Saved!</h3>
                    <p className="text-sm text-slate-500 max-w-sm mx-auto">
                      Your booking request has been securely registered in your browser storage. Our dispatcher will contact you by phone shortly to finalize details.
                    </p>
                  </div>

                  <div className="p-4 bg-white border border-slate-100 rounded-2xl max-w-sm mx-auto space-y-2 text-left shadow-sm">
                    <p className="text-xs text-slate-500 font-mono">CUSTOMER: <strong className="text-slate-800">{customerName}</strong></p>
                    <p className="text-xs text-slate-500 font-mono">EMAIL: <strong className="text-slate-800">{customerEmail}</strong></p>
                    <p className="text-xs text-slate-500 font-mono">TRIP CATEGORY: <strong className="text-blue-600 capitalize font-bold">{tripType}</strong></p>
                    <p className="text-xs text-slate-500 font-mono">ESTIMATED TOTAL: <strong className="text-emerald-600 font-sans text-sm">${pricingBreakdown.total}</strong></p>
                  </div>

                  <div className="flex space-x-3 max-w-sm mx-auto pt-4">
                    <button
                      onClick={resetForm}
                      className="flex-1 py-3 px-4 bg-white border border-slate-200 rounded-full text-xs font-semibold hover:bg-slate-50 text-slate-700 transition-colors cursor-pointer"
                    >
                      Schedule Another
                    </button>
                    
                    <button
                      onClick={() => {
                        const bookingsEl = document.getElementById('my-bookings-container');
                        if (bookingsEl) {
                          bookingsEl.scrollIntoView({ behavior: 'smooth' });
                        } else {
                          window.location.hash = '#my-bookings';
                        }
                      }}
                      className="flex-1 py-3 px-4 bg-slate-900 text-white rounded-full text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      Manage Bookings
                    </button>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>

          </div>

          {/* RIGHT PANEL: Dynamic Transparent Invoice / Receipt Card (5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-md relative overflow-hidden text-left">
              {/* Gold light corner accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl" />
              
              <h3 className="text-lg font-sans font-bold text-slate-900 mb-4 flex items-center">
                <Info className="h-4 w-4 text-blue-600 mr-2" />
                Live Quote Ledger
              </h3>

              {/* Ledger items */}
              <div className="space-y-4 pt-2 border-t border-slate-100">
                <div className="flex justify-between items-center text-sm text-slate-500">
                  <span>Base Chauffeur Rate</span>
                  <span className="font-mono font-semibold text-slate-800">${pricingBreakdown.base}</span>
                </div>

                <div className="flex justify-between items-center text-sm text-slate-500">
                  <span>
                    {tripType === 'airport' && `Distance mileage fees (25 mi)`}
                    {tripType === 'local' && `Additional hours (${Math.max(0, localHours - PRICING_RULES.local.minimumHours)} hrs)`}
                    {tripType === 'distance' && `Mileage fees (${distanceEstimate} miles)`}
                  </span>
                  <span className="font-mono font-semibold text-slate-800">${pricingBreakdown.mileageOrHours}</span>
                </div>

                {pricingBreakdown.surcharge > 0 && (
                  <div className="flex justify-between items-center text-sm text-slate-500">
                    <span>Heavy Luggage Surcharge</span>
                    <span className="font-mono font-semibold text-slate-800">${pricingBreakdown.surcharge}</span>
                  </div>
                )}

                {pricingBreakdown.discount > 0 && (
                  <div className="flex justify-between items-center text-sm text-emerald-600">
                    <span>Super Distance discount</span>
                    <span className="font-mono font-semibold">-${pricingBreakdown.discount}</span>
                  </div>
                )}

                {/* Amenities summary list */}
                {specialRequests.length > 0 && (
                  <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 space-y-1">
                    <p className="text-[10px] text-slate-500 font-mono font-bold uppercase">Reserved Conveniences</p>
                    {specialRequests.map((req, rIdx) => (
                      <p key={rIdx} className="text-[10px] text-blue-600 flex items-center font-medium">
                        <Check className="h-3 w-3 mr-1" />
                        {req}
                      </p>
                    ))}
                  </div>
                )}

                {/* Estimate total */}
                <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                  <div>
                    <p className="text-xs font-mono text-slate-500 uppercase font-semibold">Estimated Total Price</p>
                    <p className="text-[9px] text-slate-400 font-mono uppercase">taxes & local tolls included</p>
                  </div>
                  <span className="text-3xl font-sans font-bold text-blue-600">${pricingBreakdown.total}</span>
                </div>

              </div>

              {/* Trust disclaimer badge */}
              <div className="mt-6 p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-start space-x-2.5 text-[11px] text-slate-500 leading-normal">
                <HelpCircle className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                <p>
                  This price is a preliminary estimate based on average route coordinates and local travel patterns. Surcharges for wait times or custom stops will be clarified during dispatcher checkout.
                </p>
              </div>

            </div>

            {/* Quick SEO local contact info */}
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-5 text-left space-y-3 shadow-sm">
              <p className="text-xs font-mono font-bold text-slate-700">💡 PREFERRED DIRECT BOOKING?</p>
              <p className="text-xs text-slate-500 font-sans">
                Prefer human scheduling over digital forms? Dial our dispatcher directly for custom pricing, multi-day discounts, or immediate pickups.
              </p>
              <a
                href="tel:+18005550195"
                className="inline-flex items-center text-sm font-bold text-blue-600 hover:text-blue-700"
              >
                Call +1 (800) 555-0195 (Chauffeur dispatch)
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
