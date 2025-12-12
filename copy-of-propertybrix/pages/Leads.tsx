import React, { useState, useEffect } from 'react';
import { store } from '../store';
import { Lead, User } from '../types';
import { Phone, Mail, Clock, CheckCircle } from 'lucide-react';

export const LeadDashboard: React.FC<{ user: User }> = ({ user }) => {
    const [leads, setLeads] = useState<Lead[]>([]);

    useEffect(() => {
        setLeads(store.getLeads(user.email));
    }, [user]);

    const handleStatusUpdate = (id: string) => {
        store.updateLeadStatus(id, 'Contacted');
        setLeads(store.getLeads(user.email));
    };

    return (
        <div className="p-4 md:p-6">
            <h1 className="text-2xl font-bold mb-6">Inquiry Management</h1>
            <div className="bg-white rounded-lg shadow border overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Property</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Lead Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Contact</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">Action</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {leads.length > 0 ? leads.map(lead => (
                                <tr key={lead.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{lead.propertyTitle}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{lead.userName}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        <div className="flex flex-col">
                                            <span className="flex items-center"><Phone className="h-3 w-3 mr-1"/> {lead.userPhone}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                            lead.status === 'New' ? 'bg-green-100 text-green-800' : 
                                            lead.status === 'Contacted' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                                        }`}>
                                            {lead.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{lead.date}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        {lead.status === 'New' && (
                                            <button 
                                                onClick={() => handleStatusUpdate(lead.id)}
                                                className="text-indigo-600 hover:text-indigo-900 flex items-center"
                                            >
                                                <CheckCircle className="h-4 w-4 mr-1"/> Mark Contacted
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                                        No inquiries found yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};