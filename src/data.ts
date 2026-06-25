import { ServiceDetail, VanFeature, Testimonial } from './types';

export const US_AIRPORTS = [
  { code: 'JFK', name: 'John F. Kennedy International Airport (New York, NY)', defaultDistance: 25 },
  { code: 'LGA', name: 'LaGuardia Airport (Queens, NY)', defaultDistance: 15 },
  { code: 'EWR', name: 'Newark Liberty International Airport (Newark, NJ)', defaultDistance: 30 },
  { code: 'LAX', name: 'Los Angeles International Airport (Los Angeles, CA)', defaultDistance: 20 },
  { code: 'SFO', name: 'San Francisco International Airport (San Francisco, CA)', defaultDistance: 22 },
  { code: 'ORD', name: "O'Hare International Airport (Chicago, IL)", defaultDistance: 18 },
  { code: 'DFW', name: 'Dallas/Fort Worth International Airport (Dallas, TX)', defaultDistance: 24 },
  { code: 'MIA', name: 'Miami International Airport (Miami, FL)', defaultDistance: 12 },
  { code: 'ATL', name: 'Hartsfield-Jackson Atlanta International (Atlanta, GA)', defaultDistance: 15 },
  { code: 'BOS', name: 'Boston Logan International Airport (Boston, MA)', defaultDistance: 10 },
  { code: 'SJC', name: 'San Jose Mineta International Airport (San Jose, CA)', defaultDistance: 15 },
];

export const SERVICES: ServiceDetail[] = [
  {
    id: 'airport',
    title: 'Dedicated Airport Transfers',
    tagline: 'Reliable, stress-free terminal pickup & drop-off',
    description: 'Avoid airport parking stress. We provide flight tracking, direct curb pickup, and standard terminal meet-and-greets. Ideal for families, corporate teams, and groups with substantial luggage.',
    features: [
      'Real-time flight tracking with automatic delay adjustment',
      'Complimentary 45 minutes of wait time on arrivals',
      'Direct-to-curb loading or internal terminal Meet & Greet',
      'Massive extra-large cargo hold for 14+ oversized bags'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=800',
    basePrice: 120,
    pricePerUnit: 'mile'
  },
  {
    id: 'local',
    title: 'Local Travel & Charters',
    tagline: 'Premium hourly chauffeur service for your custom agenda',
    description: 'Charter our luxury van for weddings, concerts, corporate tours, or dynamic local errands. Keep the van as long as you need with unlimited stops and a dedicated, professional driver.',
    features: [
      'Flexible hourly booking with unlimited intermediate stops',
      'Professional local driver who knows the fastest routes',
      'Excellent for wedding guest shuttles & executive events',
      'Complimentary cold bottled water and onboard Wi-Fi'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1473163928189-364b2c4e1135?auto=format&fit=crop&q=80&w=800',
    basePrice: 95, // per hour
    pricePerUnit: 'hour'
  },
  {
    id: 'distance',
    title: 'Long-Distance Transfers',
    tagline: 'Comfortable, direct inter-city transportation',
    description: 'Travel city-to-city without the hassle of crowded trains or security lines. Relax in high-back reclining chairs with full power outlets, dual-zone climate controls, and scenic panoramic views.',
    features: [
      'Direct door-to-door transit across county or state lines',
      'No layovers, no security lines, no lost luggage',
      'Reclining leather seats & dedicated personal power outlets',
      'Custom stops along the highway for meals and stretch breaks'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800',
    basePrice: 150, // base
    pricePerUnit: 'mile'
  }
];

export const VAN_FEATURES: VanFeature[] = [
  {
    id: 'seats',
    name: '14 Leather Captain Seats',
    description: 'Plush high-back leather seating with adjustable armrests and generous legroom.',
    icon: 'Armchair',
    xPercent: 25,
    yPercent: 40
  },
  {
    id: 'wifi',
    name: 'High-Speed Wi-Fi',
    description: 'Stay connected with dedicated high-speed mobile hotspot for remote work and streaming.',
    icon: 'Wifi',
    xPercent: 75,
    yPercent: 20
  },
  {
    id: 'entertainment',
    name: '4K Smart Screen',
    description: 'Overhead streaming screen with Bluetooth connectivity and high-fidelity sound.',
    icon: 'Tv',
    xPercent: 50,
    yPercent: 25
  },
  {
    id: 'cargo',
    name: 'XL Cargo Space',
    description: 'Deep rear compartment capable of holding 14-18 large bags comfortably.',
    icon: 'Briefcase',
    xPercent: 12,
    yPercent: 75
  },
  {
    id: 'climate',
    name: 'Multi-Zone Climate Control',
    description: 'Dual-zone passenger cabin heating and cooling with personal ventilation dials.',
    icon: 'ThermometerSnowflake',
    xPercent: 60,
    yPercent: 50
  },
  {
    id: 'power',
    name: 'USB & AC Power Outlets',
    description: 'Dedicated charge ports at every single seat row to keep laptops and phones fully powered.',
    icon: 'BatteryCharging',
    xPercent: 40,
    yPercent: 65
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Robert Jenkins',
    location: 'Houston, TX',
    rating: 5,
    date: '2026-05-12',
    tripType: 'Airport Transfer',
    comment: 'Exceptional service! We booked MTA Travels for a group of 10 arriving at JFK. The driver was waiting inside terminal with a sign, the van was absolutely spotless, and the ride was extremely quiet and comfortable. Highly recommend.'
  },
  {
    id: 't2',
    name: 'Melissa Thorne',
    location: 'Boston, MA',
    rating: 5,
    date: '2026-06-03',
    tripType: 'Local Charter',
    comment: 'Booked their premium van for my daughter\'s wedding shuttle. It was perfect. They did three back-to-back runs to get our guests safely from the hotel to the venue. Punctual, professional, and the leather seats felt luxurious!'
  },
  {
    id: 't3',
    name: 'David K.',
    location: 'New York, NY',
    rating: 5,
    date: '2026-06-18',
    tripType: 'Long-Distance',
    comment: 'We did a long-distance family trip of 300 miles. Driving with MTA was the best decision. Having continuous fast Wi-Fi and power outlets made the 5-hour drive fly by for the kids. Will definitely book again next season.'
  }
];

export const PRICING_RULES = {
  airport: {
    baseRate: 110,
    perMileRate: 2.80,
    luggageSurcharge: 5, // applied if luggage > 10
  },
  local: {
    hourlyRate: 85,
    minimumHours: 3,
  },
  distance: {
    baseRate: 150,
    perMileRate: 3.20,
    longDistanceThreshold: 100, // miles
    multiDayDiscount: 0.15, // 15% discount
  },
  capacity: {
    maxPassengers: 14,
    maxLuggage: 18
  }
};
