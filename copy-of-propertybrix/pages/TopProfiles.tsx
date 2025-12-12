import React from 'react';
import { MapPin, Star, Phone, ArrowRight, Building2, Users, Award } from 'lucide-react';
import { MOCK_TOP_BROKERS, MOCK_TOP_BUILDERS } from '../constants';

interface TopProfilesProps {
  type: 'broker' | 'builder';
  onNavigate: (path: string) => void;
}

export const TopProfiles: React.FC<TopProfilesProps> = ({ type, onNavigate }) => {
  const isBroker = type === 'broker';

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
            <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 ${isBroker ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-800 text-white'}`}>
                {isBroker ? <Users className="h-8 w-8"/> : <Award className="h-8 w-8"/>}
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
                {isBroker ? 'Top Rated Brokers' : 'Premier Developers'}
            </h1>
            <p className="text-gray-500 max-w-2xl mx-auto">
                {isBroker 
                    ? 'Connect with the city\'s most trusted real estate agents for the best deals.'
                    : 'Discover premium projects from top construction groups known for quality and delivery.'
                }
            </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {isBroker 
                ? MOCK_TOP_BROKERS.map((broker, idx) => (
                    <div key={idx} className="bg-white rounded-2xl shadow-lg border hover:border-indigo-500 hover:shadow-xl transition p-8 flex flex-col items-center text-center group">
                        <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-indigo-100 mb-4 group-hover:border-indigo-500 transition duration-300">
                            <img src={broker.image} alt={broker.name} className="w-full h-full object-cover" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-1">{broker.name}</h3>
                        <p className="text-indigo-600 font-medium text-sm mb-4 flex items-center justify-center"><MapPin className="h-3 w-3 mr-1"/> {broker.city}</p>
                        
                        <div className="flex items-center justify-center space-x-4 mb-6 bg-gray-50 w-full py-3 rounded-xl">
                            <div className="flex flex-col">
                                <span className="flex items-center text-gray-900 font-bold"><Star className="h-4 w-4 text-yellow-400 fill-current mr-1"/> {broker.rating}</span>
                                <span className="text-xs text-gray-500">Rating</span>
                            </div>
                            <div className="h-8 w-px bg-gray-300"></div>
                            <div className="flex flex-col">
                                <span className="text-gray-900 font-bold">{broker.deals}+</span>
                                <span className="text-xs text-gray-500">Deals Closed</span>
                            </div>
                        </div>
                        
                        <button className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition flex items-center justify-center shadow-md transform group-hover:-translate-y-1">
                            <Phone className="h-4 w-4 mr-2"/> Contact Now
                        </button>
                    </div>
                ))
                : MOCK_TOP_BUILDERS.map((builder, idx) => (
                    <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-lg border hover:border-gray-900 transition duration-300 group">
                        <div className="h-32 bg-gray-900 relative">
                             <div className="absolute -bottom-8 left-8 w-20 h-20 bg-white p-1 rounded-lg shadow-md">
                                <img src={builder.image} alt={builder.name} className="w-full h-full object-cover rounded" />
                             </div>
                        </div>
                        <div className="pt-10 px-8 pb-8">
                            <h3 className="text-2xl font-bold text-gray-900 mb-1">{builder.name}</h3>
                            <p className="text-gray-500 text-sm mb-6 flex items-center"><MapPin className="h-3 w-3 mr-1"/> {builder.city}</p>
                            
                            <div className="flex justify-between items-center mb-6">
                                <div className="text-center">
                                    <span className="block text-2xl font-bold text-indigo-600">{builder.projects}</span>
                                    <span className="text-xs text-gray-500 uppercase tracking-wide">Projects</span>
                                </div>
                                <div className="text-center">
                                    <span className="block text-2xl font-bold text-indigo-600">10+</span>
                                    <span className="text-xs text-gray-500 uppercase tracking-wide">Years Exp.</span>
                                </div>
                            </div>
                            
                            <button 
                                onClick={() => onNavigate('properties')}
                                className="w-full py-3 border-2 border-gray-900 text-gray-900 font-bold rounded-lg hover:bg-gray-900 hover:text-white transition flex items-center justify-center"
                            >
                                View All Projects <ArrowRight className="ml-2 h-4 w-4"/>
                            </button>
                        </div>
                    </div>
                ))
            }
        </div>
      </div>
    </div>
  );
};