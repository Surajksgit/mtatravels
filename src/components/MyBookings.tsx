import React, { useState, useEffect } from 'react';
import { Booking } from '../types';
import { Trash2, AlertTriangle, FileText, CheckCircle, Calendar, MapPin, Users, Briefcase, Phone, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MyBookingsProps {
  onBookingChanged: () => void;
}

export default function MyBookings({ onBookingChanged }: MyBookingsProps) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedReceipt, setSelectedReceipt] = useState<Booking | null>(null);

  // Load bookings from localStorage
  const loadBookings = () => {
    const raw = localStorage.getItem('mta_bookings');
    if (raw) {
      setBookings(JSON.parse(raw));
    } else {
      setBookings([]);
    }
  };

  useEffect(() => {
    loadBookings();
    
    // Listen for custom storage events to keep sync if bookings are added elsewhere
    window.addEventListener('storage', loadBookings);
    return () => window.removeEventListener('storage', loadBookings);
  }, []);

  const handleCancelBooking = (id: string) => {
    const confirmCancel = window.confirm('Are you sure you want to cancel this scheduled transfer? This action is irreversible.');
    if (!confirmCancel) return;

    const updated = bookings.map(b => {
      if (b.id === id) {
        return { ...b, status: 'cancelled' as const };
      }
      return b;
    });

    localStorage.setItem('mta_bookings', JSON.stringify(updated));
    setBookings(updated);
    onBookingChanged();
    
    if (selectedReceipt?.id === id) {
      setSelectedReceipt({ ...selectedReceipt, status: 'cancelled' });
    }
  };

  const handleDeleteRecord = (id: string) => {
    const confirmDelete = window.confirm('Delete this trip record from your local device history?');
    if (!confirmDelete) return;

    const updated = bookings.filter(b => b.id !== id);
    localStorage.setItem('mta_bookings', JSON.stringify(updated));
    setBookings(updated);
    onBookingChanged();

    if (selectedReceipt?.id === id) {
      setSelectedReceipt(null);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="my-bookings-container" className="py-24 bg-white border-t border-b border-slate-100 text-slate-900 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Titles */}
        <div className="text-left max-w-3xl mb-12 space-y-4">
          <span className="text-xs font-mono tracking-widest text-blue-600 uppercase font-semibold">CLIENT PORTAL</span>
          <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-slate-900">Your Scheduled Trips</h2>
          <p className="text-base text-slate-500 font-sans">
            View, inspect, or modify active passenger bookings saved on this device. All scheduling remains pending until verified by our dispatching office via telephone.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Bookings List (7 Columns) */}
          <div className="lg:col-span-7 space-y-4">
            {bookings.length === 0 ? (
              <div className="bg-slate-50/50 border border-slate-200 rounded-3xl p-12 text-center space-y-6 shadow-sm">
                <div className="mx-auto h-16 w-16 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-400 shadow-sm">
                  <Calendar className="h-8 w-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-800">No active trip history found</h3>
                  <p className="text-sm text-slate-500 max-w-md mx-auto">
                    You currently have no luxury transport trips scheduled. Fill out our dynamic booking calculator to schedule your private charter or airport transfer.
                  </p>
                </div>
                <button
                  onClick={() => {
                    const el = document.getElementById('quote');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-3 bg-slate-900 text-white font-bold rounded-full hover:bg-slate-800 transition-colors shadow-sm cursor-pointer"
                >
                  Schedule Your First Trip
                </button>
              </div>
            ) : (
              bookings.map((booking: Booking) => {
                const isActive = booking.status === 'pending' || booking.status === 'confirmed';
                return (
                  <div
                    key={booking.id}
                    className={`p-6 bg-white border rounded-2xl transition-all shadow-sm ${
                      selectedReceipt?.id === booking.id
                        ? 'border-blue-600'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      
                      {/* Left: Metadata */}
                      <div className="space-y-2">
                        <div className="flex items-center space-x-3">
                          <span className="text-xs font-mono font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100">
                            {booking.id}
                          </span>
                          <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border ${
                            booking.status === 'pending' ? 'bg-amber-50 text-amber-600 border-amber-100' : ''
                          } ${
                            booking.status === 'confirmed' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : ''
                          } ${
                            booking.status === 'cancelled' ? 'bg-red-50 text-red-600 border-red-100' : ''
                          }`}>
                            {booking.status}
                          </span>
                        </div>

                        <h4 className="text-lg font-sans font-bold text-slate-800 flex items-center">
                          <Calendar className="h-4 w-4 mr-2 text-slate-400" />
                          {new Date(booking.pickupDate).toLocaleDateString('en-US', {
                            weekday: 'short',
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                          <span className="mx-2 text-slate-300">•</span>
                          <Clock className="h-4 w-4 mr-1 text-slate-400" />
                          {booking.pickupTime}
                        </h4>

                        <div className="space-y-1 pl-6 relative">
                          <div className="absolute left-1.5 top-2 bottom-2 w-[1px] bg-slate-100" />
                          
                          <p className="text-xs text-slate-600 flex items-center">
                            <span className="h-2 w-2 rounded-full bg-emerald-500 mr-2 shrink-0 animate-pulse" />
                            From: {booking.pickupAddress}
                          </p>
                          <p className="text-xs text-slate-600 flex items-center">
                            <span className="h-2 w-2 rounded-full bg-red-500 mr-2 shrink-0" />
                            To: {booking.dropoffAddress}
                          </p>
                        </div>
                      </div>

                      {/* Right: Actions */}
                      <div className="flex sm:flex-col items-stretch sm:items-end justify-between w-full sm:w-auto gap-3 border-t sm:border-0 pt-4 sm:pt-0 border-slate-100">
                        <div className="text-left sm:text-right">
                          <span className="text-[10px] text-slate-400 font-mono block">Estimated Cost</span>
                          <span className="text-2xl font-bold font-sans text-blue-600">${booking.estimatedPrice}</span>
                        </div>

                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => setSelectedReceipt(booking)}
                            className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 hover:text-slate-900 hover:border-slate-300 transition-colors shadow-sm cursor-pointer"
                            title="View receipt"
                          >
                            <FileText className="h-4.5 w-4.5" />
                          </button>
                          
                          {isActive ? (
                            <button
                              onClick={() => handleCancelBooking(booking.id)}
                              className="p-2.5 bg-red-50 border border-red-100 rounded-xl text-red-600 hover:bg-red-100/50 transition-colors shadow-sm cursor-pointer"
                              title="Cancel transfer"
                            >
                              <AlertTriangle className="h-4.5 w-4.5" />
                            </button>
                          ) : (
                            <button
                              onClick={() => handleDeleteRecord(booking.id)}
                              className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-red-500 hover:border-slate-300 transition-colors shadow-sm cursor-pointer"
                              title="Delete record"
                            >
                              <Trash2 className="h-4.5 w-4.5" />
                            </button>
                          )}
                        </div>
                      </div>

                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Right Column: Interactive Bill/Receipt Inspector (5 Columns) */}
          <div className="lg:col-span-5 relative">
            <AnimatePresence mode="wait">
              {selectedReceipt ? (
                <motion.div
                  key={selectedReceipt.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white text-slate-950 rounded-3xl p-6 shadow-md border border-slate-200 space-y-6 flex flex-col justify-between"
                  id="printable-receipt"
                >
                  {/* Receipt Header */}
                  <div className="border-b border-dashed border-slate-200 pb-5 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">CHAUFFEUR SERVICE INVOICE</span>
                        <h3 className="text-xl font-bold font-sans tracking-tight text-slate-900">MTA Travels</h3>
                      </div>
                      <span className="text-xs font-mono font-bold text-slate-500 bg-slate-50 border border-slate-200 px-2 py-1 rounded">
                        {selectedReceipt.id}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <p className="text-slate-400 font-mono">CLIENT NAME</p>
                        <p className="font-bold text-slate-800 truncate">{selectedReceipt.customerName}</p>
                      </div>
                      <div>
                        <p className="text-slate-400 font-mono">CONTACT PHONE</p>
                        <p className="font-bold text-slate-800">{selectedReceipt.customerPhone}</p>
                      </div>
                    </div>
                  </div>

                  {/* Receipt Body Specifics */}
                  <div className="space-y-4 text-xs">
                    <div>
                      <p className="text-slate-400 font-mono uppercase tracking-wider">Transit Agenda</p>
                      <p className="text-sm font-bold text-slate-900">
                        {selectedReceipt.tripType === 'airport' && `Airport Transfer (${selectedReceipt.airportName || 'Local Terminal'})`}
                        {selectedReceipt.tripType === 'local' && `Local Hourly Charter (${selectedReceipt.estimatedDuration} hrs)`}
                        {selectedReceipt.tripType === 'distance' && `Long-Distance Transfer (${selectedReceipt.estimatedDistance} mi)`}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-slate-400 font-mono">DATE</p>
                        <p className="font-bold text-slate-900">{selectedReceipt.pickupDate}</p>
                      </div>
                      <div>
                        <p className="text-slate-400 font-mono">PICKUP TIME</p>
                        <p className="font-bold text-slate-900">{selectedReceipt.pickupTime}</p>
                      </div>
                    </div>

                    <div className="space-y-2 bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                      <p className="text-[10px] font-mono text-slate-400 font-bold uppercase">Transit Itinerary Details</p>
                      <div className="space-y-1.5">
                        <p className="font-semibold text-slate-800 truncate flex items-center">
                          <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full mr-2" />
                          Pickup: {selectedReceipt.pickupAddress}
                        </p>
                        {selectedReceipt.dropoffAddress && (
                          <p className="font-semibold text-slate-800 truncate flex items-center">
                            <span className="h-1.5 w-1.5 bg-red-400 rounded-full mr-2" />
                            Dropoff: {selectedReceipt.dropoffAddress}
                          </p>
                        )}
                        {selectedReceipt.flightNumber && (
                          <p className="font-semibold text-slate-700 flex items-center pl-3.5">
                            ✈️ Track Flight: {selectedReceipt.flightNumber}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Cabin Details */}
                    <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-3">
                      <div className="flex items-center text-slate-700">
                        <Users className="h-4 w-4 text-slate-400 mr-2" />
                        <span>Passengers: <strong>{selectedReceipt.passengerCount}/14</strong></span>
                      </div>
                      <div className="flex items-center text-slate-700">
                        <Briefcase className="h-4 w-4 text-slate-400 mr-2" />
                        <span>Cargo Space: <strong>{selectedReceipt.luggageCount}/18</strong></span>
                      </div>
                    </div>

                    {selectedReceipt.specialRequests.length > 0 && (
                      <div>
                        <p className="text-slate-400 font-mono uppercase text-[10px] tracking-wide mb-1">RESERVED AMENITIES</p>
                        <div className="flex flex-wrap gap-1">
                          {selectedReceipt.specialRequests.map((req, rIdx) => (
                            <span key={rIdx} className="bg-blue-50 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded border border-blue-100">
                              {req}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Receipt Footer Pricing */}
                  <div className="border-t border-slate-200 pt-5 space-y-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-xs text-slate-400 font-mono">STATUS</p>
                        <p className={`text-xs font-mono font-bold uppercase ${
                          selectedReceipt.status === 'pending' && 'text-amber-600'
                        } ${
                          selectedReceipt.status === 'confirmed' && 'text-emerald-600'
                        } ${
                          selectedReceipt.status === 'cancelled' && 'text-red-600'
                        }`}>
                          ● {selectedReceipt.status}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-400 font-mono">ESTIMATED TOTAL</p>
                        <p className="text-2xl font-bold font-sans text-slate-900">${selectedReceipt.estimatedPrice}</p>
                      </div>
                    </div>

                    {/* Actions panel */}
                    <div className="grid grid-cols-2 gap-2 text-xs font-semibold print:hidden">
                      <button
                        onClick={handlePrint}
                        className="w-full flex items-center justify-center py-2.5 bg-slate-100 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-200 transition-colors cursor-pointer"
                      >
                        <FileText className="h-4 w-4 mr-1.5" />
                        Print / PDF
                      </button>
                      <a
                        href="tel:+18005550195"
                        className="w-full flex items-center justify-center py-2.5 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
                      >
                        <Phone className="h-4 w-4 mr-1.5 text-blue-400" />
                        Call Support
                      </a>
                    </div>
                  </div>

                </motion.div>
              ) : (
                <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 text-center text-slate-400 h-[450px] flex flex-col items-center justify-center space-y-4 border-dashed shadow-sm">
                  <FileText className="h-10 w-10 text-slate-300" />
                  <div>
                    <h4 className="text-slate-800 font-bold font-sans text-sm">Receipt Inspector</h4>
                    <p className="text-xs max-w-xs mx-auto text-slate-500 mt-1">
                      Select a scheduled transfer on the left to inspect licensing credentials, download an executive PDF receipt, or review customer guidelines.
                    </p>
                  </div>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
