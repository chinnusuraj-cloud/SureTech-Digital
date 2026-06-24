import React from 'react';
import { teamMembers } from '../data';
import { Target, Eye, ShieldAlert, Award, Star, ThumbsUp, ArrowUpRight } from 'lucide-react';

export default function AboutView() {
  return (
    <div className="bg-white text-slate-700 font-sans pt-24 pb-20 overflow-x-hidden">
      
      {/* Hero Header */}
      <section className="bg-slate-50 py-16 border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-block bg-blue-50 text-blue-600 text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-md">
            Our Identity
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-slate-900 tracking-tight">
            About SureTech Digital
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            We are a collective of performance marketers, tech architects, and creative strategists dedicated to helping modern enterprises scale online.
          </p>
        </div>
      </section>

      {/* WHO WE ARE Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Box text */}
            <div className="space-y-6 text-left">
              <span className="text-xs uppercase tracking-wider font-extrabold text-slate-400">
                Pioneering Growth Pipelines
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 leading-tight">
                Who We Are
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                SureTech Digital was founded in Visakhapatnam to break down the silos between technical codebases and marketing campaigns. We realized that beautiful design is useless without high search intent, and paid campaigns fail without optimized responsive landing interfaces.
              </p>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                By integrating complete systems—SEO audits, tailored copywriting, pixel attribution maps, and fast-loading pages—we provide a comprehensive growth engine that works in the background to sustain client conversions.
              </p>

              <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl flex items-start gap-3">
                <Award className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-900 text-xs">Certified Google Partner Agency</h4>
                  <p className="text-[11px] text-slate-500">Adhering to strict optimization practices and low-waste budgets.</p>
                </div>
              </div>
            </div>

            {/* Right Box Grid stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/60 hover:bg-white hover:shadow-md transition-all">
                <span className="text-3xl font-display font-extrabold text-blue-600">12+</span>
                <h4 className="font-bold text-slate-800 text-xs mt-1">Years Team Experience</h4>
                <p className="text-slate-500 text-[11px] mt-2">Spanning enterprise e-commerce, global SaaS, and local business scaling.</p>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/60 hover:bg-white hover:shadow-md transition-all">
                <span className="text-3xl font-display font-extrabold text-sky-500">500+</span>
                <h4 className="font-bold text-slate-800 text-xs mt-1">Campaigns Managed</h4>
                <p className="text-slate-500 text-[11px] mt-2">Delivering consistent optimizations, negative keyword prunings, and split tests.</p>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/60 hover:bg-white hover:shadow-md transition-all">
                <span className="text-3xl font-display font-extrabold text-orange-500">180+</span>
                <h4 className="font-bold text-slate-800 text-xs mt-1">Sites Delivered</h4>
                <p className="text-slate-500 text-[11px] mt-2">Blazing fast responsive builds styled with Tailwind and connected to custom CMS.</p>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/60 hover:bg-white hover:shadow-md transition-all">
                <span className="text-3xl font-display font-extrabold text-blue-600">98%</span>
                <h4 className="font-bold text-slate-800 text-xs mt-1">Client Retention</h4>
                <p className="text-slate-500 text-[11px] mt-2">Built on transparent monthly reporting dashboards and active communication.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* MISSION & VISION Section */}
      <section className="py-20 bg-slate-50 border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Our Mission */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4 text-left">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-slate-900 text-xl">Our Mission</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                To simplify digital growth by building highly reliable, conversion-optimized marketing engines and secure codebases. We strive to offer unparalleled return on ad investment and help businesses in India and globally expand their digital footprint organically and transparently.
              </p>
            </div>

            {/* Our Vision */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4 text-left">
              <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-slate-900 text-xl">Our Vision</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                To become the undisputed premium agency partner recognized for absolute tracking transparency, zero waste, and cutting-edge web performance. We envision a digital workspace where brands succeed by delivering genuine user value instead of clickbait.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* MEET OUR TEAM Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-2xl mx-auto text-center space-y-4 mb-14">
            <div className="inline-block bg-blue-50 text-blue-600 text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-md">
              Leadership
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">
              Meet Our Executive Team
            </h2>
            <p className="text-slate-600 text-sm">
              We bring together diverse disciplines in search engine math, paid media buying, UI design, and TypeScript core development.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, idx) => (
              <div 
                key={idx}
                className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden group hover:shadow-md hover:border-slate-300 transition-all text-left flex flex-col justify-between"
              >
                <div>
                  {/* Photo container */}
                  <div className="h-56 relative bg-slate-200 overflow-hidden">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                  </div>

                  <div className="p-5 space-y-2">
                    <h4 className="font-display font-bold text-slate-900 text-base">
                      {member.name}
                    </h4>
                    <p className="text-blue-600 text-xs font-semibold uppercase tracking-wider">
                      {member.role}
                    </p>
                    <p className="text-slate-500 text-xs leading-relaxed pt-2">
                      {member.bio}
                    </p>
                  </div>
                </div>

                {/* LinkedIn mock badge */}
                <div className="p-4 border-t border-slate-200/80 bg-slate-100/40 flex items-center justify-between text-[11px] text-slate-400">
                  <span>LinkedIn Verified Profile</span>
                  <span className="text-blue-500 font-bold hover:underline cursor-pointer flex items-center gap-0.5">
                    Connect <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* WHY CHOOSE US Section */}
      <section className="py-20 bg-slate-50 border-t border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 text-left space-y-6">
              <span className="bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md inline-block">
                Strategic Fit
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 leading-tight">
                Why Choose SureTech Digital?
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                We are a customer-first agency. We don’t hide behind multi-page reports with complex jargon. We provide a single clean real-time dashboard displaying conversions, keywords, and traffic growth.
              </p>
              
              <ul className="space-y-3 pt-2 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-orange-500 shrink-0" />
                  <span>100% focused on tangible business revenue, not empty clicks.</span>
                </li>
                <li className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-orange-500 shrink-0" />
                  <span>Transparent ad accounts linked securely to your business.</span>
                </li>
                <li className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-orange-500 shrink-0" />
                  <span>Rapid response timelines with dedicated local coordinators.</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-left">
                <ThumbsUp className="w-6 h-6 text-blue-600 mb-3" />
                <h4 className="font-display font-bold text-slate-900 text-sm">Honesty & Integrity</h4>
                <p className="text-slate-500 text-xs mt-2">We will never advise you to run ad spend on a keyword that does not generate real customer signups or products revenue.</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-left">
                <ThumbsUp className="w-6 h-6 text-sky-500 mb-3" />
                <h4 className="font-display font-bold text-slate-900 text-sm">Blazing Fast Tech</h4>
                <p className="text-slate-500 text-xs mt-2">Our custom-designed React sites consistently rank in the top percentiles of Lighthouse performance metrics.</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-left">
                <ThumbsUp className="w-6 h-6 text-orange-500 mb-3" />
                <h4 className="font-display font-bold text-slate-900 text-sm">Total Customization</h4>
                <p className="text-slate-500 text-xs mt-2">Every pixel is custom developed using high contrast, mobile responsive frameworks without heavy template blobs.</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-left">
                <ThumbsUp className="w-6 h-6 text-blue-600 mb-3" />
                <h4 className="font-display font-bold text-slate-900 text-sm">Attribution Accuracy</h4>
                <p className="text-slate-500 text-xs mt-2">We setup modern server-side tagging pipelines to safeguard conversion insights against aggressive cookie blockers.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
