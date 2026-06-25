export interface Booking {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  tripType: 'airport' | 'local' | 'distance';
  pickupAddress: string;
  dropoffAddress: string;
  airportName?: string;
  flightNumber?: string;
  pickupDate: string;
  pickupTime: string;
  passengerCount: number;
  luggageCount: number;
  specialRequests: string[];
  estimatedDistance?: number; // in miles
  estimatedDuration?: number; // in hours
  estimatedPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface ServiceDetail {
  id: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  imageUrl: string;
  basePrice: number;
  pricePerUnit: string;
}

export interface VanFeature {
  id: string;
  name: string;
  description: string;
  icon: string;
  xPercent: number; // For interactive visual hotspot mapping
  yPercent: number;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  date: string;
  tripType: string;
  comment: string;
}
