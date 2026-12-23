import React from 'react';
import { GitCommit, Workflow, Zap, ArrowRight, Cog } from 'lucide-react';

export default function AutomationVisual() {
  return (
    <div className="relative w-full max-w-[520px] mx-auto fade-in floating-animation" style={{ perspective: '1000px' }}>
      <div className="absolute inset-0 bg-orange-500/15 blur-[120px] rounded-full" />
      
      <div 
        className="relative z-10 w-full rounded-3xl border border-white/10 bg-[#0a0a0a]/80 p-8 shadow-[0_0_60px_rgba(249,115,22,0.15)] backdrop-blur-2xl"
        style={{ transform: 'rotateY(-3deg) rotateX(3deg)' }}
      >
        <div className="flex items-center justify-between mb-10">
          <div>
            <h3 className="text-white font-bold text-lg">Workflow Engine</h3>
            <p className="text-orange-400/80 text-xs font-mono mt-1">Executing tasks...</p>
          </div>
          <div className="relative h-12 w-12 flex items-center justify-center bg-orange-500/10 rounded-full border border-orange-500/30">
            <Cog className="h-6 w-6 text-orange-400 animate-spin-slow" style={{ animationDuration: '4s' }} />
          </div>
        </div>

        {/* Node Connection Flow */}
        <div className="relative flex flex-col gap-6">
          <div className="absolute left-[23px] top-10 bottom-10 w-0.5 bg-gradient-to-b from-orange-500/50 via-primary/30 to-transparent" />
          
          <div className="relative flex items-center gap-6 group">
            <div className="h-12 w-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center z-10 shadow-lg">
              <Zap className="h-5 w-5 text-orange-400" />
            </div>
            <div className="flex-1 bg-white/[0.03] border border-white/5 rounded-xl p-3 flex justify-between items-center transition-all group-hover:bg-white/[0.06]">
              <span className="text-sm text-gray-300">Trigger Detected</span>
              <span className="text-xs text-orange-400 font-mono">0.01ms</span>
            </div>
          </div>

          <div className="relative flex items-center gap-6 group">
            <div className="h-12 w-12 rounded-2xl bg-primary/20 border border-primary/40 flex items-center justify-center z-10 shadow-[0_0_15px_rgba(249,115,22,0.2)]">
              <GitCommit className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1 bg-primary/5 border border-primary/20 rounded-xl p-3 flex justify-between items-center">
              <span className="text-sm text-white">Process Data</span>
              <ArrowRight className="h-4 w-4 text-primary" />
            </div>
          </div>

          <div className="relative flex items-center gap-6 group">
            <div className="h-12 w-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center z-10">
              <Workflow className="h-5 w-5 text-gray-400" />
            </div>
            <div className="flex-1 bg-white/[0.03] border border-white/5 rounded-xl p-3 flex justify-between items-center">
              <span className="text-sm text-gray-400">Update Systems</span>
              <div className="flex gap-1">
                <div className="h-1.5 w-1.5 rounded-full bg-gray-500 animate-pulse" />
                <div className="h-1.5 w-1.5 rounded-full bg-gray-500 animate-pulse" style={{ animationDelay: '0.2s' }} />
                <div className="h-1.5 w-1.5 rounded-full bg-gray-500 animate-pulse" style={{ animationDelay: '0.4s' }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div 
        className="absolute -left-6 top-1/3 z-20 flex items-center gap-3 rounded-2xl border border-white/10 bg-black/80 px-4 py-3 shadow-2xl backdrop-blur-xl floating-animation"
        style={{ animationDelay: '0.7s' }}
      >
         <div className="flex flex-col">
           <div className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Time Saved</div>
           <div className="text-xl font-bold text-white">45h <span className="text-sm text-green-400 font-normal">/week</span></div>
         </div>
      </div>
    </div>
  );
}