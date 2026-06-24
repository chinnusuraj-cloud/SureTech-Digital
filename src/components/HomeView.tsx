import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, Target, FileText, Rocket, Mail, Sparkles, 
  Globe, Layout, BarChart, Users, Award, ShieldCheck, 
  Clock, ArrowRight, ChevronLeft, ChevronRight, MessageSquare, 
  CheckCircle, Play, Sparkle, Star, Quote
} from 'lucide-react';
import { servicesData, portfolioItems, testimonials, clientLogos } from '../data';
import DashboardIllustration from './DashboardIllustration';

interface HomeViewProps {
  onNavigate: (hash: string) => void;
}

const cardVariants = {
  initial: { 
    y: 0, 
    borderColor: "rgba(226, 232, 240, 0.7)", 
    boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)" 
  },
  hover: { 
    y: -8, 
    borderColor: "#3b82f6", 
    boxShadow: "0 20px 25px -5px rgba(59, 130, 246, 0.12), 0 10px 10px -5px rgba(59, 130, 246, 0.04)",
    transition: { type: "spring", stiffness: 350, damping: 22 }
  }
};

const iconContainerVariants = {
  initial: { 
    scale: 1,
    backgroundColor: "#eff6ff", 
    rotate: 0
  },
  hover: { 
    scale: 1.1,
    backgroundColor: "rgba(59, 130, 246, 0.12)", 
    rotate: 6,
    transition: { type: "spring", stiffness: 300, damping: 15 }
  }
};

const arrowVariants = {
  initial: { x: 0 },
  hover: { 
    x: 6,
    transition: { type: "spring", stiffness: 300, damping: 15 }
  }
};

export default function HomeView({ onNavigate }: HomeViewProps) {
  // Testimonial Slider State
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  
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
        clients: Math.min(124, Math.floor((124 / steps) * step)),
        campaigns: Math.min(480, Math.floor((480 / steps) * step)),
        reach: Math.min(98, Math.floor((98 / steps) * step))
      });

      if (step >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  const handleNextTestimonial = () => {
    setDirection(1);
    setActiveTestimonial(prev => (prev + 1) % testimonials.length);
  };

  const handlePrevTestimonial = () => {
    setDirection(-1);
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
              <motion.div 
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-800 text-xs font-semibold px-3 py-1.5 rounded-full border border-blue-100"
              >
                <Sparkle className="w-3.5 h-3.5 fill-blue-800 animate-spin" />
                <span>Premier Growth Partner in Visakhapatnam</span>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-slate-900 leading-tight"
              >
                Grow Your Business With <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700">
                  Smart Digital Marketing
                </span> <br />
                Solutions
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
                className="font-sans text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed"
              >
                We help businesses scale faster with performance-driven marketing, modern web solutions, and proven digital growth strategies.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.45, ease: "easeOut" }}
                className="flex flex-wrap gap-4 pt-2"
              >
                <motion.a 
                  href="#get-quote"
                  onClick={() => onNavigate('#get-quote')}
                  whileHover={{ scale: 1.03, y: -2, boxShadow: "0 12px 24px -10px rgba(249, 115, 22, 0.5)" }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-orange-500/25 hover:shadow-orange-600/35 transition-all duration-300 flex items-center gap-2 group cursor-pointer"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.a>
                <motion.a 
                  href="#contact"
                  onClick={() => onNavigate('#contact')}
                  whileHover={{ scale: 1.03, y: -2, backgroundColor: "#f8fafc" }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="bg-white hover:bg-slate-50 text-slate-800 font-bold px-7 py-3.5 rounded-xl border border-slate-200 shadow-sm hover:border-slate-300 transition-all duration-300 flex items-center gap-2 cursor-pointer"
                >
                  Free Consultation
                </motion.a>
              </motion.div>

              {/* Highlights badge block */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.65 }}
                className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-100 max-w-md"
              >
                <div>
                  <h4 className="text-xl font-bold text-slate-900">4.9/5</h4>
                  <p className="text-[11px] text-slate-500">Google & Clutch Rating</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900">98.7%</h4>
                  <p className="text-[11px] text-slate-500">Client Retention Rate</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900">4.8x</h4>
                  <p className="text-[11px] text-slate-500">Average Campaign ROI</p>
                </div>
              </motion.div>
            </div>

            {/* Right Column Dashboard Illustration */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ 
                opacity: 1, 
                scale: 1,
                y: [0, -12, 0]
              }}
              transition={{
                opacity: { duration: 0.8 },
                scale: { duration: 0.8 },
                y: {
                  repeat: Infinity,
                  duration: 6,
                  ease: "easeInOut"
                }
              }}
              className="lg:col-span-5 relative"
            >
              <DashboardIllustration />
            </motion.div>

          </div>
        </div>
      </section>

      {/* SECTION 2 — TRUSTED BY & CREDENTIALS */}
      <section className="py-14 bg-slate-50 border-y border-slate-200/60 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Column: Client Logos */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2 text-left">
                <span className="text-[10px] uppercase font-bold tracking-widest text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
                  ESTABLISHED ACCREDITATION
                </span>
                <h3 className="text-slate-900 font-display font-bold text-lg sm:text-xl">
                  Trusted by Growth-Focused Brands & Ventures
                </h3>
              </div>
              
              {/* Premium Grayscale Logo Cards Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {clientLogos.map((client, idx) => (
                  <motion.div 
                    key={idx}
                    whileHover={{ 
                      scale: 1.02, 
                      backgroundColor: "#ffffff",
                      borderColor: "rgba(59, 130, 246, 0.3)",
                      boxShadow: "0 10px 15px -3px rgba(59, 130, 246, 0.05)"
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                    className="bg-white/40 border border-slate-200/60 rounded-xl p-4 flex items-center justify-center transition-all select-none h-14"
                  >
                    <span className="font-display font-black text-slate-400 hover:text-blue-600 text-sm tracking-wider transition-colors duration-300 flex items-center gap-1.5">
                      {client.logo}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right Column: Client Success Badges & Certifications */}
            <div className="lg:col-span-5 bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-5 text-left relative">
              <div className="absolute -top-3 right-4 bg-orange-500 text-white text-[9px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                OFFICIAL PARTNERS
              </div>
              
              <h4 className="font-display font-bold text-slate-900 text-xs tracking-wide uppercase">
                Agency Credentials & Badges
              </h4>
              
              <div className="space-y-4">
                {/* Badge 1 */}
                <div className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                    <Award className="w-5 h-5 fill-blue-50" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-slate-900">Google Premier Partner 2026</div>
                    <div className="text-[11px] text-slate-500">Top 3% tier ranking representing certified search & display competence.</div>
                  </div>
                </div>

                {/* Badge 2 */}
                <div className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                  <div className="w-10 h-10 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 shrink-0">
                    <ShieldCheck className="w-5 h-5 fill-sky-50" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-slate-900">Meta Business Partner</div>
                    <div className="text-[11px] text-slate-500">Certified professionals driving hyper-optimized paid media strategies.</div>
                  </div>
                </div>

                {/* Badge 3 */}
                <div className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                    <CheckCircle className="w-5 h-5 fill-emerald-50" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-slate-900">98.7% Verified Client Satisfaction</div>
                    <div className="text-[11px] text-slate-500">Independently audited retainer feedback score from 124+ active brands.</div>
                  </div>
                </div>
              </div>
            </div>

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
              <motion.a 
                key={service.id}
                href={`#services/${service.id}`}
                onClick={() => onNavigate(`#services/${service.id}`)}
                variants={cardVariants}
                initial="initial"
                whileHover="hover"
                className="bg-white p-6 rounded-2xl border text-left flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  {/* Icon Block */}
                  <motion.div 
                    variants={iconContainerVariants}
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  >
                    {getServiceIcon(service.id, "w-6 h-6")}
                  </motion.div>
                  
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

                <div className="flex items-center gap-1.5 text-xs font-bold text-blue-600 pt-5 mt-4 border-t border-slate-100 transition-all">
                  <span>Explore Service Details</span>
                  <motion.div variants={arrowVariants} className="flex items-center">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </motion.div>
                </div>
              </motion.a>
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
      <section className="py-24 bg-slate-50 border-y border-slate-200/60 relative overflow-hidden">
        {/* Ambient subtle background glow to make it premium */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-100/30 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 relative z-10">
          
          <div className="space-y-4 mb-14 text-center">
            <div className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-full border border-blue-100">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>Client Success Stories</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Proven Impact From Industry Leaders
            </h2>
            <p className="text-slate-500 text-sm max-w-xl mx-auto">
              We measure our success by the growth of our partners. Here is what leading executives say about SureTech's ROI-driven strategy.
            </p>
          </div>

          {/* Premium Interactive Testimonial Slider Container */}
          <div className="relative bg-white p-6 sm:p-12 rounded-3xl border border-slate-200/80 shadow-xl shadow-slate-100/50 min-h-[420px] sm:min-h-[380px] flex flex-col justify-between overflow-hidden">
            
            {/* Elegant Quote marks */}
            <div className="absolute top-6 right-8 text-blue-50 opacity-80 pointer-events-none select-none">
              <Quote className="w-24 h-24 fill-current transform scale-x-[-1]" />
            </div>

            {/* Verification badge & Stars */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6 mb-6 relative z-10">
              <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-emerald-100/80 self-start">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 fill-current" />
                <span>Verified Business Success</span>
              </div>
              
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
                <span className="text-xs font-bold text-slate-500 ml-1.5">5.0 Rating</span>
              </div>
            </div>

            {/* Core slider section */}
            <div className="relative flex-grow flex flex-col justify-center py-2 z-10">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={activeTestimonial}
                  custom={direction}
                  variants={{
                    enter: (dir: number) => ({
                      x: dir > 0 ? 120 : -120,
                      opacity: 0,
                      scale: 0.98
                    }),
                    center: {
                      x: 0,
                      opacity: 1,
                      scale: 1
                    },
                    exit: (dir: number) => ({
                      x: dir < 0 ? 120 : -120,
                      opacity: 0,
                      scale: 0.98
                    })
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 28 },
                    opacity: { duration: 0.25 },
                    scale: { duration: 0.25 }
                  }}
                  className="flex flex-col justify-between h-full space-y-6"
                >
                  <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-sans font-normal italic text-left max-w-3xl">
                    " {testimonials[activeTestimonial].quote} "
                  </p>
                  
                  {/* User Profile Info */}
                  <div className="flex items-center gap-4 pt-4">
                    <div className="relative">
                      <img 
                        src={testimonials[activeTestimonial].image} 
                        alt={testimonials[activeTestimonial].name}
                        referrerPolicy="no-referrer"
                        className="w-14 h-14 rounded-full object-cover border-2 border-blue-500 shadow-md"
                      />
                      <div className="absolute -bottom-1 -right-1 bg-blue-600 text-white rounded-full p-1 shadow-sm border border-white">
                        <MessageSquare className="w-2.5 h-2.5 fill-current" />
                      </div>
                    </div>
                    <div className="text-left">
                      <h4 className="font-display font-extrabold text-slate-950 text-base">
                        {testimonials[activeTestimonial].name}
                      </h4>
                      <p className="text-slate-500 text-xs sm:text-sm">
                        {testimonials[activeTestimonial].role} — <span className="font-bold text-blue-600">{testimonials[activeTestimonial].company}</span>
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Custom Modern Slider Nav Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mt-8 pt-6 border-t border-slate-100 gap-4 relative z-10">
              
              {/* Pagination indicators */}
              <div className="flex gap-2 items-center">
                {testimonials.map((_, idx) => (
                  <button 
                    key={idx}
                    onClick={() => {
                      setDirection(idx > activeTestimonial ? 1 : -1);
                      setActiveTestimonial(idx);
                    }}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === activeTestimonial 
                        ? 'bg-blue-600 w-8 shadow-sm shadow-blue-600/20' 
                        : 'bg-slate-200 hover:bg-slate-300 w-2'
                    }`}
                  />
                ))}
              </div>
              
              {/* Previous / Next buttons */}
              <div className="flex items-center gap-2.5">
                <button 
                  onClick={handlePrevTestimonial}
                  aria-label="Previous testimonial"
                  className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 shadow-sm flex items-center justify-center transition-all hover:border-slate-300 active:scale-95 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button 
                  onClick={handleNextTestimonial}
                  aria-label="Next testimonial"
                  className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 shadow-sm flex items-center justify-center transition-all hover:border-slate-300 active:scale-95 cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

          </div>

          {/* Under-slider Trust elements */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-medium">
            <span className="flex items-center gap-1">
              <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
              100% Client Retention Rate
            </span>
            <span className="hidden sm:inline text-slate-300">•</span>
            <span className="flex items-center gap-1">
              <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
              Average ROI of 4.2x Managed Spend
            </span>
            <span className="hidden sm:inline text-slate-300">•</span>
            <span className="flex items-center gap-1">
              <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
              Google & Meta Certified Team
            </span>
          </div>

        </div>
      </section>

      {/* SECTION 9 — STATS COUNTER */}
      <section className="py-16 bg-blue-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] opacity-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            
            {/* Stat 1: Clients */}
            <div className="space-y-2">
              <div className="text-4xl sm:text-5xl font-display font-extrabold tracking-tight">
                {stats.clients}+
              </div>
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-100">
                ACTIVE ENTERPRISE BRANDS
              </p>
              <p className="text-xs text-blue-100/75 max-w-xs mx-auto">
                Powering market leaders across Fintech, Logistics, Healthcare, and E-commerce domains.
              </p>
            </div>

            {/* Stat 2: Average ROAS */}
            <div className="space-y-2 border-y md:border-y-0 md:border-x border-blue-500/40 py-6 md:py-0">
              <div className="text-4xl sm:text-5xl font-display font-extrabold tracking-tight">
                {((stats.campaigns / 100)).toFixed(1)}x
              </div>
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-100">
                AVERAGE CAMPAIGN ROAS
              </p>
              <p className="text-xs text-blue-100/75 max-w-xs mx-auto">
                Directly driven by automated high-quality search ads, negative keyword filters, and smart bidding.
              </p>
            </div>

            {/* Stat 3: Client Retention (Satisfaction Percentage) */}
            <div className="space-y-2">
              <div className="text-4xl sm:text-5xl font-display font-extrabold tracking-tight">
                {(stats.reach + 0.7).toFixed(1)}%
              </div>
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-100">
                CLIENT RETENTION RATE
              </p>
              <p className="text-xs text-blue-100/75 max-w-xs mx-auto">
                Independently verified satisfaction ranking demonstrating high trust and long-term delivery.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 10 — CTA BANNER */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4">
          
          <div className="bg-slate-900 rounded-3xl p-8 sm:p-16 relative overflow-hidden shadow-2xl border border-slate-800">
            {/* Ambient Background Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-20" />
            
            {/* Animated Glow Blobs */}
            <motion.div 
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.45, 0.3],
                x: [0, 20, 0],
                y: [0, -20, 0]
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -top-12 -right-12 w-64 h-64 bg-blue-600/30 rounded-full blur-3xl pointer-events-none" 
            />
            <motion.div 
              animate={{ 
                scale: [1, 1.3, 1],
                opacity: [0.2, 0.35, 0.2],
                x: [0, -30, 0],
                y: [0, 15, 0]
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -bottom-20 -left-12 w-80 h-80 bg-orange-500/20 rounded-full blur-3xl pointer-events-none" 
            />

            <div className="relative z-10 text-center space-y-8 max-w-3xl mx-auto">
              {/* Trust Badge */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-1.5 bg-blue-500/10 text-blue-400 text-xs font-semibold px-4 py-1.5 rounded-full border border-blue-500/20"
              >
                <Sparkles className="w-3.5 h-3.5 fill-blue-400/20 animate-pulse text-blue-400" />
                <span>LIMITED SPOTS FOR THIS MONTH</span>
              </motion.div>
              
              <div className="space-y-4">
                <motion.h2 
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight"
                >
                  Ready To Scale Your Business Faster?
                </motion.h2>
                
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-slate-300 text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed"
                >
                  Get a free digital marketing consultation and discover how we can grow your brand online.
                </motion.p>
              </div>

              {/* Conversion Benefits List */}
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="flex flex-wrap items-center justify-center gap-y-3 gap-x-6 pt-2 text-xs sm:text-sm text-slate-400"
              >
                <span className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>30-Min Strategy Call Included</span>
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>Comprehensive Growth Audit</span>
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>No Obligation Or Credit Card Required</span>
                </span>
              </motion.div>
              
              {/* Premium Button Container */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4"
              >
                <motion.a 
                  id="cta-audit-btn"
                  href="#get-quote"
                  onClick={() => onNavigate('#get-quote')}
                  whileHover={{ 
                    scale: 1.05, 
                    y: -2, 
                    boxShadow: "0 20px 25px -5px rgba(249, 115, 22, 0.4)" 
                  }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white font-extrabold px-8 py-4 rounded-xl shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2.5 transition-colors cursor-pointer text-base"
                >
                  <span>Get Free Marketing Audit</span>
                  <ArrowRight className="w-5 h-5" />
                </motion.a>
                
                <motion.a 
                  id="cta-contact-btn"
                  href="#contact"
                  onClick={() => onNavigate('#contact')}
                  whileHover={{ 
                    scale: 1.05, 
                    y: -2,
                    backgroundColor: "rgba(255, 255, 255, 0.08)"
                  }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700/80 text-white font-bold px-8 py-4 rounded-xl border border-slate-700 shadow-sm flex items-center justify-center transition-colors cursor-pointer text-base"
                >
                  Contact Our Team
                </motion.a>
              </motion.div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
