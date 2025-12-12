export type Role = 'Broker' | 'Builder' | 'Individual Owner';

export interface User {
  name: string;
  email: string;
  phone: string;
  role: Role;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  category: string; // Residential, Commercial, Industrial, Agricultural
  subCategory: string; // Flat, Villa, Office, etc.
  price: number;
  location: string; // City name for cards
  address: string; // Full street address
  city: string;
  zipCode?: string;
  area: number;
  areaUnit: string; // sqft, sqyrd, acre
  type: 'Sell' | 'Rent'; 
  
  // Conditional Attributes
  bhk?: number;
  bathrooms?: number;
  furnishing?: 'Unfurnished' | 'Semi-Furnished' | 'Fully Furnished';
  floor?: number;
  totalFloors?: number;
  
  amenities: string[];
  images: string[];
  ownerId: string;
  featured?: boolean;
  views?: number;
  date: string;
}

export interface Lead {
  id: string;
  propertyId: string;
  propertyTitle: string;
  userName: string;
  userPhone: string;
  status: 'New' | 'Contacted' | 'Closed';
  date: string;
  ownerId: string;
}

export type PageRoute = 
  | 'home' 
  | 'login' 
  | 'register' 
  | 'dashboard-broker' 
  | 'dashboard-builder' 
  | 'dashboard-user' 
  | 'add-property' 
  | 'properties' 
  | 'property-details' 
  | 'lead-dashboard'
  | 'top-brokers'
  | 'top-builders';