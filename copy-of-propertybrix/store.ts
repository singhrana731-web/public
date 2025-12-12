import { User, Property, Lead, Role } from './types';
import { MOCK_PROPERTIES, MOCK_LEADS } from './constants';

const KEYS = {
  USER: 'propertybrix_user',
  PROPERTIES: 'propertybrix_properties',
  LEADS: 'propertybrix_leads',
};

// Initialize properties if empty
if (!localStorage.getItem(KEYS.PROPERTIES)) {
  localStorage.setItem(KEYS.PROPERTIES, JSON.stringify(MOCK_PROPERTIES));
}

// Initialize leads if empty
if (!localStorage.getItem(KEYS.LEADS)) {
  localStorage.setItem(KEYS.LEADS, JSON.stringify(MOCK_LEADS));
}

export const store = {
  // User Auth
  login: (email: string, role: Role): User => {
    // Mock login - accepts any email, just binds the role for redirection logic
    const user: User = {
      name: email.split('@')[0],
      email,
      phone: '9876543210',
      role
    };
    localStorage.setItem(KEYS.USER, JSON.stringify(user));
    return user;
  },

  register: (data: User): User => {
    localStorage.setItem(KEYS.USER, JSON.stringify(data));
    return data;
  },

  getCurrentUser: (): User | null => {
    const u = localStorage.getItem(KEYS.USER);
    return u ? JSON.parse(u) : null;
  },

  logout: () => {
    localStorage.removeItem(KEYS.USER);
  },

  // Properties
  getProperties: (): Property[] => {
    const p = localStorage.getItem(KEYS.PROPERTIES);
    return p ? JSON.parse(p) : [];
  },

  getProperty: (id: string): Property | undefined => {
    const props = store.getProperties();
    return props.find(p => p.id === id);
  },

  addProperty: (property: Property) => {
    const props = store.getProperties();
    props.unshift(property);
    localStorage.setItem(KEYS.PROPERTIES, JSON.stringify(props));
  },

  // Leads
  getLeads: (userEmail?: string): Lead[] => {
    const l = localStorage.getItem(KEYS.LEADS);
    const leads: Lead[] = l ? JSON.parse(l) : [];
    if (userEmail) {
        return leads.filter(lead => lead.ownerId === userEmail);
    }
    return leads;
  },

  addLead: (lead: Lead) => {
    const leads = store.getLeads();
    leads.unshift(lead);
    localStorage.setItem(KEYS.LEADS, JSON.stringify(leads));
  },

  updateLeadStatus: (id: string, status: Lead['status']) => {
    const leads = store.getLeads();
    const idx = leads.findIndex(l => l.id === id);
    if (idx !== -1) {
      leads[idx].status = status;
      localStorage.setItem(KEYS.LEADS, JSON.stringify(leads));
    }
  }
};