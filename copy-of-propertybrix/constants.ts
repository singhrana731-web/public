import { Property, Lead } from './types';

export const CITIES = ['Vapi', 'Silvassa', 'Umbergaon', 'Bhilad', 'Surat', 'Ahmedabad', 'Valsad', 'Daman'];

export const HOME_CATEGORIES = [
  { name: 'Flat', icon: 'Building' },
  { name: 'Villa', icon: 'Home' },
  { name: 'Plot', icon: 'Map' },
  { name: 'Shop', icon: 'Store' },
  { name: 'Office', icon: 'Briefcase' },
  { name: 'Warehouse', icon: 'Warehouse' },
  { name: 'Shed', icon: 'Factory' },
  { name: 'Co-working', icon: 'Users' },
  { name: 'Farm House', icon: 'TreePine' }
];

export const CATEGORIES = ['Residential', 'Commercial', 'Industrial', 'Agricultural', 'Co-Working'];

// Structured Data for the Form
export const PROPERTY_FORM_DATA: Record<string, { subCategories: string[]; amenities: string[] }> = {
  'Residential': {
    subCategories: ['Flat/Apartment', 'Villa/Bungalow', 'Row House', 'Farm House', 'Residential Plot', 'Penthouse'],
    amenities: [
      'Swimming Pool', 'Gym', 'Club House', 'Garden/Park', 'Kids Play Area', 
      '24x7 Security', 'CCTV Camera', 'Power Backup', 'Lift', 'Car Parking', 
      'Gas Pipeline', 'Vastu Compliant', 'Intercom', 'Temple'
    ]
  },
  'Commercial': {
    subCategories: ['Office Space', 'Shop/Showroom', 'Commercial Plot', 'Warehouse/Godown', 'Hotel/Guest House'],
    amenities: [
      'Power Backup', 'Central AC', 'Lift', 'CCTV', 'Fire Safety', 
      'Visitor Parking', 'Cafeteria', 'Conference Room', 'WiFi Connectivity', 
      'Main Road Facing', 'Water Storage', 'Washroom'
    ]
  },
  'Industrial': {
    subCategories: ['Industrial Shed', 'Factory', 'Industrial Plot', 'Cold Storage'],
    amenities: [
      'High Power Connection (3-Phase)', 'Water Connection', 'Truck/Container Access', 
      'Crane Facility', 'Fire Safety', 'Staff Quarters', 'Weighbridge', 
      'Effluent Treatment Plant', 'Loading Docks'
    ]
  },
  'Co-Working': {
    subCategories: ['Private Cabin', 'Hot Desk', 'Meeting Room'],
    amenities: [
      'High Speed WiFi', 'AC', 'Printer/Scanner', 'Reception', 'Tea/Coffee', 
      'Conference Room', 'Housekeeping', 'Lounge Area'
    ]
  },
  'Agricultural': {
    subCategories: ['Agricultural Land', 'Farm Land'],
    amenities: [
      'Water Well/Borewell', 'Electricity', 'Fencing', 'Road Access', 'Irrigation System'
    ]
  }
};

export const MOCK_PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Luxury 3BHK Apartment in Vapi',
    description: 'A beautiful sea-facing apartment with modern amenities.',
    category: 'Residential',
    subCategory: 'Flat/Apartment',
    price: 4500000,
    location: 'Vapi',
    address: 'Near Gunjan Circle, Vapi',
    city: 'Vapi',
    area: 1500,
    areaUnit: 'sqft',
    type: 'Sell',
    bhk: 3,
    furnishing: 'Semi-Furnished',
    amenities: ['Swimming Pool', 'Gym', 'Parking', 'Security'],
    images: ['https://picsum.photos/800/600?random=1', 'https://picsum.photos/800/600?random=2'],
    ownerId: 'broker@test.com',
    featured: true,
    views: 120,
    date: '2023-10-15'
  },
  {
    id: '2',
    title: 'Commercial Office Space in Surat',
    description: 'Prime location office space near textile market.',
    category: 'Commercial',
    subCategory: 'Office Space',
    price: 8500000,
    location: 'Surat',
    address: 'Ring Road, Surat',
    city: 'Surat',
    area: 2000,
    areaUnit: 'sqft',
    type: 'Sell',
    furnishing: 'Fully Furnished',
    amenities: ['Power Backup', 'Lift', 'CCTV'],
    images: ['https://picsum.photos/800/600?random=3'],
    ownerId: 'builder@test.com',
    featured: true,
    views: 85,
    date: '2023-10-20'
  },
  {
    id: '3',
    title: 'Industrial Shed in Bhilad',
    description: 'Ready to move industrial shed with 50HP power.',
    category: 'Industrial',
    subCategory: 'Industrial Shed',
    price: 12500000,
    location: 'Bhilad',
    address: 'GIDC Phase 3, Bhilad',
    city: 'Bhilad',
    area: 5000,
    areaUnit: 'sqft',
    type: 'Sell',
    amenities: ['High Power Connection', 'Truck Access'],
    images: ['https://picsum.photos/800/600?random=4'],
    ownerId: 'broker@test.com',
    featured: true,
    views: 45,
    date: '2023-10-25'
  }
];

export const MOCK_LEADS: Lead[] = [
  {
    id: '101',
    propertyId: '1',
    propertyTitle: 'Luxury 3BHK Apartment in Vapi',
    userName: 'Rajesh Kumar',
    userPhone: '9898012345',
    status: 'New',
    date: '2023-10-26',
    ownerId: 'broker@test.com'
  },
  {
    id: '102',
    propertyId: '1',
    propertyTitle: 'Luxury 3BHK Apartment in Vapi',
    userName: 'Sneha Gupta',
    userPhone: '9876500001',
    status: 'Contacted',
    date: '2023-10-25',
    ownerId: 'broker@test.com'
  },
  {
    id: '103',
    propertyId: '2',
    propertyTitle: 'Commercial Office Space in Surat',
    userName: 'Vikram Singh',
    userPhone: '9900990099',
    status: 'New',
    date: '2023-10-27',
    ownerId: 'builder@test.com'
  },
  {
    id: '104',
    propertyId: '2',
    propertyTitle: 'Commercial Office Space in Surat',
    userName: 'Anjali Desai',
    userPhone: '8877665544',
    status: 'Closed',
    date: '2023-10-20',
    ownerId: 'builder@test.com'
  },
  {
    id: '105',
    propertyId: '3',
    propertyTitle: 'Industrial Shed in Bhilad',
    userName: 'Manish Mehta',
    userPhone: '7766554433',
    status: 'New',
    date: '2023-10-28',
    ownerId: 'broker@test.com'
  }
];

export const MOCK_TOP_BROKERS = [
  { id: 1, name: 'Rahul Sharma', city: 'Vapi', rating: 4.8, deals: 120, image: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { id: 2, name: 'Priya Patel', city: 'Surat', rating: 4.9, deals: 200, image: 'https://randomuser.me/api/portraits/women/44.jpg' },
  { id: 3, name: 'Amit Verma', city: 'Silvassa', rating: 4.7, deals: 95, image: 'https://randomuser.me/api/portraits/men/65.jpg' },
];

export const MOCK_TOP_BUILDERS = [
  { id: 1, name: 'Shreeji Group', city: 'Vapi', projects: 12, image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=150&q=80' },
  { id: 2, name: 'Rajhans Builders', city: 'Surat', projects: 25, image: 'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=150&q=80' },
  { id: 3, name: 'Greenfield Devs', city: 'Ahmedabad', projects: 8, image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=150&q=80' },
];