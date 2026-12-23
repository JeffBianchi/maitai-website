import React from 'react';
import { UserPlus, Target, Award, Star } from 'lucide-react';

export default function RecrutamentoVisual() {
  return (
    <div className="relative w-full max-w-[500px] mx-auto fade-in floating-animation" style={{ perspective: '1000px' }}>
      <div className="absolute inset-0 bg-primary/10 blur-[100px] rounded-full" />
      
      <div 
        className="relative z-10 w-full rounded-3xl border border-white/10 bg-[#0a0a0a]/80 p-8 shadow-[0_0_60px_rgba(249,115,22,0.1)] backdrop-blur-2xl"
        style={{ transform: 'rotateY(2deg) rotateX(4deg)' }}
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-white font-bold text-lg flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              Talent Match
            </h3>
            <p className="text-gray-400 text-xs mt-1">Scanning network...</p>
          </div>
          <div className="relative flex h-12 w-12 items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-primary/30 animate-ping opacity-50" />
            <UserPlus className="h-6 w-6 text-primary relative z-10" />
          </div>
        </div>

        {/* Match Radar */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-[40px]" />
          
          <div className="flex items-center gap-4 mb-5">
            <div className="h-14 w-14 rounded-full bg-gradient-to-br from-primary/40 to-primary/10 p-1 border border-primary/30">
              <div className="w-full h-full bg-black/50 rounded-full flex items-center justify-center">
                <Star className="h-6 w-6 text-primary" />
              </div>
            </div>
            <div>
              <div className="text-white font-bold">Senior Engineer</div>
              <div className="flex gap-2 mt-1">
                <span className="text-[10px] bg-white/10 text-gray-300 px-2 py-0.5 rounded-md">React</span>
                <span className="text-[10px] bg-white/10 text-gray-300 px-2 py-0.5 rounded-md">Node</span>
                <span className="text-[10px] bg-primary/20 text-primary px-2 py-0.5 rounded-md">AWS</span>
              </div>
            </div>
          </div>

          {/* Skill Bars */}
          <div className="space-y-3">
            {[
              { label: 'Technical Fit', score: 98 },
              { label: 'Culture Fit', score: 95 }
            ].map((item, i) => (
              <div key={i}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-400">{item.label}</span>
                  <span className="text-white font-mono">{item.score}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-primary/50 to-primary rounded-full" style={{ width: `${item.score}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 p-3 rounded-xl border border-primary/30 bg-primary/10 text-primary font-bold text-sm shadow-[0_0_20px_rgba(249,115,22,0.15)]">
          <Award className="h-4 w-4" />
          PERFECT MATCH FOUND
        </div>
      </div>
    </div>
  );
}