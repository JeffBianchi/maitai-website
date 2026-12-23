import React from 'react';
import { Lightbulb, Compass, GitMerge, FileText, CheckCircle2 } from 'lucide-react';

export default function ConsultoriaVisual() {
  return (
    <div className="relative w-full max-w-[500px] mx-auto fade-in floating-animation" style={{ perspective: '1000px' }}>
      <div className="absolute inset-0 bg-primary/10 blur-[100px] rounded-full" />
      
      <div 
        className="relative z-10 w-full rounded-3xl border border-white/10 bg-[#0a0a0a]/80 p-8 shadow-[0_0_60px_rgba(249,115,22,0.1)] backdrop-blur-2xl"
        style={{ transform: 'rotateY(3deg) rotateX(-2deg)' }}
      >
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary/20 rounded-xl border border-primary/30">
              <Compass className="h-6 w-6 text-primary" />
            </div>
            <div>
              <div className="text-white font-bold">Tech Strategy</div>
              <div className="text-xs text-muted-foreground">Architectural Blueprint</div>
            </div>
          </div>
          <div className="h-8 w-8 rounded-full border border-dashed border-white/30 flex items-center justify-center animate-spin-slow">
            <Lightbulb className="h-4 w-4 text-primary" />
          </div>
        </div>

        {/* Blueprint Flow */}
        <div className="space-y-4">
          <div className="p-4 rounded-xl border border-primary/30 bg-primary/5 flex items-center justify-between relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-white">Current State Audit</span>
            </div>
            <CheckCircle2 className="h-4 w-4 text-primary" />
          </div>
          
          <div className="w-0.5 h-6 bg-gradient-to-b from-primary/50 to-white/20 mx-auto" />
          
          <div className="p-4 rounded-xl border border-white/10 bg-white/5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <GitMerge className="h-5 w-5 text-gray-400" />
              <span className="text-sm font-medium text-gray-300">Target Architecture</span>
            </div>
            <div className="h-4 w-4 rounded-full border-2 border-white/20 border-t-white/60 animate-spin" />
          </div>
          
          <div className="w-0.5 h-6 bg-white/20 mx-auto" />
          
          <div className="p-4 rounded-xl border border-white/10 bg-white/5 flex items-center justify-between opacity-50">
            <div className="flex items-center gap-3">
              <Lightbulb className="h-5 w-5 text-gray-400" />
              <span className="text-sm font-medium text-gray-400">Roadmap Execution</span>
            </div>
            <div className="h-1.5 w-1.5 rounded-full bg-gray-500" />
          </div>
        </div>
      </div>

      <div 
        className="absolute -right-8 top-1/3 z-20 flex flex-col gap-1 rounded-2xl border border-white/10 bg-black/80 px-5 py-4 shadow-2xl backdrop-blur-xl floating-animation"
        style={{ animationDelay: '0.8s' }}
      >
         <div className="text-[10px] text-gray-400 uppercase tracking-widest">ROI Projected</div>
         <div className="text-2xl font-bold text-white text-glow">+300%</div>
      </div>
    </div>
  );
}