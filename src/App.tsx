import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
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

      {/* Floating WhatsApp Button */}
      <motion.a
        id="floating-whatsapp-btn"
        href="https://wa.me/918019050220"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ 
          scale: 1.1, 
          y: -4,
          boxShadow: "0 12px 24px -10px rgba(34, 197, 94, 0.5)" 
        }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 300, damping: 15 }}
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20ba5a] text-white p-3.5 rounded-full shadow-2xl flex items-center justify-center transition-colors border border-green-400/20 cursor-pointer"
      >
        <svg
          className="w-7 h-7 fill-current"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.66.986 3.293 1.503 4.81 1.504 5.422.002 9.834-4.382 9.837-9.78.001-2.616-1.018-5.076-2.87-6.93C16.522 2.1 14.07 1.085 11.998 1.085c-5.424 0-9.835 4.381-9.838 9.781-.001 1.905.495 3.763 1.482 5.418L2.61 21.43l5.12-1.341c.21.05.34.08.915.065zm9.444-6.496c-.302-.15-1.787-.88-2.064-.98-.277-.1-.478-.15-.679.15-.202.3-.779.98-.955 1.18-.177.2-.353.225-.655.075-1.205-.6-2.106-1.037-2.946-2.477-.22-.38.22-.352.63-.171.365.15.478.2.68.4.202.2.1.375-.05.525-.15.15-.679.78-.83 1.03-.15.25-.3.275-.601.125-.3-.15-1.272-.47-2.423-1.5-.896-.8-1.5-1.787-1.677-2.087-.177-.3-.018-.462.13-.611.135-.133.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.679-1.635-.93-2.235-.244-.589-.493-.509-.679-.519-.176-.01-.377-.01-.577-.01-.2 0-.527.075-.803.375-.276.3-1.054 1.03-1.054 2.515s1.08 2.915 1.23 3.115c.15.2 2.126 3.245 5.15 4.554.72.311 1.28.498 1.718.638.723.23 1.381.198 1.901.12.58-.087 1.787-.73 2.039-1.435.252-.705.252-1.31.176-1.435-.075-.125-.276-.2-.577-.35z" />
        </svg>
      </motion.a>
    </div>
  );
}
