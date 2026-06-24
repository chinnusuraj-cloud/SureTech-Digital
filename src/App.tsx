import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import ServicesOverview from './components/ServicesOverview';
import ServiceDetailView from './components/ServiceDetailView';
import PortfolioView from './components/PortfolioView';
import BlogView from './components/BlogView';
import ContactView from './components/ContactView';
import GetQuoteView from './components/GetQuoteView';

export default function App() {
  const [currentHash, setCurrentHash] = useState(window.location.hash || '#home');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash || '#home');
      // Scroll to the top on page transition
      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (newHash: string) => {
    window.location.hash = newHash;
    setCurrentHash(newHash);
  };

  // Dynamic Routing Resolver
  const renderPageContent = () => {
    const cleanHash = currentHash || '#home';

    if (cleanHash === '#home') {
      return <HomeView onNavigate={handleNavigate} />;
    }
    if (cleanHash === '#about') {
      return <AboutView />;
    }
    if (cleanHash === '#services') {
      return <ServicesOverview onNavigate={handleNavigate} />;
    }
    if (cleanHash.startsWith('#services/')) {
      const serviceId = cleanHash.replace('#services/', '');
      return <ServiceDetailView serviceId={serviceId} onNavigate={handleNavigate} />;
    }
    if (cleanHash === '#portfolio') {
      return <PortfolioView />;
    }
    if (cleanHash === '#blog') {
      return <BlogView />;
    }
    if (cleanHash === '#contact') {
      return <ContactView />;
    }
    if (cleanHash === '#get-quote') {
      return <GetQuoteView />;
    }

    // Default fallback to Home
    return <HomeView onNavigate={handleNavigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-white text-slate-700 select-none">
      {/* Premium Header / Navigation Bar */}
      <Navbar currentHash={currentHash} />

      {/* Main Body Viewport */}
      <main className="flex-grow">
        {renderPageContent()}
      </main>

      {/* Corporate Footprint Footer */}
      <Footer />
    </div>
  );
}
