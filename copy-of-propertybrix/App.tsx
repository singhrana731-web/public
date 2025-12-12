import React, { useState, useEffect } from 'react';
import { Navbar, Footer, DashboardSidebar } from './components/Layout';
import { Home } from './pages/Home';
import { Auth } from './pages/Auth';
import { BrokerDashboard, BuilderDashboard, UserDashboard } from './pages/Dashboards';
import { AddProperty, PropertiesList, PropertyDetails } from './pages/PropertyPages';
import { LeadDashboard } from './pages/Leads';
import { TopProfiles } from './pages/TopProfiles';
import { store } from './store';
import { User, PageRoute } from './types';

function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>('');

  useEffect(() => {
    // Check auth on load
    const user = store.getCurrentUser();
    setCurrentUser(user);

    // Initial hash routing
    const hash = window.location.hash.replace('#', '') as PageRoute;
    if (hash) handleNavigate(hash);
  }, []);

  const handleNavigate = (path: string) => {
    // Basic router logic simulation
    // Remove .html if present to match internal keys
    const cleanPath = path.replace('.html', '').replace('/', '') as PageRoute;
    
    // Redirect if accessing dashboard without login
    if (cleanPath.startsWith('dashboard') && !store.getCurrentUser()) {
        setCurrentPage('login');
        window.location.hash = 'login';
        return;
    }

    // Update state
    setCurrentPage(cleanPath);
    window.location.hash = cleanPath;
    
    // Update user state if login/logout happened
    setCurrentUser(store.getCurrentUser());
    
    // Scroll to top
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} onSelectProperty={(id) => { setSelectedPropertyId(id); handleNavigate('property-details'); }} />;
      case 'login':
        return <Auth onNavigate={handleNavigate} />;
      case 'register':
        return <Auth onNavigate={handleNavigate} isRegister />;
      case 'dashboard-broker':
        return currentUser ? <BrokerDashboard user={currentUser} onNavigate={handleNavigate} /> : null;
      case 'dashboard-builder':
        return currentUser ? <BuilderDashboard user={currentUser} onNavigate={handleNavigate} /> : null;
      case 'dashboard-user':
        return currentUser ? <UserDashboard user={currentUser} onNavigate={handleNavigate} /> : null;
      case 'add-property':
        return currentUser ? <AddProperty user={currentUser} onNavigate={handleNavigate} /> : null;
      case 'properties':
        return <PropertiesList onSelect={(id) => { setSelectedPropertyId(id); handleNavigate('property-details'); }} />;
      case 'property-details':
        return <PropertyDetails id={selectedPropertyId} user={currentUser} />;
      case 'lead-dashboard':
        return currentUser ? <LeadDashboard user={currentUser} /> : null;
      case 'top-brokers':
        return <TopProfiles type="broker" onNavigate={handleNavigate} />;
      case 'top-builders':
        return <TopProfiles type="builder" onNavigate={handleNavigate} />;
      default:
        return <Home onNavigate={handleNavigate} onSelectProperty={(id) => { setSelectedPropertyId(id); handleNavigate('property-details'); }} />;
    }
  };

  const isDashboard = currentPage.includes('dashboard') || currentPage === 'add-property' || currentPage === 'lead-dashboard';

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar onNavigate={handleNavigate} currentUser={currentUser} />
      
      <div className="flex flex-1">
        {/* Sidebar only for dashboard pages */}
        {isDashboard && currentUser && (
          <DashboardSidebar user={currentUser} activePage={currentPage} onNavigate={handleNavigate} />
        )}
        
        {/* Main Content Area */}
        <main className={`flex-1 ${isDashboard ? 'md:ml-64 bg-gray-50' : ''}`}>
           {/* If dashboard page, add extra padding wrapper inside for aesthetics */}
           {isDashboard ? (
             <div className="p-4 md:p-8">
               {renderPage()}
             </div>
           ) : (
             renderPage()
           )}
        </main>
      </div>

      {!isDashboard && <Footer onNavigate={handleNavigate} />}
    </div>
  );
}

export default App;