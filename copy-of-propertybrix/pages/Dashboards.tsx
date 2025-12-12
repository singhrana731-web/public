import React from 'react';
import { User as UserType, Role } from '../types';
import { store } from '../store';
import { Plus, Home, Users, DollarSign, TrendingUp, Briefcase, User } from 'lucide-react';

interface DashboardProps {
  user: UserType;
  onNavigate: (path: string) => void;
}

const StatCard: React.FC<{ title: string; value: string; icon: React.FC<any>; color: string }> = ({ title, value, icon: Icon, color }) => (
  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center">
    <div className={`p-3 rounded-full ${color} text-white mr-4`}>
      <Icon className="h-6 w-6" />
    </div>
    <div>
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
    </div>
  </div>
);

export const BrokerDashboard: React.FC<DashboardProps> = ({ user, onNavigate }) => {
  const recentLeads = store.getLeads(user.email).slice(0, 3);
  const activeProperties = store.getProperties().filter(p => p.ownerId === user.email).length;
  const totalLeads = store.getLeads(user.email).length;

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-indigo-600 to-blue-500 rounded-xl p-6 text-white shadow-lg">
        <h1 className="text-2xl font-bold mb-2">Welcome back, {user.name}!</h1>
        <p className="opacity-90">Manage your property portfolio and track your leads efficiently.</p>
        <button 
          onClick={() => onNavigate('add-property')}
          className="mt-4 bg-white text-indigo-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" /> Upload Property
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Active Listings" value={activeProperties.toString()} icon={Home} color="bg-blue-500" />
        <StatCard title="Total Leads" value={totalLeads.toString()} icon={Users} color="bg-green-500" />
        <StatCard title="Total Earnings" value="₹ 1.2L" icon={DollarSign} color="bg-yellow-500" />
        <StatCard title="Active Plan" value="Gold" icon={Briefcase} color="bg-purple-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h3 className="font-bold text-lg mb-4">Recent Inquiries</h3>
            <div className="space-y-3">
                {recentLeads.length > 0 ? recentLeads.map(lead => (
                    <div key={lead.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                        <div>
                            <p className="font-medium text-sm">{lead.userName}</p>
                            <p className="text-xs text-gray-500 truncate max-w-[200px]">{lead.propertyTitle}</p>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded ${
                            lead.status === 'New' ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-700'
                        }`}>{lead.status}</span>
                    </div>
                )) : (
                    <p className="text-sm text-gray-400 italic">No inquiries yet.</p>
                )}
            </div>
             <button onClick={() => onNavigate('lead-dashboard')} className="mt-4 text-sm text-indigo-600 font-medium hover:underline">View All Leads</button>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border">
             <h3 className="font-bold text-lg mb-4">Earnings Overview</h3>
             <div className="h-40 flex items-center justify-center bg-gray-50 rounded text-gray-400">
                [Chart Placeholder: Weekly Earnings]
             </div>
        </div>
      </div>
    </div>
  );
};

export const BuilderDashboard: React.FC<DashboardProps> = ({ user, onNavigate }) => {
    const totalLeads = store.getLeads(user.email).length;
    const activeProjects = store.getProperties().filter(p => p.ownerId === user.email).length;

    return (
      <div className="space-y-6">
        <div className="bg-gray-900 rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-2xl font-bold mb-2">Builder Console</h1>
            <p className="text-gray-400">Manage your projects and campaign analytics.</p>
          </div>
          <div className="absolute right-0 top-0 h-full w-1/3 bg-indigo-600 transform skew-x-12 opacity-20"></div>
        </div>
  
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border text-center">
                <h3 className="text-gray-500 text-sm font-medium uppercase">Active Projects</h3>
                <p className="text-4xl font-bold text-gray-900 mt-2">{activeProjects}</p>
                <button onClick={() => onNavigate('add-property')} className="mt-4 text-sm text-indigo-600 font-medium">Add New Project</button>
            </div>
             <div className="bg-white p-6 rounded-lg shadow-sm border text-center">
                <h3 className="text-gray-500 text-sm font-medium uppercase">Total Leads</h3>
                <p className="text-4xl font-bold text-gray-900 mt-2">{totalLeads}</p>
                <p className="text-xs text-green-500 mt-1 flex justify-center items-center"><TrendingUp className="h-3 w-3 mr-1"/> +15% this week</p>
            </div>
             <div className="bg-white p-6 rounded-lg shadow-sm border text-center">
                <h3 className="text-gray-500 text-sm font-medium uppercase">Wallet Balance</h3>
                <p className="text-4xl font-bold text-gray-900 mt-2">₹ 25,000</p>
                <button className="mt-4 text-sm text-indigo-600 font-medium">Recharge Wallet</button>
            </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h3 className="font-bold text-lg mb-4">Lead Analytics</h3>
             <div className="h-64 flex items-center justify-center bg-gray-50 rounded text-gray-400">
                [Bar Chart: Leads per Project]
             </div>
        </div>
      </div>
    );
};

export const UserDashboard: React.FC<DashboardProps> = ({ user, onNavigate }) => {
    const myLeads = store.getLeads(user.email);

    return (
        <div className="space-y-6">
        <div className="bg-white rounded-xl p-8 text-center border shadow-sm">
            <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="h-10 w-10 text-indigo-600"/>
            </div>
            <h1 className="text-2xl font-bold mb-1">{user.name}</h1>
            <p className="text-gray-500 mb-6">{user.email}</p>
            
            <div className="flex justify-center space-x-4">
                <button onClick={() => onNavigate('add-property')} className="px-6 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition">List Your Property</button>
                <button onClick={() => onNavigate('properties?filter=my')} className="px-6 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition">My Properties</button>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white p-6 rounded-lg shadow-lg">
                <h3 className="font-bold text-xl mb-2">Upgrade to Premium</h3>
                <p className="text-indigo-100 mb-4 text-sm">Get 10x more visibility and close deals faster.</p>
                <button className="bg-white text-indigo-600 px-4 py-2 rounded font-semibold text-sm">View Plans</button>
            </div>
            <div className="bg-white p-6 rounded-lg border shadow-sm">
                <h3 className="font-bold text-lg mb-4 flex justify-between items-center">
                    My Leads <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600">Total: {myLeads.length}</span>
                </h3>
                <div className="space-y-3">
                    {myLeads.length > 0 ? myLeads.slice(0,3).map(lead => (
                        <div key={lead.id} className="flex justify-between items-center p-2 border-b last:border-0">
                            <span className="text-sm font-medium">{lead.userName}</span>
                            <span className="text-xs text-gray-500">{lead.propertyTitle.substring(0, 20)}...</span>
                        </div>
                    )) : (
                        <p className="text-sm text-gray-500 italic">No recent leads found.</p>
                    )}
                </div>
            </div>
        </div>
        </div>
    );
}