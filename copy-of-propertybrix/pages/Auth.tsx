import React, { useState } from 'react';
import { User, Role } from '../types';
import { store } from '../store';
import { Building, ChevronRight } from 'lucide-react';

interface AuthProps {
  onNavigate: (path: string) => void;
  isRegister?: boolean;
}

export const Auth: React.FC<AuthProps> = ({ onNavigate, isRegister = false }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    role: 'Individual Owner' as Role,
  });

  const [showRoleSelector, setShowRoleSelector] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isRegister) {
      const newUser: User = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        role: formData.role
      };
      store.register(newUser);
      // Auto login after register
      store.login(formData.email, formData.role);
    } else {
      store.login(formData.email, formData.role);
    }

    // Redirect based on role
    if (formData.role === 'Broker') onNavigate('dashboard-broker');
    else if (formData.role === 'Builder') onNavigate('dashboard-builder');
    else onNavigate('dashboard-user');
  };

  const handleGoogleClick = () => {
    setShowRoleSelector(true);
  };

  const completeGoogleLogin = (selectedRole: Role) => {
    // Simulate Google Login with the SELECTED role
    const googleUser: User = {
      name: 'Google User',
      email: 'user@gmail.com',
      phone: '9988776655', // Mock phone
      role: selectedRole
    };

    // Store user as if they registered/logged in
    store.register(googleUser);
    store.login(googleUser.email, googleUser.role);

    // Redirect
    if (googleUser.role === 'Broker') onNavigate('dashboard-broker');
    else if (googleUser.role === 'Builder') onNavigate('dashboard-builder');
    else onNavigate('dashboard-user');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-xl relative overflow-hidden">
        
        {/* Role Selection Overlay for Google Login */}
        {showRoleSelector && (
          <div className="absolute inset-0 bg-white z-20 flex flex-col justify-center p-8 transition-all duration-300 ease-in-out">
            <div className="text-center mb-8">
               <Building className="mx-auto h-12 w-12 text-indigo-600 mb-4" />
               <h3 className="text-2xl font-bold text-gray-900">Select Account Type</h3>
               <p className="text-gray-500 mt-2">How do you want to use PropertyBrix?</p>
            </div>
            <div className="space-y-3">
               {(['Individual Owner', 'Broker', 'Builder'] as Role[]).map((role) => (
                 <button
                   key={role}
                   onClick={() => completeGoogleLogin(role)}
                   className="w-full group flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-indigo-500 hover:bg-indigo-50 transition-all duration-200"
                 >
                   <span className="font-medium text-gray-700 group-hover:text-indigo-700">{role}</span>
                   <ChevronRight className="h-5 w-5 text-gray-300 group-hover:text-indigo-500" />
                 </button>
               ))}
            </div>
            <button 
              onClick={() => setShowRoleSelector(false)}
              className="mt-8 text-sm text-gray-400 hover:text-gray-600 font-medium"
            >
              Cancel and go back
            </button>
          </div>
        )}

        <div className="text-center">
          <Building className="mx-auto h-12 w-12 text-indigo-600" />
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            {isRegister ? 'Create an Account' : 'Welcome Back'}
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            {isRegister ? 'Join PropertyBrix network' : 'Sign in to access your dashboard'}
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            {isRegister && (
              <>
                <div>
                  <label htmlFor="name" className="sr-only">Full Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="sr-only">Phone</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </>
            )}
            <div>
              <label htmlFor="email-address" className="sr-only">Email address</label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                className={`appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 ${!isRegister ? 'rounded-t-md' : ''} focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm`}
                placeholder="Email address"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="Password"
                value={formData.password}
                onChange={e => setFormData({ ...formData, password: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="role" className="sr-only">I am a</label>
              <select
                id="role"
                name="role"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                value={formData.role}
                onChange={e => setFormData({ ...formData, role: e.target.value as Role })}
              >
                <option value="Individual Owner">Individual Owner</option>
                <option value="Broker">Broker</option>
                <option value="Builder">Builder</option>
              </select>
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              {isRegister ? 'Register' : 'Sign in'}
            </button>
          </div>
        </form>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Or continue with</span>
            </div>
          </div>

          <div className="mt-6">
            <button
              onClick={handleGoogleClick}
              type="button"
              className="w-full flex justify-center items-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition"
            >
              <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" aria-hidden="true">
                 <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                 <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                 <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                 <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Login with Gmail
            </button>
          </div>
        </div>

        <div className="text-center mt-4">
          <button 
            onClick={() => onNavigate(isRegister ? 'login' : 'register')}
            className="text-sm text-indigo-600 hover:text-indigo-500"
          >
            {isRegister ? 'Already have an account? Login' : "Don't have an account? Register"}
          </button>
        </div>
      </div>
    </div>
  );
};
