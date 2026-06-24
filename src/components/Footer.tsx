import React from 'react';
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 font-sans pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Column */}
          <div>
            <a href="#home" className="flex items-center gap-2 mb-4 group">
              <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white font-extrabold shadow-md group-hover:bg-blue-500 transition-colors">
                S
              </div>
              <span className="font-display font-extrabold text-xl tracking-tight text-white">
                SURETECH <span className="text-blue-500">DIGITAL</span>
              </span>
            </a>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              We help businesses scale faster with performance-driven marketing, modern web solutions, and proven digital growth strategies.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-500 hover:text-white transition-all duration-300">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-700 hover:text-white transition-all duration-300">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-pink-600 hover:text-white transition-all duration-300">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-white font-display font-bold text-sm uppercase tracking-wider mb-5 border-l-2 border-blue-500 pl-3">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#home" className="hover:text-blue-400 transition-colors flex items-center gap-1 group">
                  <span className="text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity">→</span> Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-blue-400 transition-colors flex items-center gap-1 group">
                  <span className="text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity">→</span> About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-blue-400 transition-colors flex items-center gap-1 group">
                  <span className="text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity">→</span> Our Services
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-blue-400 transition-colors flex items-center gap-1 group">
                  <span className="text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity">→</span> Portfolio
                </a>
              </li>
              <li>
                <a href="#blog" className="hover:text-blue-400 transition-colors flex items-center gap-1 group">
                  <span className="text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity">→</span> Blog Articles
                </a>
              </li>
              <li>
                <a href="#get-quote" className="hover:text-blue-400 transition-colors flex items-center gap-1 group">
                  <span className="text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity">→</span> Request Quote
                </a>
              </li>
            </ul>
          </div>

          {/* Core Offerings */}
          <div>
            <h3 className="text-white font-display font-bold text-sm uppercase tracking-wider mb-5 border-l-2 border-blue-500 pl-3">
              Core Services
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#services/seo-optimization" className="hover:text-white transition-colors">SEO Optimization</a>
              </li>
              <li>
                <a href="#services/google-ads-ppc" className="hover:text-white transition-colors">Google Ads PPC</a>
              </li>
              <li>
                <a href="#services/social-media-marketing" className="hover:text-white transition-colors">Social Media Marketing</a>
              </li>
              <li>
                <a href="#services/website-development" className="hover:text-white transition-colors">Website Development</a>
              </li>
              <li>
                <a href="#services/landing-page-design" className="hover:text-white transition-colors">Landing Page Design</a>
              </li>
              <li>
                <a href="#services/analytics-reporting" className="hover:text-white transition-colors">Analytics & Reporting</a>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div>
            <h3 className="text-white font-display font-bold text-sm uppercase tracking-wider mb-5 border-l-2 border-blue-500 pl-3">
              Get In Touch
            </h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex gap-2.5 items-start">
                <MapPin className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <span>Seethammadhara, Visakhapatnam, Andhra Pradesh, India</span>
              </li>
              <li className="flex gap-2.5 items-center">
                <Phone className="w-5 h-5 text-blue-500 shrink-0" />
                <a href="tel:8019050220" className="hover:text-white transition-colors">8019050220</a>
              </li>
              <li className="flex gap-2.5 items-center">
                <Mail className="w-5 h-5 text-blue-500 shrink-0" />
                <a href="mailto:contact@suretechdigital.com" className="hover:text-white transition-colors">contact@suretechdigital.com</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 pt-8 mt-4 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {currentYear} SureTech Digital. All Rights Reserved. Crafted with care in Visakhapatnam, India.</p>
          <div className="flex gap-5 mt-4 sm:mt-0">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
            <a href="#contact" className="hover:text-slate-300">Support</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
