import React, { useState } from 'react';
import { Menu, X, Building, Phone, LogOut, PlusCircle, LayoutDashboard, User, List, BarChart, Facebook, Twitter, Instagram, Linkedin, Mail, Users, Award } from 'lucide-react';
import { store } from '../store';
import { User as UserType } from '../types';

interface NavProps {
  onNavigate: (path: string) => void;
  currentUser: UserType | null;
}

export const Navbar: React.FC<NavProps> = ({ onNavigate, currentUser }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    store.logout();
    onNavigate('home');
    setIsOpen(false);
  };

  const getDashboardLink = () => {
    if (!currentUser) return 'login';
    if (currentUser.role === 'Broker') return 'dashboard-broker';
    if (currentUser.role === 'Builder') return 'dashboard-builder';
    return 'dashboard-user';
  };

  const getMobileDashboardLinks = () => {
    if (!currentUser) return [];
    const role = currentUser.role;
    const links = [
        { name: 'Dashboard', icon: LayoutDashboard, path: getDashboardLink() },
        { name: 'My Leads', icon: User, path: 'lead-dashboard' }
    ];

    if (role === 'Broker') {
        links.push({ name: 'My Properties', icon: List, path: 'properties?filter=my' });
        links.push({ name: 'Upload Property', icon: PlusCircle, path: 'add-property' });
    } else if (role === 'Builder') {
        links.push({ name: 'Add Project', icon: PlusCircle, path: 'add-property' });
    } else {
        links.push({ name: 'My Listings', icon: List, path: 'properties?filter=my' });
        links.push({ name: 'Sell Property', icon: PlusCircle, path: 'add-property' });
    }
    return links;
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <Building className="h-8 w-8 text-indigo-600" />
            <span className="ml-2 text-2xl font-bold text-gray-800 tracking-tight">PropertyBrix</span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-6">
            <button onClick={() => onNavigate('home')} className="text-gray-600 hover:text-indigo-600 font-medium">Home</button>
            <button onClick={() => onNavigate('properties')} className="text-gray-600 hover:text-indigo-600 font-medium">Buy</button>
            <button onClick={() => onNavigate('properties')} className="text-gray-600 hover:text-indigo-600 font-medium">Rent</button>
            <button onClick={() => onNavigate('properties')} className="text-gray-600 hover:text-indigo-600 font-medium">Commercial</button>
            
            <div className="h-6 w-px bg-gray-300 mx-2"></div>

            <button onClick={() => onNavigate('top-brokers')} className="text-gray-600 hover:text-indigo-600 font-medium flex items-center">
               <Users className="h-4 w-4 mr-1"/> Top Brokers
            </button>
            <button onClick={() => onNavigate('top-builders')} className="text-gray-600 hover:text-indigo-600 font-medium flex items-center">
               <Award className="h-4 w-4 mr-1"/> Top Builders
            </button>
            
            <button 
              onClick={() => onNavigate(currentUser ? 'add-property' : 'login')}
              className="ml-4 bg-indigo-600 text-white px-5 py-2 rounded-full hover:bg-indigo-700 transition font-semibold shadow-md flex items-center transform hover:scale-105"
            >
              List Property <span className="ml-1 bg-yellow-400 text-xs text-indigo-900 px-1 rounded font-bold">FREE</span>
            </button>

            {currentUser ? (
              <div className="flex items-center space-x-4 border-l pl-4 ml-4">
                <button onClick={() => onNavigate(getDashboardLink())} className="text-gray-700 font-semibold hover:text-indigo-600 flex items-center">
                  <User className="h-4 w-4 mr-1"/> {currentUser.name.split(' ')[0]}
                </button>
                <button onClick={handleLogout} className="text-gray-500 hover:text-red-500" title="Logout">
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4 border-l pl-4 ml-4">
                 <button onClick={() => onNavigate('login')} className="text-gray-600 hover:text-indigo-600 font-medium">Login</button>
                 <button onClick={() => onNavigate('register')} className="text-gray-600 hover:text-indigo-600 font-medium">Register</button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-gray-900">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t absolute w-full shadow-xl z-50 max-h-[90vh] overflow-y-auto">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <button onClick={() => { onNavigate('home'); setIsOpen(false); }} className="block w-full text-left py-2 text-base font-medium text-gray-700 border-b">Home</button>
            <button onClick={() => { onNavigate('properties'); setIsOpen(false); }} className="block w-full text-left py-2 text-base font-medium text-gray-700 border-b">Buy</button>
            <button onClick={() => { onNavigate('properties'); setIsOpen(false); }} className="block w-full text-left py-2 text-base font-medium text-gray-700 border-b">Rent</button>
            <button onClick={() => { onNavigate('properties'); setIsOpen(false); }} className="block w-full text-left py-2 text-base font-medium text-gray-700 border-b">Commercial</button>
            
            <button onClick={() => { onNavigate('top-brokers'); setIsOpen(false); }} className="block w-full text-left py-2 text-base font-medium text-gray-700 border-b flex items-center"><Users className="h-4 w-4 mr-2"/> Top Brokers</button>
            <button onClick={() => { onNavigate('top-builders'); setIsOpen(false); }} className="block w-full text-left py-2 text-base font-medium text-gray-700 border-b flex items-center"><Award className="h-4 w-4 mr-2"/> Top Builders</button>
            
            <button 
              onClick={() => { onNavigate(currentUser ? 'add-property' : 'login'); setIsOpen(false); }} 
              className="block w-full text-center py-3 mt-4 text-base font-bold bg-indigo-600 text-white rounded-lg shadow"
            >
              List Property
            </button>

            <div className="mt-4 pt-4 border-t">
                {currentUser ? (
                    <div className="space-y-3">
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">My Account</p>
                        {getMobileDashboardLinks().map((link, idx) => (
                             <button 
                                key={idx} 
                                onClick={() => { onNavigate(link.path); setIsOpen(false); }} 
                                className="w-full flex items-center py-2 text-gray-700 hover:text-indigo-600 font-medium"
                             >
                                <link.icon className="h-5 w-5 mr-3 text-gray-400"/> {link.name}
                             </button>
                        ))}
                        <button onClick={handleLogout} className="w-full flex items-center py-2 text-red-500 font-medium">
                            <LogOut className="h-5 w-5 mr-3"/> Logout
                        </button>
                    </div>
                ) : (
                    <div className="flex flex-col space-y-3">
                        <button onClick={() => { onNavigate('login'); setIsOpen(false); }} className="text-gray-600 font-medium text-left">Login</button>
                        <button onClick={() => { onNavigate('register'); setIsOpen(false); }} className="text-gray-600 font-medium text-left">Register</button>
                    </div>
                )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export const Footer: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center">
               <Building className="h-8 w-8 text-indigo-400" />
               <span className="ml-2 text-2xl font-bold">PropertyBrix</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              India's fastest growing real estate network. We connect buyers, sellers, and brokers with transparency and trust.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 border-b-2 border-indigo-500 inline-block pb-1">Company</h3>
            <ul className="space-y-3 text-gray-400">
              <li><button onClick={() => onNavigate('home')} className="hover:text-indigo-400 transition">About Us</button></li>
              <li><button onClick={() => onNavigate('home')} className="hover:text-indigo-400 transition">Careers</button></li>
              <li><button onClick={() => onNavigate('home')} className="hover:text-indigo-400 transition">Contact Us</button></li>
              <li><button onClick={() => onNavigate('home')} className="hover:text-indigo-400 transition">Blog</button></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 border-b-2 border-indigo-500 inline-block pb-1">Legal</h3>
            <ul className="space-y-3 text-gray-400">
              <li><button className="hover:text-indigo-400 transition">Terms & Conditions</button></li>
              <li><button className="hover:text-indigo-400 transition">Privacy Policy</button></li>
              <li><button className="hover:text-indigo-400 transition">Refund Policy</button></li>
              <li><button className="hover:text-indigo-400 transition">Disclaimer</button></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 border-b-2 border-indigo-500 inline-block pb-1">Get in Touch</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start">
                  <span className="bg-gray-800 p-1 rounded mr-3"><Building className="h-4 w-4"/></span> 
                  <span>101, Tech Park, Vapi, Gujarat 396195</span>
              </li>
              <li className="flex items-center">
                  <span className="bg-gray-800 p-1 rounded mr-3"><Phone className="h-4 w-4"/></span> 
                  <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center">
                  <span className="bg-gray-800 p-1 rounded mr-3"><Mail className="h-4 w-4"/></span> 
                  <span>hello@propertybrix.com</span>
              </li>
            </ul>
            <div className="mt-6 flex space-x-3">
               <div className="p-2 bg-gray-800 rounded-full hover:bg-blue-600 transition cursor-pointer"><Facebook className="h-4 w-4"/></div>
               <div className="p-2 bg-gray-800 rounded-full hover:bg-blue-400 transition cursor-pointer"><Twitter className="h-4 w-4"/></div>
               <div className="p-2 bg-gray-800 rounded-full hover:bg-pink-600 transition cursor-pointer"><Instagram className="h-4 w-4"/></div>
               <div className="p-2 bg-gray-800 rounded-full hover:bg-blue-700 transition cursor-pointer"><Linkedin className="h-4 w-4"/></div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; 2025 PropertyBrix. All rights reserved.</p>
          <div className="mt-4 md:mt-0 space-x-6">
             <span>Made with ❤️ in India</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const DashboardSidebar: React.FC<{ 
  user: UserType; 
  activePage: string; 
  onNavigate: (path: string) => void;
}> = ({ user, activePage, onNavigate }) => {
  const getLinks = () => {
    const common = [
      { name: 'Dashboard', icon: LayoutDashboard, path: `dashboard-${user.role === 'Individual Owner' ? 'user' : user.role.toLowerCase()}` },
      { name: 'My Leads', icon: User, path: 'lead-dashboard' },
    ];
    
    if (user.role === 'Broker') {
      return [...common, { name: 'My Properties', icon: List, path: 'properties?filter=my' }, { name: 'Upload Property', icon: PlusCircle, path: 'add-property' }];
    } else if (user.role === 'Builder') {
      return [...common, { name: 'Analytics', icon: BarChart, path: 'dashboard-builder' }, { name: 'Add Project', icon: PlusCircle, path: 'add-property' }];
    } else {
      return [...common, { name: 'My Listings', icon: List, path: 'properties?filter=my' }, { name: 'Sell Property', icon: PlusCircle, path: 'add-property' }];
    }
  };

  return (
    <div className="w-64 bg-white h-screen shadow-lg hidden md:block fixed left-0 top-16 border-r z-40">
      <div className="p-6">
        <h2 className="text-lg font-bold text-gray-800 mb-1">Welcome,</h2>
        <p className="text-sm text-gray-500 truncate">{user.name}</p>
        <span className="inline-block px-2 py-1 text-xs bg-indigo-100 text-indigo-800 rounded mt-2">{user.role}</span>
      </div>
      <nav className="mt-2">
        {getLinks().map((link, idx) => (
          <button
            key={idx}
            onClick={() => onNavigate(link.path)}
            className={`w-full flex items-center px-6 py-3 text-sm font-medium transition-colors ${
              activePage.startsWith(link.path) 
                ? 'bg-indigo-50 text-indigo-700 border-r-4 border-indigo-700' 
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <link.icon className="h-5 w-5 mr-3" />
            {link.name}
          </button>
        ))}
        <button
          onClick={() => { store.logout(); onNavigate('home'); }}
          className="w-full flex items-center px-6 py-3 text-sm font-medium text-red-600 hover:bg-red-50 mt-auto"
        >
          <LogOut className="h-5 w-5 mr-3" />
          Logout
        </button>
      </nav>
    </div>
  );
};