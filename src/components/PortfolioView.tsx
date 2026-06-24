import React, { useState } from 'react';
import { portfolioItems } from '../data';
import { ArrowUpRight, CheckCircle, TrendingUp, Sparkles, Filter } from 'lucide-react';

export default function PortfolioView() {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Website Development', 'Marketing Campaign', 'Growth Case Study', 'Client Success'];

  const filteredItems = activeCategory === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <div className="bg-white text-slate-700 font-sans pt-24 pb-20 overflow-x-hidden">
      
      {/* Page Header */}
      <section className="bg-slate-50 py-16 border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-block bg-blue-50 text-blue-600 text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-md">
            Our Work
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-slate-900 tracking-tight">
            Case Studies & Portfolio
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            See the exact performance numbers we have unlocked across search ranking landscapes, paid marketing flows, and responsive layouts.
          </p>
        </div>
      </section>

      {/* Filter Menu Bar */}
      <section className="py-6 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <div className="text-slate-400 text-xs font-bold uppercase tracking-wider mr-2 hidden sm:flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5" /> Filter by Class:
            </div>
            {categories.map((cat, i) => (
              <button
                key={i}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeCategory === cat 
                    ? 'bg-blue-600 text-white shadow-sm' 
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {cat === 'All' ? 'All Case Studies' : cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map(project => (
              <div 
                key={project.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden group hover:border-blue-500 hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Image wrapper */}
                  <div className="h-56 relative bg-slate-100 overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-80" />
                    
                    {/* Category badge absolute */}
                    <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-slate-900 text-[10px] font-bold px-2.5 py-1 rounded-md shadow-sm">
                      {project.category}
                    </span>
                  </div>

                  <div className="p-6 space-y-3 text-left">
                    <span className="text-[10px] uppercase font-extrabold tracking-wider text-slate-400 block">
                      Partner: {project.client}
                    </span>

                    <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 space-y-4">
                  {/* Results box */}
                  <div className="p-3.5 bg-blue-50/70 border border-blue-100 rounded-xl flex items-center justify-between text-xs text-slate-800">
                    <span className="font-bold text-blue-800 flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5 text-blue-600" /> Result Metric:
                    </span>
                    <span className="font-mono font-bold text-slate-900 bg-white/80 px-2 py-0.5 rounded border border-blue-100">
                      {project.metrics}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="text-[9px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Quote block */}
      <section className="py-12 bg-slate-50 border-y border-slate-200/50">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
          <Sparkles className="w-8 h-8 text-orange-500 mx-auto animate-pulse" />
          <h3 className="font-display font-bold text-xl text-slate-900">Want similar performance indicators for your website?</h3>
          <p className="text-slate-600 text-sm max-w-md mx-auto">We custom-craft campaigns to match your unique industry space and client acquisition targets.</p>
          <div className="pt-2">
            <a 
              href="#get-quote" 
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-all inline-block shadow-sm shadow-orange-500/10 hover:shadow-orange-600/30"
            >
              Request Custom Audit Plan
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
