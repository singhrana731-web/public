import React, { useState, useEffect } from 'react';
import { Property, Lead, User } from '../types';
import { store } from '../store';
import { MOCK_PROPERTIES, CITIES, PROPERTY_FORM_DATA } from '../constants';
import { MapPin, Check, User as UserIcon, Send, Filter, Search, UploadCloud, Info } from 'lucide-react';

// --- Add Property ---
export const AddProperty: React.FC<{ user: User; onNavigate: (p:string)=>void }> = ({ user, onNavigate }) => {
  
  // Form State
  const [formData, setFormData] = useState<Partial<Property>>({
    title: '',
    description: '',
    category: 'Residential',
    subCategory: 'Flat/Apartment',
    type: 'Sell',
    price: 0,
    area: 0,
    areaUnit: 'sqft',
    address: '',
    city: 'Vapi',
    zipCode: '',
    amenities: [],
    // Conditionals
    bhk: 0,
    bathrooms: 0,
    furnishing: 'Unfurnished',
    floor: 0,
    totalFloors: 0
  });

  const [availableSubCats, setAvailableSubCats] = useState<string[]>([]);
  const [availableAmenities, setAvailableAmenities] = useState<string[]>([]);

  // Update Subcats and Amenities when Category changes
  useEffect(() => {
    const data = PROPERTY_FORM_DATA[formData.category || 'Residential'];
    setAvailableSubCats(data.subCategories);
    setAvailableAmenities(data.amenities);
    
    // Reset subCategory to first option of new category
    setFormData(prev => ({
      ...prev, 
      subCategory: data.subCategories[0],
      amenities: [] // Clear amenities on category change
    }));
  }, [formData.category]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAmenityToggle = (amenity: string) => {
    setFormData(prev => {
      const current = prev.amenities || [];
      if (current.includes(amenity)) {
        return { ...prev, amenities: current.filter(a => a !== amenity) };
      } else {
        return { ...prev, amenities: [...current, amenity] };
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newProp: Property = {
        ...formData as Property,
        id: Date.now().toString(),
        location: formData.city || 'Gujarat', // Short location for cards
        ownerId: user.email,
        images: ['https://picsum.photos/800/600?random=' + Math.floor(Math.random()*100)], // Mock image
        views: 0,
        featured: false,
        date: new Date().toLocaleDateString()
    };
    store.addProperty(newProp);
    onNavigate('dashboard-' + (user.role === 'Individual Owner' ? 'user' : user.role.toLowerCase()));
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">List Your Property</h1>
        <p className="text-gray-500 mt-2">Fill in the details below to post your property ad.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
        
        {/* Section 1: Basic Classification */}
        <div className="p-6 border-b bg-gray-50">
           <h2 className="text-lg font-semibold text-gray-800 mb-4">Property Classification</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">I want to</label>
                 <select name="type" value={formData.type} onChange={handleChange} className="w-full border-gray-300 rounded-md shadow-sm border p-2 focus:ring-indigo-500 focus:border-indigo-500">
                    <option value="Sell">Sell</option>
                    <option value="Rent">Rent / Lease</option>
                 </select>
              </div>
              <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Property Category</label>
                 <select name="category" value={formData.category} onChange={handleChange} className="w-full border-gray-300 rounded-md shadow-sm border p-2 focus:ring-indigo-500 focus:border-indigo-500">
                    {Object.keys(PROPERTY_FORM_DATA).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                 </select>
              </div>
              <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Sub-Category</label>
                 <select name="subCategory" value={formData.subCategory} onChange={handleChange} className="w-full border-gray-300 rounded-md shadow-sm border p-2 focus:ring-indigo-500 focus:border-indigo-500">
                    {availableSubCats.map(sub => <option key={sub} value={sub}>{sub}</option>)}
                 </select>
              </div>
           </div>
        </div>

        {/* Section 2: Location */}
        <div className="p-6 border-b">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Location Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Address</label>
                    <input type="text" name="address" required placeholder="House No, Building, Street Area" value={formData.address} onChange={handleChange} className="w-full border-gray-300 rounded-md shadow-sm border p-2" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                    <select name="city" value={formData.city} onChange={handleChange} className="w-full border-gray-300 rounded-md shadow-sm border p-2">
                        {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Pincode</label>
                    <input type="text" name="zipCode" placeholder="396195" value={formData.zipCode} onChange={handleChange} className="w-full border-gray-300 rounded-md shadow-sm border p-2" />
                </div>
            </div>
        </div>

        {/* Section 3: Property Specs */}
        <div className="p-6 border-b">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Property Specifications</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Total Price (₹)</label>
                    <input type="number" name="price" required min="0" value={formData.price} onChange={handleChange} className="w-full border-gray-300 rounded-md shadow-sm border p-2" />
                </div>
                <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">Carpet Area</label>
                     <div className="flex">
                        <input type="number" name="area" required min="0" value={formData.area} onChange={handleChange} className="w-full border-gray-300 rounded-l-md shadow-sm border p-2" />
                        <select name="areaUnit" value={formData.areaUnit} onChange={handleChange} className="border-gray-300 border-t border-b border-r rounded-r-md bg-gray-50 p-2 text-sm">
                            <option value="sqft">sq.ft</option>
                            <option value="sqyrd">sq.yrd</option>
                            <option value="acre">acre</option>
                            <option value="guntha">guntha</option>
                        </select>
                     </div>
                </div>
                
                {/* Conditional Fields based on Category */}
                {formData.category === 'Residential' && (
                    <>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Bedrooms (BHK)</label>
                            <select name="bhk" value={formData.bhk} onChange={handleChange as any} className="w-full border-gray-300 rounded-md shadow-sm border p-2">
                                <option value="1">1 BHK</option>
                                <option value="2">2 BHK</option>
                                <option value="3">3 BHK</option>
                                <option value="4">4 BHK</option>
                                <option value="5">5+ BHK</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Bathrooms</label>
                            <input type="number" name="bathrooms" min="0" value={formData.bathrooms} onChange={handleChange} className="w-full border-gray-300 rounded-md shadow-sm border p-2" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Furnishing Status</label>
                            <select name="furnishing" value={formData.furnishing} onChange={handleChange as any} className="w-full border-gray-300 rounded-md shadow-sm border p-2">
                                <option value="Unfurnished">Unfurnished</option>
                                <option value="Semi-Furnished">Semi-Furnished</option>
                                <option value="Fully Furnished">Fully Furnished</option>
                            </select>
                        </div>
                    </>
                )}
                
                {(formData.category === 'Commercial' || formData.category === 'Residential') && (
                     <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Floor No.</label>
                        <input type="number" name="floor" placeholder="e.g. 4" value={formData.floor} onChange={handleChange} className="w-full border-gray-300 rounded-md shadow-sm border p-2" />
                     </div>
                )}
            </div>
            
            <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-1">Ad Title</label>
                <input type="text" name="title" required placeholder="e.g. Spacious 2BHK Flat near Station" value={formData.title} onChange={handleChange} className="w-full border-gray-300 rounded-md shadow-sm border p-2" />
            </div>
            <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea name="description" rows={4} required placeholder="Describe property features, nearby landmarks, etc." value={formData.description} onChange={handleChange} className="w-full border-gray-300 rounded-md shadow-sm border p-2"></textarea>
            </div>
        </div>

        {/* Section 4: Amenities */}
        <div className="p-6 border-b">
             <h2 className="text-lg font-semibold text-gray-800 mb-4">Amenities & Features</h2>
             {availableAmenities.length > 0 ? (
                 <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {availableAmenities.map(amenity => (
                        <div key={amenity} className="flex items-center">
                            <input 
                                type="checkbox" 
                                id={`am-${amenity}`} 
                                checked={formData.amenities?.includes(amenity)}
                                onChange={() => handleAmenityToggle(amenity)}
                                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                            />
                            <label htmlFor={`am-${amenity}`} className="ml-2 text-sm text-gray-700 cursor-pointer">{amenity}</label>
                        </div>
                    ))}
                 </div>
             ) : (
                 <p className="text-sm text-gray-500 italic">No specific amenities for this category.</p>
             )}
        </div>

        {/* Section 5: Photos */}
        <div className="p-6 border-b">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Property Images</h2>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center text-gray-500 hover:bg-gray-50 transition cursor-pointer">
                <UploadCloud className="h-12 w-12 text-gray-400 mb-2"/>
                <p className="font-medium">Click to upload images</p>
                <p className="text-xs mt-1">PNG, JPG up to 10MB (Frontend Mock)</p>
            </div>
        </div>

        {/* Submit */}
        <div className="p-6 bg-gray-50 flex justify-end">
            <button type="button" onClick={() => onNavigate('home')} className="mr-4 px-6 py-3 border border-gray-300 rounded-md text-gray-700 font-medium hover:bg-gray-100">Cancel</button>
            <button type="submit" className="px-8 py-3 bg-indigo-600 text-white rounded-md font-bold hover:bg-indigo-700 shadow-lg transition transform hover:-translate-y-0.5">Post Property</button>
        </div>

      </form>
    </div>
  );
};

// --- Properties List ---
export const PropertiesList: React.FC<{ onSelect: (id: string) => void }> = ({ onSelect }) => {
    const [filter, setFilter] = useState('');
    const allProps = store.getProperties();
    const filtered = allProps.filter(p => p.title.toLowerCase().includes(filter.toLowerCase()) || p.location.toLowerCase().includes(filter.toLowerCase()));

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <h1 className="text-2xl font-bold">All Properties</h1>
                <div className="flex w-full md:w-auto gap-2">
                    <div className="relative flex-grow">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5"/>
                        <input 
                            type="text" 
                            placeholder="Search by title or city..." 
                            className="pl-10 pr-4 py-2 border rounded-lg w-full md:w-80"
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                        />
                    </div>
                    <button className="flex items-center px-4 py-2 border rounded-lg hover:bg-gray-50">
                        <Filter className="h-5 w-5 mr-2" /> Filter
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map(prop => (
                    <div key={prop.id} className="bg-white rounded-lg shadow border overflow-hidden hover:shadow-lg transition cursor-pointer" onClick={() => onSelect(prop.id)}>
                        <img src={prop.images[0]} alt={prop.title} className="w-full h-56 object-cover"/>
                        <div className="p-4">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-bold text-lg truncate flex-1 mr-2">{prop.title}</h3>
                                <span className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded font-medium">{prop.subCategory || prop.category}</span>
                            </div>
                            <p className="text-gray-500 text-sm mb-3 flex items-center"><MapPin className="h-4 w-4 mr-1"/> {prop.location}</p>
                            <div className="flex justify-between items-end mt-4">
                                <span className="text-xl font-bold text-indigo-600">₹ {(prop.price / 100000).toFixed(2)} L</span>
                                <span className="text-sm text-gray-500">{prop.area} {prop.areaUnit}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {filtered.length === 0 && <p className="text-center text-gray-500 mt-12">No properties found matching your search.</p>}
        </div>
    );
};

// --- Property Details ---
export const PropertyDetails: React.FC<{ id: string; user: User | null }> = ({ id, user }) => {
    const property = store.getProperty(id);
    const [inquirySent, setInquirySent] = useState(false);

    if (!property) return <div className="p-8 text-center">Property not found</div>;

    const handleInquiry = (e: React.FormEvent) => {
        e.preventDefault();
        const lead: Lead = {
            id: Date.now().toString(),
            propertyId: property.id,
            propertyTitle: property.title,
            ownerId: property.ownerId,
            userName: user?.name || 'Guest User',
            userPhone: user?.phone || '9999999999',
            status: 'New',
            date: new Date().toLocaleDateString()
        };
        store.addLead(lead);
        setInquirySent(true);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-8">
                    <img src={property.images[0]} alt={property.title} className="w-full h-[300px] md:h-[400px] object-cover rounded-xl shadow-md"/>
                    
                    <div className="bg-white p-6 rounded-xl shadow-sm border">
                        <div className="flex flex-col md:flex-row justify-between items-start mb-4">
                            <div className="mb-4 md:mb-0">
                                <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-800 text-xs font-bold rounded-full mb-2">{property.subCategory || property.category} • {property.type}</span>
                                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{property.title}</h1>
                                <p className="text-gray-500 flex items-center mt-2"><MapPin className="h-5 w-5 mr-1"/> {property.address}, {property.city} {property.zipCode}</p>
                            </div>
                            <div className="text-left md:text-right">
                                <p className="text-3xl font-bold text-indigo-600">₹ {(property.price/100000).toFixed(2)} L</p>
                                <p className="text-gray-500 text-sm">{Math.round(property.price / property.area)} / {property.areaUnit}</p>
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-b py-6 my-6">
                            <div className="text-center p-2">
                                <span className="block text-gray-500 text-xs uppercase">Area</span>
                                <span className="font-bold text-lg">{property.area} {property.areaUnit}</span>
                            </div>
                            {property.bhk && (
                                <div className="text-center border-l p-2">
                                    <span className="block text-gray-500 text-xs uppercase">Config</span>
                                    <span className="font-bold text-lg">{property.bhk} BHK</span>
                                </div>
                            )}
                            {property.furnishing && (
                                <div className="text-center border-l p-2">
                                    <span className="block text-gray-500 text-xs uppercase">Furnishing</span>
                                    <span className="font-bold text-lg">{property.furnishing.replace(' Furnished', '')}</span>
                                </div>
                            )}
                            <div className="text-center border-l p-2">
                                <span className="block text-gray-500 text-xs uppercase">Posted</span>
                                <span className="font-bold text-lg">{property.date || 'Today'}</span>
                            </div>
                        </div>

                        <h3 className="text-xl font-bold mb-3">About Property</h3>
                        <p className="text-gray-600 leading-relaxed mb-6 whitespace-pre-line">{property.description}</p>

                        <h3 className="text-xl font-bold mb-3">Amenities</h3>
                        <div className="flex flex-wrap gap-3">
                            {property.amenities.map(a => (
                                <span key={a} className="px-3 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm text-gray-700 flex items-center shadow-sm">
                                    <Check className="h-4 w-4 mr-2 text-green-500"/> {a}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sidebar Inquiry */}
                <div className="lg:col-span-1">
                    <div className="bg-white p-6 rounded-xl shadow-lg border sticky top-24">
                        <h3 className="text-xl font-bold mb-4">Contact Owner</h3>
                        <div className="mb-6 flex items-center p-3 bg-gray-50 rounded-lg">
                            <div className="bg-indigo-100 p-2 rounded-full mr-3">
                                <UserIcon className="h-5 w-5 text-indigo-600"/>
                            </div>
                            <div>
                                <p className="text-sm font-bold text-gray-900">Property Owner</p>
                                <p className="text-xs text-gray-500">+91 98***** (Hidden)</p>
                            </div>
                        </div>

                        {inquirySent ? (
                            <div className="bg-green-50 p-4 rounded-lg text-green-800 text-center">
                                <Check className="h-8 w-8 mx-auto mb-2"/>
                                <p className="font-bold">Inquiry Sent!</p>
                                <p className="text-sm mt-1">The owner has received your contact details.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleInquiry} className="space-y-4">
                                <div>
                                    <label className="block text-xs font-medium text-gray-500 mb-1">Your Name</label>
                                    <input type="text" required className="w-full border-gray-300 rounded-md shadow-sm border p-2 text-sm" defaultValue={user?.name} />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-gray-500 mb-1">Email</label>
                                    <input type="email" required className="w-full border-gray-300 rounded-md shadow-sm border p-2 text-sm" defaultValue={user?.email} />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-gray-500 mb-1">Phone</label>
                                    <input type="tel" required className="w-full border-gray-300 rounded-md shadow-sm border p-2 text-sm" defaultValue={user?.phone} />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-gray-500 mb-1">Message</label>
                                    <textarea className="w-full border-gray-300 rounded-md shadow-sm border p-2 text-sm" rows={3} defaultValue="I'm interested in this property. Please contact me."></textarea>
                                </div>
                                <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 flex justify-center items-center transition">
                                    <Send className="h-4 w-4 mr-2"/> Send Inquiry
                                </button>
                                <p className="text-xs text-center text-gray-400 mt-2">By clicking send, you agree to our Terms.</p>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};