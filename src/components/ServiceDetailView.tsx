import React, { useState } from 'react';
import { servicesData } from '../data';
import { 
  TrendingUp, Target, FileText, Rocket, Mail, Sparkles, 
  Globe, Layout, BarChart, ChevronLeft, ArrowRight, HelpCircle, 
  CheckCircle, ShieldCheck, ChevronDown, Plus, Minus
} from 'lucide-react';

interface ServiceDetailViewProps {
  serviceId: string;
  onNavigate: (hash: string) => void;
}

export default function ServiceDetailView({ serviceId, onNavigate }: ServiceDetailViewProps) {
  // Find the matching service item
  const service = servicesData.find(s => s.id === serviceId);

  // FAQ accordion open/close state (store index of open question, -1 if none)
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);

  if (!service) {
    return (
      <div className="bg-white text-slate-700 font-sans pt-32 pb-24 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Service Not Found</h2>
        <p className="text-slate-500">The requested service page does not exist or has moved.</p>
        <a 
          href="#services" 
          onClick={() => onNavigate('#services')}
          className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm inline-block cursor-pointer"
        >
          Return to Services Index
        </a>
      </div>
    );
  }

  const getServiceIcon = (id: string, size = "w-8 h-8") => {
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
      
      {/* Back button and breadcrumb navigation */}
      <div className="bg-slate-50 py-4 border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs">
          <a 
            href="#services" 
            onClick={() => onNavigate('#services')}
            className="flex items-center gap-1.5 font-bold text-slate-500 hover:text-blue-600 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to All Services
          </a>
          <div className="text-slate-400">
            <span>Services</span> / <span className="font-semibold text-slate-600">{service.title}</span>
          </div>
        </div>
      </div>

      {/* Service Header Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-blue-50/40 via-white to-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Header left text content */}
            <div className="lg:col-span-7 text-left space-y-6">
              <span className="bg-blue-50 text-blue-700 text-xs font-extrabold uppercase tracking-widest px-3 py-1.5 rounded-md inline-block border border-blue-100">
                {service.categoryLabel}
              </span>
              
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-slate-900 leading-tight">
                Premium {service.title} <br />
                <span className="text-blue-600">Growth Suite</span>
              </h1>
              
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl">
                {service.shortDesc}
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <a 
                  href="#get-quote"
                  onClick={() => onNavigate('#get-quote')}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg shadow-orange-500/20 hover:shadow-orange-600/30 transition-all text-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  Request Dynamic Quote
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a 
                  href="#contact"
                  onClick={() => onNavigate('#contact')}
                  className="bg-white hover:bg-slate-50 text-slate-800 font-bold px-6 py-3.5 rounded-xl border border-slate-200 shadow-sm hover:border-slate-300 transition-all text-sm inline-block"
                >
                  Speak with Specialist
                </a>
              </div>
            </div>

            {/* Header right stats box */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-xl relative overflow-hidden space-y-6">
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -z-10" />
                
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                    {getServiceIcon(service.id, "w-6 h-6")}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-900 text-sm">Campaign Target Lift</h4>
                    <p className="text-slate-400 text-xs">Proven multi-industry results</p>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-6 space-y-4">
                  <span className="text-[10px] uppercase font-extrabold tracking-wider text-slate-400 block">
                    Expected Monthly Impact Parameters
                  </span>
                  
                  <div className="grid grid-cols-3 gap-3">
                    {service.stats.map((stat, i) => (
                      <div key={i} className="text-center bg-slate-50 p-3 rounded-xl border border-slate-200/50">
                        <div className="text-base sm:text-lg font-mono font-bold text-slate-900">{stat.value}</div>
                        <div className="text-[9px] text-slate-500 font-medium leading-tight mt-1">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/50 flex items-center gap-2 text-xs text-slate-600">
                  <ShieldCheck className="w-4 h-4 text-green-500 shrink-0" />
                  <span>Standardized NDA terms available for all clients.</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* OVERVIEW SECTION */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 text-left space-y-6">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
            Overview
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {service.overview}
          </p>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="py-16 bg-slate-50 border-y border-slate-200/60">
        <div className="max-w-4xl mx-auto px-4 text-left space-y-8">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
            Expected Business Benefits
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {service.benefits.map((benefit, i) => (
              <div key={i} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                <span className="text-slate-700 text-xs sm:text-sm leading-relaxed">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORK PROCESS SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          
          <div className="max-w-2xl mx-auto space-y-4">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
              Work Process Strategy
            </h2>
            <p className="text-slate-500 text-sm">
              We execute our custom campaigns in four disciplined stages. Here is how we build:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {service.workProcess.map((proc, i) => (
              <div key={i} className="bg-slate-50 p-6 rounded-2xl border border-slate-200/80 relative space-y-3">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center font-display text-xs">
                  {proc.step}
                </div>
                <h4 className="font-display font-bold text-slate-900 text-sm sm:text-base">{proc.title}</h4>
                <p className="text-slate-500 text-xs leading-relaxed">{proc.description}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FAQ ACCORDION SECTION */}
      <section className="py-20 bg-slate-50 border-t border-slate-200/50">
        <div className="max-w-3xl mx-auto px-4 text-left space-y-10">
          
          <div className="text-center space-y-3">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm">
              Clear answers regarding campaign integrations, timelines, and reporting.
            </p>
          </div>

          <div className="space-y-4">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div 
                  key={idx}
                  className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between p-5 text-left font-display font-bold text-sm sm:text-base text-slate-900 hover:bg-slate-50/50 transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <span className="p-1.5 rounded-lg bg-slate-100 text-slate-500">
                      {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 border-t border-slate-100 leading-relaxed bg-slate-50/40">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-sky-500 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] opacity-10" />
            
            <div className="relative z-10 space-y-5">
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl">
                Ready to Deploy this Growth Suite?
              </h3>
              <p className="text-blue-50 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
                Unlock instant digital growth. Submit your budget, business details, and target goals on our premium Quote Request form today.
              </p>
              
              <div className="pt-2">
                <a 
                  href="#get-quote"
                  onClick={() => onNavigate('#get-quote')}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-3.5 rounded-xl shadow-lg shadow-orange-500/20 hover:shadow-orange-600/30 transition-all text-sm inline-block cursor-pointer"
                >
                  Book Free {service.title} Consultation
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
