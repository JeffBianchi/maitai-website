import React from 'react';
import { Users, Code2, Zap, ArrowRightCircle } from 'lucide-react';

export default function OutsourcingVisual() {
  return (
    <div className="relative w-full max-w-[500px] mx-auto fade-in floating-animation" style={{ perspective: '1000px' }}>
      <div className="absolute inset-0 bg-blue-500/10 blur-[100px] rounded-full" />
      
      <div 
        className="relative z-10 w-full rounded-3xl border border-white/10 bg-[#0a0a0a]/80 p-8 shadow-[0_0_60px_rgba(59,130,246,0.15)] backdrop-blur-2xl"
        style={{ transform: 'rotateY(-4deg) rotateX(2deg)' }}
      >
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-500/20 rounded-xl border border-blue-500/30">
              <Users className="h-6 w-6 text-blue-400" />
            </div>
            <div>
              <div className="text-white font-bold">Tech Squad</div>
              <div className="text-xs text-muted-foreground">Active Capacity: 100%</div>
            </div>
          </div>
          <div className="flex -space-x-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className={`h-8 w-8 rounded-full border-2 border-[#0a0a0a] bg-blue-${i*200} flex items-center justify-center text-[10px] font-bold text-white shadow-lg`}>
                &lt;/&gt;
              </div>
            ))}
          </div>
        </div>

        {/* Sprint Flow */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-4">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono text-gray-400">Sprint Velocity</span>
            <div className="flex items-center gap-1 text-blue-400 text-xs font-bold">
              <Zap className="h-3 w-3" /> HIGH
            </div>
          </div>
          <div className="flex items-end gap-2 h-16">
            {[30, 45, 60, 50, 80, 95, 100].map((h, i) => (
              <div key={i} className="relative w-full flex-1 rounded-t-sm bg-blue-500/10 hover:bg-blue-500/20 transition-all group">
                <div 
                  className={`absolute bottom-0 w-full rounded-t-sm transition-all duration-700 ${
                    i === 6 ? 'bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]' : 'bg-blue-400/50'
                  }`}
                  style={{ height: `${h}%` }}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between p-4 rounded-xl border border-blue-500/20 bg-blue-500/5">
          <div className="flex items-center gap-3">
            <Code2 className="h-5 w-5 text-blue-400" />
            <span className="text-sm font-medium text-white">Feature Delivery</span>
          </div>
          <ArrowRightCircle className="h-5 w-5 text-blue-400" />
        </div>
      </div>

      <div 
        className="absolute -left-6 bottom-10 z-20 flex flex-col gap-1 rounded-2xl border border-white/10 bg-black/80 px-5 py-4 shadow-2xl backdrop-blur-xl floating-animation"
        style={{ animationDelay: '1.2s' }}
      >
         <div className="text-[10px] text-gray-400 uppercase tracking-widest">Time to Market</div>
         <div className="text-xl font-bold text-white">-40%</div>
      </div>
    </div>
  );
}