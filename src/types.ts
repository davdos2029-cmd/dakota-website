export type PropertyType = 
  | 'residential' 
  | 'farm_ranch' 
  | 'lake_recreational' 
  | 'commercial' 
  | 'land' 
  | 'multi_family';

export type PropertyStatus = 
  | 'active' 
  | 'pending' 
  | 'new' 
  | 'price_reduced' 
  | 'auction' 
  | 'sold';

export interface PropertyListing {
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  address: string;
  city: string;
  state: 'ND' | 'SD' | 'MN';
  zip: string;
  neighborhood?: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  lotAcres?: number;
  propertyType: PropertyType;
  status: PropertyStatus;
  yearBuilt: number;
  mlsNumber: string;
  annualTaxes: number;
  hoaFee?: number;
  description: string;
  features: string[];
  images: string[];
  agentId: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  featured?: boolean;
  virtualTourUrl?: string;
  openHouse?: {
    date: string;
    time: string;
  };
  auctionDetails?: {
    auctionDate: string;
    auctionTime: string;
    location: string;
    startingBid?: number;
    bidUrl?: string;
  };
}

export interface Agent {
  id: string;
  name: string;
  title: string;
  role: string;
  licenses: string[]; // e.g. ["ND", "MN", "SD"]
  phone: string;
  email: string;
  image: string;
  bio: string;
  specialties: string[];
  office: string;
  experienceYears: number;
  featured?: boolean;
  activeListingsCount?: number;
}

export interface Community {
  id: string;
  name: string;
  state: string;
  tagline: string;
  description: string;
  medianHomePrice: string;
  avgDaysOnMarket: number;
  population: string;
  image: string;
  highlights: string[];
  lifestyle: string;
  schoolRating: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  location: string;
  propertyType: string;
  quote: string;
  rating: number;
  agentName?: string;
  date: string;
}

export interface SearchFilters {
  query: string;
  city: string;
  state: string;
  propertyType: string;
  minPrice: number;
  maxPrice: number;
  bedrooms: string;
  bathrooms: string;
  status: string;
  minSqft: number;
  sortBy: 'price_asc' | 'price_desc' | 'newest' | 'sqft_desc';
}

export type PageView = 
  | 'home' 
  | 'listings' 
  | 'buy' 
  | 'sell' 
  | 'about' 
  | 'agents' 
  | 'auctions' 
  | 'communities' 
  | 'contact';
