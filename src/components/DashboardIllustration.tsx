import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Users, ArrowUpRight, DollarSign, MousePointerClick, Zap } from 'lucide-react';

export default function DashboardIllustration() {
  const [revenue, setRevenue] = useState(48250);
  const [conversion, setConversion] = useState(3.42);
  const [clicks, setClicks] = useState(12840);

  // Gentle background ticks to make the dashboard feel alive
  useEffect(() => {
    const interval = setInterval(() => {
      setRevenue(prev => prev + Math.floor(Math.random() * 45) + 5);
      setClicks(prev => prev + Math.floor(Math.random() * 3) + 1);
      if (Math.random() > 0.7) {
        setConversion(prev => Math.min(5.0, Math.max(2.0, Number((prev + (Math.random() * 0.1 - 0.05)).toFixed(2)))));
      }
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-lg mx-auto bg-slate-50 rounded-2xl p-6 border border-slate-200/80 shadow-2xl overflow-hidden group">
      {/* Absolute Glow Background Accent */}
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-sky-300/30 rounded-full blur-3xl group-hover:bg-sky-300/40 transition-colors duration-500" />
      <div className="absolute -bottom-16 -left-16 w-56 h-56 bg-orange-200/20 rounded-full blur-3xl group-hover:bg-orange-200/30 transition-colors duration-500" />

      {/* Title Bar */}
      <div className="flex items-center justify-between mb-6 border-b border-slate-200/80 pb-4">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-400 block" />
            <span className="w-3 h-3 rounded-full bg-yellow-400 block" />
            <span className="w-3 h-3 rounded-full bg-green-400 block" />
          </div>
          <span className="text-xs font-mono text-slate-400 ml-2">suretech-intelligence-v3.2.live</span>
        </div>
        <div className="bg-sky-100 text-sky-800 text-[10px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
          <span className="w-1.5 h-1.5 bg-sky-500 rounded-full animate-ping" />
          Live ROI Tracking
        </div>
      </div>

      {/* Grid of Stats Cards */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {/* Stat 1 */}
        <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm hover:scale-[1.03] transition-transform duration-300">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-slate-400 font-medium">Weekly ROI</span>
            <span className="text-green-500 flex items-center text-[10px] font-bold">
              <TrendingUp className="w-3 h-3 mr-0.5" /> +24%
            </span>
          </div>
          <div className="text-sm font-bold text-slate-800">${revenue.toLocaleString()}</div>
          <div className="w-full bg-slate-100 h-1 rounded-full mt-2 overflow-hidden">
            <motion.div 
              className="bg-blue-600 h-full rounded-full" 
              initial={{ width: '10%' }}
              animate={{ width: '74%' }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            />
          </div>
        </div>

        {/* Stat 2 */}
        <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm hover:scale-[1.03] transition-transform duration-300">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-slate-400 font-medium">Conversion</span>
            <span className="text-sky-500 flex items-center text-[10px] font-bold">
              <Zap className="w-3 h-3 mr-0.5" /> Direct
            </span>
          </div>
          <div className="text-sm font-bold text-slate-800">{conversion}%</div>
          <div className="w-full bg-slate-100 h-1 rounded-full mt-2 overflow-hidden">
            <motion.div 
              className="bg-sky-500 h-full rounded-full" 
              initial={{ width: '10%' }}
              animate={{ width: '62%' }}
              transition={{ duration: 1.5, delay: 0.2, ease: 'easeOut' }}
            />
          </div>
        </div>

        {/* Stat 3 */}
        <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm hover:scale-[1.03] transition-transform duration-300">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-slate-400 font-medium">Paid Clicks</span>
            <span className="text-orange-500 flex items-center text-[10px] font-bold">
              <MousePointerClick className="w-3 h-3 mr-0.5" /> Target
            </span>
          </div>
          <div className="text-sm font-bold text-slate-800">{clicks.toLocaleString()}</div>
          <div className="w-full bg-slate-100 h-1 rounded-full mt-2 overflow-hidden">
            <motion.div 
              className="bg-orange-500 h-full rounded-full" 
              initial={{ width: '10%' }}
              animate={{ width: '81%' }}
              transition={{ duration: 1.5, delay: 0.4, ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>

      {/* Main Interactive Chart Section */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm relative">
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-[11px] uppercase tracking-wider font-semibold text-slate-400 block">Traffic Scaling</span>
            <span className="text-sm font-bold text-slate-800">Organic vs. Paid Spend</span>
          </div>
          <div className="flex items-center gap-3 text-[10px] text-slate-500">
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 bg-blue-600 rounded-sm" /> SEO Organic
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 bg-sky-400 rounded-sm" /> Google Ads
            </span>
          </div>
        </div>

        {/* SVG Sparkline / Graph */}
        <div className="w-full h-32 relative">
          <svg viewBox="0 0 300 100" className="w-full h-full overflow-visible">
            {/* Grid Lines */}
            <line x1="0" y1="20" x2="300" y2="20" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3,3" />
            <line x1="0" y1="50" x2="300" y2="50" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3,3" />
            <line x1="0" y1="80" x2="300" y2="80" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3,3" />

            {/* Area under organic curve */}
            <motion.path
              d="M0,90 Q40,75 80,60 T160,40 T240,25 T300,10 L300,100 L0,100 Z"
              fill="url(#organicGrad)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.15 }}
              transition={{ duration: 1 }}
            />

            {/* Organic Line Path */}
            <motion.path
              d="M0,90 Q40,75 80,60 T160,40 T240,25 T300,10"
              fill="none"
              stroke="#2563eb"
              strokeWidth="3.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: 'easeInOut' }}
            />

            {/* Ads Line Path */}
            <motion.path
              d="M0,95 Q50,90 100,75 T200,60 T300,35"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2.2, delay: 0.3, ease: 'easeInOut' }}
            />

            {/* Chart dots with pulsing ripple */}
            <g>
              <circle cx="160" cy="40" r="4" fill="#2563eb" />
              <motion.circle cx="160" cy="40" r="10" fill="none" stroke="#2563eb" strokeWidth="1.5" 
                animate={{ scale: [1, 2.2, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeOut' }}
              />
              
              <circle cx="240" cy="25" r="4" fill="#2563eb" />
              <circle cx="300" cy="10" r="4" fill="#2563eb" />
              
              <circle cx="200" cy="60" r="3.5" fill="#38bdf8" />
            </g>

            {/* Gradients */}
            <defs>
              <linearGradient id="organicGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563eb" />
                <stop offset="100%" stopColor="#ffffff" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Dynamic Tooltip Mock */}
        <div className="absolute top-[48%] left-[45%] bg-slate-900 text-white text-[9px] py-1 px-2 rounded shadow-md pointer-events-none">
          <span className="font-bold">Conversion Surge:</span> +42% Leads
        </div>
      </div>

      {/* Tiny Live Task Feed */}
      <div className="mt-4 bg-slate-100/60 rounded-lg p-2.5 border border-slate-200 flex items-center justify-between text-[11px] text-slate-600">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
          <span>SEO Engine optimizing keywords in background...</span>
        </div>
        <span className="font-mono text-[10px] text-slate-400 font-bold">100% Core OK</span>
      </div>
    </div>
  );
}
