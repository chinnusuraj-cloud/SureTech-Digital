import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown, Rocket, TrendingUp, Sparkles, Globe, Target, Layout, BarChart, Mail, HelpCircle } from 'lucide-react';
import { servicesData } from '../data';

interface NavbarProps {
  currentHash: string;
}

export default function Navbar({ currentHash }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Handle click outside to close dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Listen to scrolling to add shadow/blur
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Map category icons for services dropdown
  const getServiceIcon = (id: string) => {
    switch (id) {
      case 'seo-optimization': return <TrendingUp className="w-4 h-4 text-blue-600" />;
      case 'google-ads-ppc': return <Target className="w-4 h-4 text-sky-500" />;
      case 'content-marketing': return <Sparkles className="w-4 h-4 text-orange-500" />;
      case 'social-media-marketing': return <Rocket className="w-4 h-4 text-blue-600" />;
      case 'email-marketing': return <Mail className="w-4 h-4 text-sky-500" />;
      case 'branding-strategy': return <Sparkles className="w-4 h-4 text-orange-500" />;
      case 'website-development': return <Globe className="w-4 h-4 text-blue-600" />;
      case 'landing-page-design': return <Layout className="w-4 h-4 text-sky-500" />;
      case 'analytics-reporting': return <BarChart className="w-4 h-4 text-orange-500" />;
      default: return <HelpCircle className="w-4 h-4 text-slate-500" />;
    }
  };

  const isActive = (path: string) => {
    if (path === '#home' && (currentHash === '' || currentHash === '#home')) return true;
    return currentHash.startsWith(path);
  };

  const handleLinkClick = () => {
    setIsOpen(false);
    setIsServicesOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-slate-100 py-3' 
        : 'bg-white/80 backdrop-blur-sm py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a href="#home" onClick={handleLinkClick} className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white font-extrabold shadow-md group-hover:bg-blue-500 transition-colors duration-300">
              S
            </div>
            <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-slate-800">
              SURETECH <span className="text-blue-600 group-hover:text-sky-500 transition-colors duration-300 font-bold">DIGITAL</span>
            </span>
          </a>

          {/* Desktop Navigation links */}
          <div className="hidden lg:flex items-center gap-7">
            <a 
              href="#home" 
              className={`font-sans font-medium text-sm transition-colors duration-200 ${
                isActive('#home') ? 'text-blue-600 font-semibold' : 'text-slate-600 hover:text-blue-600'
              }`}
            >
              Home
            </a>
            <a 
              href="#about" 
              className={`font-sans font-medium text-sm transition-colors duration-200 ${
                isActive('#about') ? 'text-blue-600 font-semibold' : 'text-slate-600 hover:text-blue-600'
              }`}
            >
              About Us
            </a>

            {/* Services Dropdown Trigger */}
            <div 
              className="relative" 
              ref={dropdownRef}
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button 
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className={`font-sans font-medium text-sm transition-colors duration-200 flex items-center gap-1 cursor-pointer py-1 ${
                  isActive('#services') ? 'text-blue-600 font-semibold' : 'text-slate-600 hover:text-blue-600'
                }`}
              >
                Services
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Mega Dropdown Menu */}
              {isServicesOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[540px] bg-white rounded-2xl shadow-xl border border-slate-100 p-5 grid grid-cols-3 gap-4 animate-in fade-in slide-in-from-top-3 duration-200">
                  
                  {/* Col 1: Digital Marketing */}
                  <div>
                    <h4 className="text-[11px] font-bold tracking-wider text-slate-400 uppercase mb-2 border-b border-slate-100 pb-1">
                      Digital Marketing
                    </h4>
                    <div className="space-y-1.5">
                      {servicesData.filter(s => s.category === 'digital-marketing').map(s => (
                        <a 
                          key={s.id} 
                          href={`#services/${s.id}`}
                          onClick={handleLinkClick}
                          className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-slate-50 transition-colors duration-150 group"
                        >
                          <div className="p-1 rounded bg-slate-100 group-hover:bg-blue-50 transition-colors">
                            {getServiceIcon(s.id)}
                          </div>
                          <span className="text-[11px] font-medium text-slate-700 group-hover:text-blue-600 transition-colors line-clamp-1">
                            {s.title}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Col 2: Social Growth */}
                  <div>
                    <h4 className="text-[11px] font-bold tracking-wider text-slate-400 uppercase mb-2 border-b border-slate-100 pb-1">
                      Social Growth
                    </h4>
                    <div className="space-y-1.5">
                      {servicesData.filter(s => s.category === 'social-growth').map(s => (
                        <a 
                          key={s.id} 
                          href={`#services/${s.id}`}
                          onClick={handleLinkClick}
                          className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-slate-50 transition-colors duration-150 group"
                        >
                          <div className="p-1 rounded bg-slate-100 group-hover:bg-sky-50 transition-colors">
                            {getServiceIcon(s.id)}
                          </div>
                          <span className="text-[11px] font-medium text-slate-700 group-hover:text-blue-600 transition-colors line-clamp-1">
                            {s.title}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Col 3: Web Solutions */}
                  <div>
                    <h4 className="text-[11px] font-bold tracking-wider text-slate-400 uppercase mb-2 border-b border-slate-100 pb-1">
                      Web Solutions
                    </h4>
                    <div className="space-y-1.5">
                      {servicesData.filter(s => s.category === 'web-solutions').map(s => (
                        <a 
                          key={s.id} 
                          href={`#services/${s.id}`}
                          onClick={handleLinkClick}
                          className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-slate-50 transition-colors duration-150 group"
                        >
                          <div className="p-1 rounded bg-slate-100 group-hover:bg-orange-50 transition-colors">
                            {getServiceIcon(s.id)}
                          </div>
                          <span className="text-[11px] font-medium text-slate-700 group-hover:text-blue-600 transition-colors line-clamp-1">
                            {s.title}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Panel */}
                  <div className="col-span-3 bg-slate-50 -mx-5 -mb-5 mt-2 p-2.5 rounded-b-2xl border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span>Looking for a dynamic audit?</span>
                    <a href="#services" onClick={handleLinkClick} className="text-blue-600 font-semibold hover:underline flex items-center gap-0.5">
                      View All Services →
                    </a>
                  </div>
                </div>
              )}
            </div>

            <a 
              href="#portfolio" 
              className={`font-sans font-medium text-sm transition-colors duration-200 ${
                isActive('#portfolio') ? 'text-blue-600 font-semibold' : 'text-slate-600 hover:text-blue-600'
              }`}
            >
              Portfolio
            </a>
            <a 
              href="#blog" 
              className={`font-sans font-medium text-sm transition-colors duration-200 ${
                isActive('#blog') ? 'text-blue-600 font-semibold' : 'text-slate-600 hover:text-blue-600'
              }`}
            >
              Blog
            </a>
            <a 
              href="#contact" 
              className={`font-sans font-medium text-sm transition-colors duration-200 ${
                isActive('#contact') ? 'text-blue-600 font-semibold' : 'text-slate-600 hover:text-blue-600'
              }`}
            >
              Contact
            </a>
          </div>

          {/* Right Side Call to Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <a 
              href="#get-quote" 
              className="bg-orange-500 hover:bg-orange-600 text-white font-sans font-bold text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-orange-500/20 hover:shadow-orange-600/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Get Quote
            </a>
          </div>

          {/* Mobile hamburger menu trigger */}
          <div className="flex items-center lg:hidden gap-2">
            <a 
              href="#get-quote" 
              onClick={handleLinkClick}
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs px-3.5 py-2 rounded-lg shadow-sm transition-all"
            >
              Get Quote
            </a>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 py-3 px-4 shadow-inner space-y-2 animate-in slide-in-from-top-2 duration-200">
          <a 
            href="#home" 
            onClick={handleLinkClick}
            className={`block px-3 py-2 rounded-lg text-sm font-semibold ${
              isActive('#home') ? 'bg-blue-50 text-blue-600' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            Home
          </a>
          <a 
            href="#about" 
            onClick={handleLinkClick}
            className={`block px-3 py-2 rounded-lg text-sm font-semibold ${
              isActive('#about') ? 'bg-blue-50 text-blue-600' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            About Us
          </a>
          
          {/* Mobile Services section */}
          <div className="border-t border-slate-100 pt-2 pb-1">
            <div className="px-3 py-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider">
              Services Pages
            </div>
            <div className="grid grid-cols-2 gap-1.5 px-2 mt-1">
              {servicesData.map(s => (
                <a 
                  key={s.id} 
                  href={`#services/${s.id}`} 
                  onClick={handleLinkClick}
                  className="px-2.5 py-1.5 rounded bg-slate-50 text-slate-700 hover:bg-blue-50 hover:text-blue-600 text-[11px] font-medium transition-all"
                >
                  {s.title}
                </a>
              ))}
              <a 
                href="#services" 
                onClick={handleLinkClick}
                className="col-span-2 text-center px-2.5 py-1.5 rounded bg-blue-50 text-blue-600 text-[11px] font-bold hover:bg-blue-100 transition-all"
              >
                All Services Index →
              </a>
            </div>
          </div>

          <a 
            href="#portfolio" 
            onClick={handleLinkClick}
            className={`block px-3 py-2 rounded-lg text-sm font-semibold ${
              isActive('#portfolio') ? 'bg-blue-50 text-blue-600' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            Portfolio
          </a>
          <a 
            href="#blog" 
            onClick={handleLinkClick}
            className={`block px-3 py-2 rounded-lg text-sm font-semibold ${
              isActive('#blog') ? 'bg-blue-50 text-blue-600' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            Blog
          </a>
          <a 
            href="#contact" 
            onClick={handleLinkClick}
            className={`block px-3 py-2 rounded-lg text-sm font-semibold ${
              isActive('#contact') ? 'bg-blue-50 text-blue-600' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}
