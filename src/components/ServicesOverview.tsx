import React, { useState } from 'react';
import { servicesData } from '../data';
import { 
  TrendingUp, Target, FileText, Rocket, Mail, Sparkles, 
  Globe, Layout, BarChart, ArrowRight, HelpCircle, CheckCircle, Flame
} from 'lucide-react';

interface ServicesOverviewProps {
  onNavigate: (hash: string) => void;
}

export default function ServicesOverview({ onNavigate }: ServicesOverviewProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'digital-marketing' | 'social-growth' | 'web-solutions'>('all');

  const filteredServices = activeTab === 'all' 
    ? servicesData 
    : servicesData.filter(s => s.category === activeTab);

  const getServiceIcon = (id: string, size = "w-6 h-6") => {
    switch (id) {
      case 'seo-optimization': return <TrendingUp className={`${size} text-blue-600`} />;
      case 'google-ads-ppc': return <Target className={`${size} text-sky-500`} />;
      case 'content-marketing': return <FileText className={`${size} text-orange-500`} />;
      case 'social-media-marketing': return <Rocket className={`${size} text-blue-600`} />;
      case 'email-marketing': return <Mail className={`${size} text-sky-500`} />;
      case 'branding-strategy': return <Sparkles className={`${size} text-orange-500`} />;
      case 'website-development': return <Globe className={`${size} text-blue-600`} />;
      case 'landing-page-design': return <Layout className={`${size} text-sky-500`} />;
      case 'analytics-reporting': return <BarChart className={`${size} text-orange-500`} />;
      default: return <HelpCircle className={`${size} text-slate-500`} />;
    }
  };

  return (
    <div className="bg-white text-slate-700 font-sans pt-24 pb-20 overflow-x-hidden">
      
      {/* Page Header */}
      <section className="bg-slate-50 py-16 border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-block bg-blue-50 text-blue-600 text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-md">
            Our Services
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-slate-900 tracking-tight">
            Performance-Driven Growth Systems
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Choose from our specialized marketing and development suites built to capture audience search volumes, engage clients, and improve conversion ratios.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
            {[
              { id: 'all', label: 'All Services Index' },
              { id: 'digital-marketing', label: 'Digital Marketing' },
              { id: 'social-growth', label: 'Social Growth' },
              { id: 'web-solutions', label: 'Web Solutions' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === tab.id 
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/10' 
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid list */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map(service => (
              <div 
                key={service.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between hover:border-blue-500 hover:shadow-lg transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-slate-50 group-hover:bg-blue-600/10 flex items-center justify-center transition-colors">
                      {getServiceIcon(service.id, "w-6 h-6")}
                    </div>
                    <span className="text-[10px] uppercase tracking-wider font-extrabold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">
                      {service.categoryLabel}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-blue-600 transition-colors mb-3">
                    {service.title}
                  </h3>

                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-6">
                    {service.shortDesc}
                  </p>

                  {/* Highlights key metrics list */}
                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 space-y-2 mb-6">
                    <span className="text-[9px] uppercase tracking-wider font-extrabold text-slate-400 block">
                      Target Key Performance Indicators:
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {service.stats.map((stat, i) => (
                        <div key={i} className="text-center">
                          <div className="text-[11px] font-mono font-bold text-slate-800">{stat.value}</div>
                          <div className="text-[8px] text-slate-400 uppercase leading-none">{stat.label.split(' ')[0]}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <a 
                    href={`#services/${service.id}`}
                    onClick={() => onNavigate(`#services/${service.id}`)}
                    className="w-full text-center bg-blue-50 hover:bg-blue-600 group-hover:bg-blue-600 text-blue-700 group-hover:text-white font-bold text-xs py-3 rounded-xl transition-all duration-300 block cursor-pointer"
                  >
                    View Dedicated Service Page
                  </a>
                  
                  <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400">
                    <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                    <span>Includes Custom Audit Report</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing / Consult Banner */}
      <section className="py-12 bg-slate-50 border-y border-slate-200/50">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <Flame className="w-10 h-10 text-orange-500 mx-auto animate-pulse" />
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
            Unsure Which Growth Matrix Fits Your Campaign?
          </h2>
          <p className="text-slate-600 text-sm max-w-lg mx-auto leading-relaxed">
            Request a personalized, free cross-channel growth proposal. Our senior strategists will review your competitors and draft a custom service layout.
          </p>
          <div className="pt-2">
            <a 
              href="#get-quote"
              onClick={() => onNavigate('#get-quote')}
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl shadow-lg shadow-orange-500/20 hover:shadow-orange-600/30 transition-all text-sm inline-block cursor-pointer"
            >
              Get Free Custom Proposal
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
