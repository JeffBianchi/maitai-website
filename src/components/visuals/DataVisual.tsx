import React from 'react';
import { BarChart3, LineChart, PieChart, TrendingUp } from 'lucide-react';

export default function DataVisual() {
  return (
    <div className="relative w-full max-w-[520px] mx-auto fade-in floating-animation" style={{ perspective: '1000px' }}>
      <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full" />
      
      <div 
        className="relative z-10 w-full rounded-3xl border border-white/10 bg-[#0a0a0a]/70 p-6 shadow-[0_0_60px_rgba(249,115,22,0.15)] backdrop-blur-2xl"
        style={{ transform: 'rotateY(2deg) rotateX(4deg)' }}
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-white font-bold text-lg flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary" />
              Analytics Insight
            </h3>
          </div>
          <div className="flex gap-1.5">
            <div className="h-2 w-8 bg-primary/20 rounded-full" />
            <div className="h-2 w-4 bg-primary rounded-full" />
            <div className="h-2 w-4 bg-primary/20 rounded-full" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
            <div className="text-xs text-gray-400 mb-2">Revenue Predict</div>
            <div className="text-2xl font-bold text-white mb-1">€ 2.4M</div>
            <div className="flex items-center gap-1 text-xs text-green-400 font-medium">
              <TrendingUp className="h-3 w-3" />
              <span>+18.2%</span>
            </div>
          </div>
          <div className="bg-primary/10 border border-primary/20 rounded-2xl p-4 shadow-[0_0_20px_rgba(249,115,22,0.1)]">
            <div className="text-xs text-primary/80 mb-2">Conversion Rate</div>
            <div className="text-2xl font-bold text-white mb-1">8.4%</div>
            <div className="flex items-center gap-1 text-xs text-primary font-medium">
              <LineChart className="h-3 w-3" />
              <span>Optimized</span>
            </div>
          </div>
        </div>

        {/* Big Chart Area */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 h-40 flex items-end justify-between gap-2">
          {[40, 30, 50, 45, 70, 60, 85, 80, 100, 90, 110, 105].map((val, i) => (
            <div key={i} className="relative w-full bg-primary/10 rounded-t-sm hover:bg-primary/20 transition-all group">
              <div 
                className={`absolute bottom-0 w-full rounded-t-sm transition-all duration-500 ${
                  i >= 8 ? 'bg-primary shadow-[0_0_10px_rgba(249,115,22,0.5)]' : 'bg-primary/40'
                }`}
                style={{ height: `${(val / 110) * 100}%` }}
              />
            </div>
          ))}
        </div>
      </div>

      <div 
        className="absolute -right-8 -bottom-6 z-20 flex items-center gap-4 rounded-2xl border border-white/10 bg-black/80 px-5 py-4 shadow-2xl backdrop-blur-xl floating-animation"
        style={{ animationDelay: '1s' }}
      >
        <div className="p-3 bg-blue-500/20 rounded-full border border-blue-500/30">
          <PieChart className="h-6 w-6 text-blue-400" />
        </div>
        <div>
          <div className="text-sm font-bold text-white">AI Forecast</div>
          <div className="text-xs text-gray-400 mt-0.5">Pattern recognized</div>
        </div>
      </div>
    </div>
  );
}