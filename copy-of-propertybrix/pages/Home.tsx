import React from 'react';
import { 
  Search, ArrowRight, Star, TrendingUp, Percent, Calculator, MapPin, 
  Building2, Home as HomeIcon, Warehouse, Briefcase, Zap, Target, 
  Users, Award, ArrowUpRight, CheckCircle2, Factory, Store, Map, TreePine, Phone
} from 'lucide-react';
import { MOCK_PROPERTIES, CATEGORIES, CITIES, HOME_CATEGORIES, MOCK_TOP_BROKERS, MOCK_TOP_BUILDERS } from '../constants';

interface HomeProps {
  onNavigate: (path: string) => void;
  onSelectProperty: (id: string) => void;
}

// Map string icon names to Lucide components
const IconMap: Record<string, any> = {
  Building: Building2,
  Home: HomeIcon,
  Map: Map,
  Store: Store,
  Briefcase: Briefcase,
  Warehouse: Warehouse,
  Factory: Factory,
  Users: Users,
  TreePine: TreePine
};

export const Home: React.FC<HomeProps> = ({ onNavigate, onSelectProperty }) => {
  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      
      {/* 🟦 Section 2: Hero Banner */}
      <section className="relative min-h-[600px] py-20 bg-cover bg-center flex items-center justify-center" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80")' }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/40"></div>
        <div className="relative z-10 w-full max-w-5xl px-4 flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tight drop-shadow-md">
            Find Your Perfect Property
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl font-light">
            Buy, Rent, Invest — Smart Real Estate Solutions for Everyone
          </p>
          
          {/* Search Bar */}
          <div className="w-full bg-white p-4 rounded-xl shadow-2xl grid grid-cols-1 md:grid-cols-10 gap-3">
             <div className="md:col-span-3 border-b md:border-b-0 md:border-r border-gray-200 px-2 pb-2 md:pb-0">
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1 text-left ml-1">Location</label>
                <div className="flex items-center">
                   <MapPin className="h-5 w-5 text-indigo-500 mr-2" />
                   <select className="w-full outline-none bg-transparent text-gray-800 font-medium cursor-pointer">
                      <option value="">Select City</option>
                      {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                   </select>
                </div>
             </div>
             <div className="md:col-span-3 border-b md:border-b-0 md:border-r border-gray-200 px-2 pb-2 md:pb-0">
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1 text-left ml-1">Category</label>
                <div className="flex items-center">
                   <HomeIcon className="h-5 w-5 text-indigo-500 mr-2" />
                   <select className="w-full outline-none bg-transparent text-gray-800 font-medium cursor-pointer">
                      <option value="">Property Type</option>
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                   </select>
                </div>
             </div>
             <div className="md:col-span-3 px-2 pb-2 md:pb-0">
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1 text-left ml-1">Budget</label>
                <div className="flex items-center">
                   <span className="text-indigo-500 font-bold mr-2 text-lg">₹</span>
                   <select className="w-full outline-none bg-transparent text-gray-800 font-medium cursor-pointer">
                      <option value="">Max Budget</option>
                      <option value="2000000">Under 20L</option>
                      <option value="5000000">20L - 50L</option>
                      <option value="10000000">50L - 1Cr</option>
                      <option value="50000000">1Cr+</option>
                   </select>
                </div>
             </div>
             <div className="md:col-span-1">
                <button 
                  onClick={() => onNavigate('properties')}
                  className="w-full h-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg flex items-center justify-center transition shadow-md py-3 md:py-0"
                >
                  <Search className="h-6 w-6" />
                </button>
             </div>
          </div>
        </div>
      </section>

      {/* 🟥 Section 3: Suggested by PropertyBrix (Featured Properties) */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-10">
              <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Premium Listings</span>
              <h2 className="text-3xl font-bold text-gray-900 mt-2">Suggested by PropertyBrix</h2>
              <p className="text-gray-500 mt-2">Handpicked properties for you</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {MOCK_PROPERTIES.slice(0, 3).map((prop, idx) => (
                  <div key={idx} className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition border border-gray-100 overflow-hidden group flex flex-col h-full transform hover:-translate-y-1 duration-300">
                     <div className="relative h-64 overflow-hidden">
                        <img src={prop.images[0]} alt={prop.title} className="w-full h-full object-cover transition duration-700 group-hover:scale-110" />
                        <div className="absolute top-0 right-0 bg-yellow-400 text-indigo-900 text-xs font-bold px-4 py-1.5 rounded-bl-lg shadow-sm z-10 flex items-center">
                            <Star className="w-3 h-3 mr-1 fill-current" /> FEATURED
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                            <p className="text-white font-bold truncate">{prop.title}</p>
                            <p className="text-gray-300 text-xs flex items-center"><MapPin className="h-3 w-3 mr-1" /> {prop.location}</p>
                        </div>
                     </div>
                     <div className="p-6 flex-grow flex flex-col justify-between">
                        <div>
                             <div className="flex justify-between items-center mb-4">
                                <span className="text-indigo-600 bg-indigo-50 px-2 py-1 rounded text-xs font-bold">{prop.category}</span>
                                <span className="text-gray-500 text-xs">{prop.type}</span>
                             </div>
                             <div className="flex items-center justify-between text-gray-700 text-sm mb-6 space-x-2">
                                <span className="flex items-center"><Building2 className="h-4 w-4 mr-1 text-gray-400"/> {prop.area} {prop.areaUnit}</span>
                                {prop.bhk && <span className="flex items-center border-l pl-3"><HomeIcon className="h-4 w-4 mr-1 text-gray-400"/> {prop.bhk} BHK</span>}
                             </div>
                        </div>
                        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                             <div className="text-2xl font-bold text-gray-900">₹ {(prop.price / 100000).toFixed(2)} L</div>
                             <button 
                                onClick={() => onSelectProperty(prop.id)}
                                className="px-4 py-2 bg-gray-900 text-white text-sm font-bold rounded-lg hover:bg-indigo-600 transition"
                             >
                                Details
                             </button>
                        </div>
                     </div>
                  </div>
              ))}
           </div>
        </div>
      </section>

      {/* 🟩 Section 4: Most Viewed Properties */}
      <section className="py-16 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900">Most Viewed Properties</h2>
                    <p className="text-gray-500 mt-2">Trending listings in your preferred locations</p>
                </div>
                <button onClick={() => onNavigate('properties')} className="hidden md:flex items-center text-indigo-600 font-bold hover:text-indigo-800 transition">View All <ArrowRight className="h-5 w-5 ml-2"/></button>
            </div>
            
            {/* Horizontal Scroll Container */}
            <div className="flex overflow-x-auto space-x-6 pb-8 no-scrollbar snap-x snap-mandatory">
                {[...MOCK_PROPERTIES, ...MOCK_PROPERTIES].map((prop, idx) => (
                    <div key={`${prop.id}-${idx}`} className="min-w-[300px] md:min-w-[350px] bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden snap-center hover:shadow-xl transition group">
                        <div className="h-56 relative overflow-hidden">
                            <img src={prop.images[0]} alt={prop.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-900 shadow-sm">{prop.category}</div>
                        </div>
                        <div className="p-5">
                            <h3 className="font-bold text-lg text-gray-900 mb-1 truncate">{prop.title}</h3>
                            <p className="text-gray-500 text-sm flex items-center mb-4"><MapPin className="h-3 w-3 mr-1" /> {prop.location}</p>
                            <div className="flex justify-between items-center">
                                <span className="text-xl font-extrabold text-indigo-600">₹ {(prop.price / 100000).toFixed(2)} L</span>
                                <button 
                                    onClick={() => onSelectProperty(prop.id)}
                                    className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-indigo-600 transition"
                                >
                                    View Details
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* 🟦 Section 5: Property Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Explore by Category</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {HOME_CATEGORIES.map((cat, idx) => {
                    const Icon = IconMap[cat.icon];
                    return (
                        <div key={idx} onClick={() => onNavigate('properties')} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center hover:shadow-md hover:border-indigo-300 hover:-translate-y-1 transition cursor-pointer group">
                            <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-indigo-600 transition">
                                <Icon className="h-8 w-8 text-indigo-600 group-hover:text-white transition" />
                            </div>
                            <span className="font-bold text-gray-700 group-hover:text-indigo-600">{cat.name}</span>
                        </div>
                    );
                })}
            </div>
        </div>
      </section>

      {/* 🟧 Section 6: Our Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="text-center mb-12">
                 <h2 className="text-3xl font-bold text-gray-900">Our Premium Services</h2>
                 <p className="text-gray-500 mt-2">Comprehensive solutions for every real estate need</p>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                 {[
                     { title: 'Affiliate Program', icon: Target, desc: 'Earn commissions by referring buyers and sellers.', color: 'bg-blue-100 text-blue-600' },
                     { title: 'Lead Generation', icon: Zap, desc: 'High-quality, verified leads for your business.', color: 'bg-yellow-100 text-yellow-600' },
                     { title: 'Builder Marketing', icon: Building2, desc: 'End-to-end digital marketing for new projects.', color: 'bg-purple-100 text-purple-600' },
                     { title: 'Broker Marketing', icon: Briefcase, desc: 'Personal branding and lead management tools.', color: 'bg-pink-100 text-pink-600' },
                 ].map((service, idx) => (
                     <div key={idx} className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition duration-300">
                         <div className={`w-14 h-14 ${service.color} rounded-lg flex items-center justify-center mb-6`}>
                             <service.icon className="h-8 w-8" />
                         </div>
                         <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                         <p className="text-gray-500 text-sm leading-relaxed">{service.desc}</p>
                     </div>
                 ))}
             </div>
        </div>
      </section>

      {/* 🟥 Section 7: Top Brokers */}
      <section className="py-16 bg-gradient-to-br from-indigo-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Top Rated Brokers</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {MOCK_TOP_BROKERS.map((broker, idx) => (
                    <div key={idx} className="bg-white rounded-2xl shadow-lg border hover:border-indigo-500 hover:shadow-xl transition p-8 flex flex-col items-center text-center group">
                        <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-indigo-100 mb-4 group-hover:border-indigo-500 transition duration-300">
                            <img src={broker.image} alt={broker.name} className="w-full h-full object-cover" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">{broker.name}</h3>
                        <p className="text-indigo-600 font-medium text-sm mb-3 flex items-center"><MapPin className="h-3 w-3 mr-1"/> {broker.city}</p>
                        
                        <div className="flex items-center justify-center space-x-1 mb-4">
                            <Star className="h-4 w-4 text-yellow-400 fill-current"/>
                            <span className="font-bold text-gray-800">{broker.rating}</span>
                            <span className="text-gray-400 text-sm">({broker.deals} Deals)</span>
                        </div>
                        
                        <button className="mt-auto px-6 py-2 border border-gray-300 rounded-full text-gray-600 font-medium hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition flex items-center">
                            <Phone className="h-4 w-4 mr-2"/> Contact
                        </button>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* 🟦 Section 8: Top Builders */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-10 text-center">Premier Developers</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {MOCK_TOP_BUILDERS.map((builder, idx) => (
                    <div key={idx} className="bg-gray-800 rounded-xl p-8 border border-gray-700 hover:border-indigo-500 hover:bg-gray-750 transition duration-300">
                        <div className="flex items-center mb-6">
                            <div className="w-16 h-16 bg-white rounded-lg p-1 mr-4">
                                <img src={builder.image} alt={builder.name} className="w-full h-full object-cover rounded" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold">{builder.name}</h3>
                                <p className="text-gray-400 text-sm flex items-center"><MapPin className="h-3 w-3 mr-1"/> {builder.city}</p>
                            </div>
                        </div>
                        <div className="flex justify-between items-center border-t border-gray-700 pt-6">
                             <div>
                                <p className="text-3xl font-bold text-indigo-400">{builder.projects}</p>
                                <p className="text-xs text-gray-500 uppercase tracking-wider">Projects Delivered</p>
                             </div>
                             <button className="text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg text-sm font-bold transition flex items-center">
                                View Projects <ArrowRight className="ml-2 h-4 w-4"/>
                             </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* 🟩 Section 9: Tools Section */}
      <section className="py-16 bg-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-10">Smart Real Estate Tools</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 bg-white rounded-xl shadow-md border hover:shadow-lg transition cursor-pointer flex items-center">
                    <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mr-4">
                        <Calculator className="h-8 w-8 text-indigo-600" />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg text-gray-900">EMI Calculator</h3>
                        <p className="text-sm text-gray-500">Plan your home loan</p>
                    </div>
                </div>
                <div className="p-6 bg-white rounded-xl shadow-md border hover:shadow-lg transition cursor-pointer flex items-center">
                    <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mr-4">
                        <ArrowUpRight className="h-8 w-8 text-green-600" />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg text-gray-900">Area Converter</h3>
                        <p className="text-sm text-gray-500">Sq.ft to Vigha, Guntha</p>
                    </div>
                </div>
                <div className="p-6 bg-white rounded-xl shadow-md border hover:shadow-lg transition cursor-pointer flex items-center">
                    <div className="w-16 h-16 bg-yellow-50 rounded-full flex items-center justify-center mr-4">
                        <Percent className="h-8 w-8 text-yellow-600" />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg text-gray-900">Stamp Duty</h3>
                        <p className="text-sm text-gray-500">Calculate government taxes</p>
                    </div>
                </div>
            </div>
         </div>
      </section>

      {/* 🟧 Section 10: Blog Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-10">
                <h2 className="text-3xl font-bold text-gray-900">Latest Property News</h2>
                <button className="text-indigo-600 font-bold hover:underline hidden md:block">Read All Articles</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { title: 'Top 5 Locations to Invest in Vapi', img: 'https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=500&q=80', date: 'Mar 15, 2025' },
                    { title: 'Understanding RERA Guidelines', img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=500&q=80', date: 'Mar 10, 2025' },
                    { title: 'Commercial Real Estate Trends 2025', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=500&q=80', date: 'Mar 05, 2025' },
                ].map((blog, idx) => (
                    <div key={idx} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition cursor-pointer">
                        <img src={blog.img} alt={blog.title} className="w-full h-48 object-cover" />
                        <div className="p-6">
                            <span className="text-xs font-bold text-indigo-600 uppercase mb-2 block">{blog.date}</span>
                            <h3 className="font-bold text-xl text-gray-900 mb-3">{blog.title}</h3>
                            <p className="text-gray-500 text-sm mb-4">Detailed insights into the current market scenario...</p>
                            <span className="text-indigo-600 font-bold text-sm flex items-center">Read More <ArrowRight className="h-3 w-3 ml-1"/></span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* 🟦 Section 11: Cities Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">We Are Present In</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {CITIES.map((city, idx) => (
                    <div key={idx} onClick={() => onNavigate('properties')} className="relative group rounded-xl overflow-hidden cursor-pointer h-40">
                        <img 
                            src={`https://source.unsplash.com/random/300x300?city,${city}`} 
                            alt={city} 
                            className="w-full h-full object-cover group-hover:scale-110 transition duration-700" 
                            // Fallback since source.unsplash is deprecated/unreliable sometimes, using a colored placeholder if img fails or just styling the div
                            onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=300&q=80' }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end justify-center pb-4">
                            <span className="text-white font-bold text-lg tracking-wide">{city}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>
    </div>
  );
};