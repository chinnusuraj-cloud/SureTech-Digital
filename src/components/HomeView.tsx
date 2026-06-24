import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, Target, FileText, Rocket, Mail, Sparkles, 
  Globe, Layout, BarChart, Users, Award, ShieldCheck, 
  Clock, ArrowRight, ChevronLeft, ChevronRight, MessageSquare, 
  CheckCircle, Play, Sparkle
} from 'lucide-react';
import { servicesData, portfolioItems, testimonials, clientLogos } from '../data';
import DashboardIllustration from './DashboardIllustration';

interface HomeViewProps {
  onNavigate: (hash: string) => void;
}

export default function HomeView({ onNavigate }: HomeViewProps) {
  // Testimonial Slider State
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  
  // Custom Stats Counter State
  const [stats, setStats] = useState({ clients: 0, campaigns: 0, reach: 0 });

  useEffect(() => {
    // Smooth count-up effect
    const duration = 2000;
    const steps = 50;
    const intervalTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setStats({
        clients: Math.min(100, Math.floor((100 / steps) * step)),
        campaigns: Math.min(500, Math.floor((500 / steps) * step)),
        reach: Math.min(100, Math.floor((100 / steps) * step)) // Representing '1.0M+'
      });

      if (step >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  const handleNextTestimonial = () => {
    setActiveTestimonial(prev => (prev + 1) % testimonials.length);
  };

  const handlePrevTestimonial = () => {
    setActiveTestimonial(prev => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Helper to map Lucide Icons to services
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
      default: return <Sparkles className={`${size} text-slate-500`} />;
    }
  };

  // Pick up to 8 core services for Section 4 cards as requested
  const coreServices = servicesData.slice(0, 8);

  return (
    <div className="bg-white text-slate-700 overflow-x-hidden pt-16">
      
      {/* SECTION 1 — HERO SECTION */}
      <section className="relative py-20 lg:py-28 bg-gradient-to-b from-blue-50/50 via-white to-white">
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-70" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column Text content */}
            <div className="lg:col-span-7 text-left space-y-6">
              <div className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-800 text-xs font-semibold px-3 py-1.5 rounded-full border border-blue-100">
                <Sparkle className="w-3.5 h-3.5 fill-blue-800 animate-spin" />
                <span>Premier Growth Partner in Visakhapatnam</span>
              </div>
              
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-slate-900 leading-tight">
                Grow Your Business With <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700">
                  Smart Digital Marketing
                </span> <br />
                Solutions
              </h1>
              
              <p className="font-sans text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
                We help businesses scale faster with performance-driven marketing, modern web solutions, and proven digital growth strategies.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-2">
                <a 
                  href="#get-quote"
                  onClick={() => onNavigate('#get-quote')}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-orange-500/25 hover:shadow-orange-600/35 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 group cursor-pointer"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <a 
                  href="#contact"
                  onClick={() => onNavigate('#contact')}
                  className="bg-white hover:bg-slate-50 text-slate-800 font-bold px-7 py-3.5 rounded-xl border border-slate-200 shadow-sm hover:border-slate-300 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
                >
                  Free Consultation
                </a>
              </div>

              {/* Highlights badge block */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-100 max-w-md">
                <div>
                  <h4 className="text-xl font-bold text-slate-900">4.9/5</h4>
                  <p className="text-[11px] text-slate-500">Google Customer Rating</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900">98%</h4>
                  <p className="text-[11px] text-slate-500">Retention & Satisfaction</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900">100%</h4>
                  <p className="text-[11px] text-slate-500">ROI-focused delivery</p>
                </div>
              </div>
            </div>

            {/* Right Column Dashboard Illustration */}
            <div className="lg:col-span-5 relative">
              <DashboardIllustration />
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2 — TRUSTED BY */}
      <section className="py-8 bg-slate-50 border-y border-slate-200/60 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold tracking-wider text-slate-400 uppercase mb-5">
            TRUSTED BY VENTURES & GROWING STARTUPS WORLDWIDE
          </p>
          
          {/* Logo Ticker Container */}
          <div className="relative flex items-center justify-around flex-wrap gap-y-4 gap-x-8">
            {clientLogos.map((client, idx) => (
              <div 
                key={idx} 
                className="font-display font-black text-slate-400 hover:text-blue-600 text-sm sm:text-base tracking-widest transition-colors duration-300 select-none flex items-center gap-1.5"
              >
                <span>{client.logo}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — ABOUT PREVIEW */}
      <section id="about-preview" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Visual block left side */}
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-60" />
              <div className="relative bg-gradient-to-tr from-blue-600 to-sky-500 rounded-2xl p-8 text-white shadow-xl overflow-hidden group">
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] opacity-10" />
                
                <h3 className="text-2xl font-display font-extrabold mb-4">Driving Measurable Results Since Day One.</h3>
                <p className="text-blue-50 text-sm leading-relaxed mb-6">
                  We don't settle for simple cosmetic traffic. We focus on conversion optimization, absolute tracking attribution, and maximizing Return on Investment for every ad cent.
                </p>

                <div className="space-y-3">
                  {[
                    'Over 10+ core industries scaled with success.',
                    'Data-centric team with Google and Meta certs.',
                    'Dedicated account dashboard and support.'
                  ].map((text, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-semibold text-blue-100">
                      <CheckCircle className="w-4 h-4 text-orange-400 shrink-0" />
                      <span>{text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Text block right side */}
            <div className="space-y-6 text-left">
              <div className="inline-block bg-blue-50 text-blue-600 text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-md">
                Who We Are
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 leading-tight">
                We Build Digital Frameworks That Capture Market Share
              </h2>
              <p className="font-sans text-slate-600 leading-relaxed text-sm sm:text-base">
                SureTech Digital is a results-focused digital agency helping businesses grow online through innovative marketing strategies, modern web development, and scalable digital solutions. Our team takes ownership of your marketing pipelines to convert clicks into enterprise revenue.
              </p>
              
              <div className="pt-4">
                <a 
                  href="#about"
                  onClick={() => onNavigate('#about')}
                  className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-6 py-3 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer"
                >
                  Learn More About Us
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 4 — SERVICES SECTION */}
      <section className="py-20 bg-slate-50 border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="max-w-2xl mx-auto space-y-4 mb-14">
            <div className="inline-block bg-blue-50 text-blue-600 text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-md">
              Our Expertise
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">
              High-Impact Growth Services
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              From organic keyword dominance to custom web platforms and email drip cycles, we execute full-funnel strategies.
            </p>
          </div>

          {/* Core Services grid (8 items as explicitly requested) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreServices.map((service) => (
              <a 
                key={service.id}
                href={`#services/${service.id}`}
                onClick={() => onNavigate(`#services/${service.id}`)}
                className="bg-white p-6 rounded-2xl border border-slate-200/70 text-left hover:border-blue-500 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  {/* Icon Block */}
                  <div className="w-12 h-12 rounded-xl bg-blue-50 group-hover:bg-blue-600/10 flex items-center justify-center mb-5 transition-colors">
                    {getServiceIcon(service.id, "w-6 h-6")}
                  </div>
                  
                  {/* Category */}
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400 block mb-1">
                    {service.categoryLabel}
                  </span>
                  
                  {/* Title */}
                  <h3 className="font-display font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-2 text-base">
                    {service.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-slate-500 text-xs leading-relaxed line-clamp-3">
                    {service.shortDesc}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-bold text-blue-600 pt-5 mt-4 border-t border-slate-100 group-hover:gap-2.5 transition-all">
                  <span>Explore Service Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </a>
            ))}
          </div>

          <div className="mt-10">
            <a 
              href="#services"
              onClick={() => onNavigate('#services')}
              className="text-sm font-bold text-blue-600 hover:text-blue-700 hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              Browse All Services & Packages →
            </a>
          </div>

        </div>
      </section>

      {/* SECTION 5 — WHY CHOOSE US */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-2xl mx-auto text-center space-y-4 mb-14">
            <div className="inline-block bg-blue-50 text-blue-600 text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-md">
              Our Advantages
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">
              Why Strategic Partners Choose SureTech
            </h2>
            <p className="text-slate-600 text-sm">
              We look beyond superficial vanity metrics to establish core performance indicators that improve bottom line revenue.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1 */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/60 text-left space-y-4 hover:bg-blue-50/40 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-slate-900 text-base">Expert Team</h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                Work directly with senior Google and Meta certified campaign strategists and full-stack developers.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/60 text-left space-y-4 hover:bg-blue-50/40 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-sky-100 flex items-center justify-center text-sky-600">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-slate-900 text-base">ROI Driven Strategy</h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                Every optimization pipeline we run maps down to high quality leads, click-through optimization, and organic asset wealth.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/60 text-left space-y-4 hover:bg-blue-50/40 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center text-orange-600">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-slate-900 text-base">Proven Results</h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                Explore our documented case studies showcasing multi-fold lifts in organic traffic and paid search conversions.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/60 text-left space-y-4 hover:bg-blue-50/40 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-slate-900 text-base">24/7 Support</h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                Enjoy seamless Slack and email access to your growth account manager with monthly live reporting syncs.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 6 — HOW WE WORK */}
      <section className="py-20 bg-slate-50 border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-2xl mx-auto text-center space-y-4 mb-16">
            <div className="inline-block bg-blue-50 text-blue-600 text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-md">
              Our Roadmap
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">
              The 4-Step SureTech Pipeline
            </h2>
            <p className="text-slate-600 text-sm">
              A structured, connected, transparent process engineered to minimize risk and accelerate results.
            </p>
          </div>

          {/* Connected timeline layout */}
          <div className="relative">
            {/* Horizontal connection line for desktop */}
            <div className="hidden lg:block absolute top-1/2 left-12 right-12 h-0.5 bg-gradient-to-r from-blue-200 via-sky-300 to-orange-200 -translate-y-8" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
              
              {/* Step 1 */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:scale-[1.02] transition-all relative text-left">
                <div className="absolute -top-4 -left-4 w-9 h-9 rounded-full bg-blue-600 text-white font-black flex items-center justify-center font-display text-sm">
                  1
                </div>
                <div className="text-slate-400 font-extrabold text-xs uppercase tracking-wider mb-2 font-mono">
                  Phase 01
                </div>
                <h3 className="font-display font-bold text-slate-900 text-base mb-2">Research</h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  We audit your current tech, parse keyword demand curves, and dissect your primary digital competitors.
                </p>
              </div>

              {/* Step 2 */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:scale-[1.02] transition-all relative text-left">
                <div className="absolute -top-4 -left-4 w-9 h-9 rounded-full bg-sky-500 text-white font-black flex items-center justify-center font-display text-sm">
                  2
                </div>
                <div className="text-slate-400 font-extrabold text-xs uppercase tracking-wider mb-2 font-mono">
                  Phase 02
                </div>
                <h3 className="font-display font-bold text-slate-900 text-base mb-2">Strategy</h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  We construct custom campaign templates, define tracking parameters, and plan visual themes.
                </p>
              </div>

              {/* Step 3 */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:scale-[1.02] transition-all relative text-left">
                <div className="absolute -top-4 -left-4 w-9 h-9 rounded-full bg-blue-600 text-white font-black flex items-center justify-center font-display text-sm">
                  3
                </div>
                <div className="text-slate-400 font-extrabold text-xs uppercase tracking-wider mb-2 font-mono">
                  Phase 03
                </div>
                <h3 className="font-display font-bold text-slate-900 text-base mb-2">Execute</h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Our content and coding specialists write copywriting, publish landing pages, and launch paid bids.
                </p>
              </div>

              {/* Step 4 */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:scale-[1.02] transition-all relative text-left">
                <div className="absolute -top-4 -left-4 w-9 h-9 rounded-full bg-orange-500 text-white font-black flex items-center justify-center font-display text-sm">
                  4
                </div>
                <div className="text-slate-400 font-extrabold text-xs uppercase tracking-wider mb-2 font-mono">
                  Phase 04
                </div>
                <h3 className="font-display font-bold text-slate-900 text-base mb-2">Grow</h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  We evaluate daily looker dashboards, prune bid waste, and continuously double down on high conversion channels.
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* SECTION 7 — PORTFOLIO */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="max-w-2xl mx-auto space-y-4 mb-14">
            <div className="inline-block bg-blue-50 text-blue-600 text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-md">
              Case Studies
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">
              Proven Digital Success Stories
            </h2>
            <p className="text-slate-600 text-sm">
              We deliver elite solutions across performance marketing campaigns, custom website developments, and search authority.
            </p>
          </div>

          {/* Quick Portfolio Grid preview (4 items) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            {portfolioItems.slice(0, 4).map((project) => (
              <div 
                key={project.id}
                className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden group hover:shadow-lg transition-all"
              >
                <div className="h-56 relative overflow-hidden bg-slate-200">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/65 via-transparent to-transparent opacity-80" />
                  
                  {/* Category badge */}
                  <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-slate-900 text-[10px] font-bold px-2.5 py-1 rounded-md">
                    {project.category}
                  </span>
                </div>
                
                <div className="p-6 space-y-3">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                    Client: {project.client}
                  </span>
                  
                  <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights Metric badge */}
                  <div className="p-3 bg-blue-50 rounded-xl border border-blue-100 flex items-center justify-between text-xs">
                    <span className="font-bold text-blue-800">Result Metric:</span>
                    <span className="font-mono font-bold text-slate-800">{project.metrics}</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="text-[9px] font-semibold text-slate-500 bg-slate-200/55 px-2 py-0.5 rounded">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <a 
              href="#portfolio"
              onClick={() => onNavigate('#portfolio')}
              className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-6 py-3 rounded-xl shadow-md cursor-pointer"
            >
              Explore Full Case Studies Library
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>
      </section>

      {/* SECTION 8 — TESTIMONIALS */}
      <section className="py-20 bg-slate-50 border-y border-slate-200/60">
        <div className="max-w-4xl mx-auto px-4 text-center">
          
          <div className="space-y-4 mb-10">
            <div className="inline-block bg-blue-50 text-blue-600 text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-md">
              Client Feedback
            </div>
            <h2 className="font-display font-extrabold text-3xl text-slate-900">
              What Our Partners Say
            </h2>
          </div>

          {/* Interactive Testimonial Slider */}
          <div className="bg-white p-8 sm:p-12 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden min-h-[250px] flex flex-col justify-between">
            
            <span className="text-7xl font-serif text-blue-100 absolute top-4 left-6 select-none leading-none">“</span>
            
            <div className="relative z-10">
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed italic mb-8">
                {testimonials[activeTestimonial].quote}
              </p>
              
              <div className="flex items-center justify-center gap-3">
                <img 
                  src={testimonials[activeTestimonial].image} 
                  alt={testimonials[activeTestimonial].name}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border-2 border-blue-500"
                />
                <div className="text-left">
                  <h4 className="font-display font-bold text-slate-900 text-sm">
                    {testimonials[activeTestimonial].name}
                  </h4>
                  <p className="text-slate-400 text-xs">
                    {testimonials[activeTestimonial].role} — <span className="font-semibold text-blue-600">{testimonials[activeTestimonial].company}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Slider Dots & Buttons */}
            <div className="flex items-center justify-between mt-8 border-t border-slate-100 pt-5">
              <div className="flex gap-1.5">
                {testimonials.map((_, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveTestimonial(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${
                      idx === activeTestimonial ? 'bg-blue-600 w-5' : 'bg-slate-300'
                    }`}
                  />
                ))}
              </div>
              
              <div className="flex gap-2">
                <button 
                  onClick={handlePrevTestimonial}
                  className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors focus:outline-none"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button 
                  onClick={handleNextTestimonial}
                  className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors focus:outline-none"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 9 — STATS COUNTER */}
      <section className="py-16 bg-blue-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] opacity-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            
            {/* Stat 1 */}
            <div className="space-y-2">
              <div className="text-4xl sm:text-5xl font-display font-extrabold tracking-tight">
                {stats.clients}+
              </div>
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-100">
                ACTIVE CORPORATE CLIENTS
              </p>
              <p className="text-xs text-blue-100/75 max-w-xs mx-auto">
                Helping businesses in tech, real estate, manufacturing, and local services scale.
              </p>
            </div>

            {/* Stat 2 */}
            <div className="space-y-2 border-y md:border-y-0 md:border-x border-blue-500/40 py-6 md:py-0">
              <div className="text-4xl sm:text-5xl font-display font-extrabold tracking-tight">
                {stats.campaigns}+
              </div>
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-100">
                CAMPAIGNS LAUNCHED
              </p>
              <p className="text-xs text-blue-100/75 max-w-xs mx-auto">
                Performance driven search engine optimizations and hyper targeted PPC ad flows.
              </p>
            </div>

            {/* Stat 3 */}
            <div className="space-y-2">
              <div className="text-4xl sm:text-5xl font-display font-extrabold tracking-tight">
                {(stats.reach / 100).toFixed(1)}M+
              </div>
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-100">
                TOTAL DIGITAL AUDIENCE REACH
              </p>
              <p className="text-xs text-blue-100/75 max-w-xs mx-auto">
                Elevating overall click-through ratios and driving transactional site impressions.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 10 — CTA BANNER */}
      <section className="py-20 bg-white relative">
        <div className="max-w-5xl mx-auto px-4 text-center">
          
          <div className="bg-slate-50 border border-slate-200/80 rounded-3xl p-10 sm:p-14 relative overflow-hidden shadow-sm">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-100/40 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-100/30 rounded-full blur-3xl" />
            
            <div className="relative z-10 space-y-6">
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">
                Ready To Grow Your Business?
              </h2>
              <p className="text-slate-600 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
                Book a customized strategic audit with our core execution team. We will review your speed scores, keyword spaces, and competitors free of charge.
              </p>
              
              <div className="pt-2 flex flex-wrap justify-center gap-4">
                <a 
                  href="#get-quote"
                  onClick={() => onNavigate('#get-quote')}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-orange-500/20 hover:shadow-orange-600/30 transition-all cursor-pointer"
                >
                  Book Free Consultation
                </a>
                <a 
                  href="#contact"
                  onClick={() => onNavigate('#contact')}
                  className="bg-white hover:bg-slate-50 text-slate-800 font-bold px-7 py-3.5 rounded-xl border border-slate-200 shadow-sm hover:border-slate-300 transition-all cursor-pointer"
                >
                  Contact Our Team
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
