import React, { useState } from 'react';
import { Calendar, CheckCircle, Calculator, Phone, Mail, ArrowRight, ShieldCheck, Sparkle } from 'lucide-react';

export default function GetQuoteView() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessType: 'startup',
    serviceNeeded: 'seo-optimization',
    budget: 'mid',
    message: ''
  });

  const [isCalculated, setIsCalculated] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const services = [
    { id: 'seo-optimization', name: 'SEO Optimization', baseCost: 15000, timeline: '3-6 months' },
    { id: 'google-ads-ppc', name: 'Google Ads PPC', baseCost: 12000, timeline: 'Immediate' },
    { id: 'content-marketing', name: 'Content Marketing', baseCost: 10000, timeline: 'Monthly recurring' },
    { id: 'social-media-marketing', name: 'Social Media Marketing', baseCost: 8000, timeline: 'Monthly recurring' },
    { id: 'email-marketing', name: 'Email Marketing', baseCost: 7500, timeline: '1-2 weeks setup' },
    { id: 'branding-strategy', name: 'Branding Strategy', baseCost: 20000, timeline: '4-6 weeks' },
    { id: 'website-development', name: 'Website Development', baseCost: 25000, timeline: '6-8 weeks' },
    { id: 'landing-page-design', name: 'Landing Page Design', baseCost: 12000, timeline: '2-3 weeks' },
    { id: 'analytics-reporting', name: 'Analytics Reporting', baseCost: 8500, timeline: '1-2 weeks setup' }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      alert("Please complete the required contact fields.");
      return;
    }

    setIsSubmitting(true);

    // Simulate database write & pricing calculation
    setTimeout(() => {
      setIsSubmitting(false);
      setIsCalculated(true);
      window.scrollTo({ top: 150, behavior: 'smooth' });
    }, 1500);
  };

  // Pricing math helper for premium dynamic dashboard feedback
  const getCalculationSummary = () => {
    const selectedService = services.find(s => s.id === formData.serviceNeeded) || services[0];
    let multiplier = 1.0;
    if (formData.budget === 'low') multiplier = 0.8;
    if (formData.budget === 'high') multiplier = 1.6;
    if (formData.budget === 'enterprise') multiplier = 2.5;

    const calculatedCost = Math.floor(selectedService.baseCost * multiplier);
    
    return {
      serviceName: selectedService.name,
      timeline: selectedService.timeline,
      estimatedPriceINR: calculatedCost,
      discountBadge: formData.budget === 'low' ? 'Standard Tier' : formData.budget === 'high' ? 'Growth Scale' : formData.budget === 'enterprise' ? 'Enterprise SLA' : 'Optimal Path'
    };
  };

  const costSummary = getCalculationSummary();

  return (
    <div className="bg-white text-slate-700 font-sans pt-24 pb-20 overflow-x-hidden">
      
      {/* Page Header */}
      <section className="bg-slate-50 py-16 border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-block bg-blue-50 text-blue-600 text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-md">
            Interactive Calculator
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-slate-900 tracking-tight">
            Get Your Premium Quote
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Fill out the details below to receive a custom performance estimation report containing budget outlines, target keyword indicators, and launch terms.
          </p>
        </div>
      </section>

      {/* Main interactive form card structure */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          
          {isCalculated ? (
            /* Pricing summary statement screen */
            <div className="bg-white border border-slate-200/80 rounded-3xl p-8 sm:p-12 shadow-2xl space-y-8 animate-in fade-in zoom-in-95 duration-400 text-left">
              
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6">
                <div>
                  <div className="flex items-center gap-1.5 text-blue-600 font-bold text-xs uppercase tracking-wider mb-1">
                    <Sparkle className="w-3.5 h-3.5 fill-blue-600" /> Dynamic Proposal Generated
                  </div>
                  <h3 className="font-display font-black text-2xl text-slate-900">SureTech Estimation Summary</h3>
                </div>
                <div className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1.5 rounded-full">
                  Status: Hand-off Ready
                </div>
              </div>

              {/* Grid with estimation items */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-slate-50 p-6 rounded-2xl border border-slate-200/50">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-extrabold tracking-wider text-slate-400 block">Requested Solution:</span>
                  <span className="text-sm sm:text-base font-bold text-slate-800">{costSummary.serviceName}</span>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-extrabold tracking-wider text-slate-400 block">Pricing Program Mode:</span>
                  <span className="text-sm sm:text-base font-bold text-slate-800">{costSummary.discountBadge}</span>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-extrabold tracking-wider text-slate-400 block">Target Deployment Timeline:</span>
                  <span className="text-sm sm:text-base font-bold text-slate-800">{costSummary.timeline}</span>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-extrabold tracking-wider text-slate-400 block">Base Investment Recommendation:</span>
                  <span className="text-base sm:text-lg font-mono font-bold text-blue-600">₹{costSummary.estimatedPriceINR.toLocaleString()}/mo</span>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-display font-bold text-slate-900 text-sm">Next Step Verification Actions</h4>
                <div className="space-y-3 text-xs sm:text-sm text-slate-600">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                    <span>A dedicated sales manager is compiling a tailored SEO/speed diagnostic check.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                    <span>You will receive an invite to a private Slack communication space via <span className="font-semibold text-slate-800">{formData.email}</span>.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                    <span>We will confirm campaign parameters via a WhatsApp sync at <span className="font-semibold text-slate-800">{formData.phone}</span>.</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 flex flex-wrap gap-4 justify-between items-center text-xs">
                <span className="text-slate-400">Proposal Reference ID: ST-{Math.floor(1000 + Math.random() * 9000)}</span>
                
                <div className="flex gap-3">
                  <button
                    onClick={() => setIsCalculated(false)}
                    className="border border-slate-200 hover:bg-slate-50 text-slate-800 px-4 py-2 rounded-xl font-bold transition-all cursor-pointer"
                  >
                    Recalculate Cost
                  </button>
                  <a
                    href="#contact"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl font-bold transition-all inline-block"
                  >
                    Confirm & Proceed
                  </a>
                </div>
              </div>

            </div>
          ) : (
            /* The Interactive Form block */
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xl text-left relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/50 rounded-full blur-3xl -z-10" />
              
              <div className="flex items-center gap-3 mb-8 border-b border-slate-100 pb-5">
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                  <Calculator className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900">Custom Proposal Form</h3>
                  <p className="text-slate-500 text-xs">Select your parameters to calculate dynamic cost metrics.</p>
                </div>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-6">
                
                {/* Section 1: Contact Details */}
                <div className="space-y-4">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 border-b border-slate-50 pb-1.5">
                    Step 1: Contact Information
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-600 uppercase">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="e.g. Ramesh Patel"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-600 uppercase">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="e.g. ramesh@enterprise.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-600 uppercase">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="e.g. 9876543210"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Section 2: Business & Service Details */}
                <div className="space-y-4 pt-4">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 border-b border-slate-50 pb-1.5">
                    Step 2: Campaign Parameters
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-600 uppercase">
                        Business Type
                      </label>
                      <select
                        name="businessType"
                        value={formData.businessType}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                      >
                        <option value="startup">Startup / Early Venture</option>
                        <option value="sme">Small / Medium Business</option>
                        <option value="enterprise">Corporate Enterprise</option>
                        <option value="ecommerce">E-Commerce Brand</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-600 uppercase">
                        Service Needed
                      </label>
                      <select
                        name="serviceNeeded"
                        value={formData.serviceNeeded}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                      >
                        {services.map(s => (
                          <option key={s.id} value={s.id}>{s.name}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-600 uppercase">
                        Target Budget Tier
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-semibold text-blue-600"
                      >
                        <option value="low">Standard Entry Plan</option>
                        <option value="mid">Optimal Scale Plan (Recommended)</option>
                        <option value="high">Premium Acceleration Plan</option>
                        <option value="enterprise">Custom Enterprise Plan</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Section 3: Messages */}
                <div className="space-y-1.5 pt-2">
                  <label className="text-xs font-bold text-slate-600 uppercase">
                    Message / Growth Obstacles
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Briefly tell us about your current roadblocks, search engine issues, or required features..."
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all resize-none"
                  />
                </div>

                {/* Submit button layout */}
                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <ShieldCheck className="w-5 h-5 text-green-500 shrink-0" />
                    <span>Your contact details are safeguarded and never shared with third parties.</span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-lg shadow-orange-500/20 hover:shadow-orange-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? 'Calculating Quote...' : 'Calculate Interactive Quote'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </form>
            </div>
          )}

        </div>
      </section>

    </div>
  );
}
