import React from 'react';
import { Activity, Bot, Cpu, Database, Network, ShieldCheck, Zap } from 'lucide-react';

export default function HeroDashboardMockup() {
  return (
    <div className="relative w-full max-w-[520px] mx-auto fade-in floating-animation" style={{ perspective: '1000px' }}>
      {/* Background Ambient Glow */}
      <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full" />
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-orange-500/10 blur-[80px] rounded-full" />
      
      {/* Main Glass Mockup Window */}
      <div 
        className="relative z-10 w-full rounded-2xl border border-white/10 bg-[#0a0a0a]/60 p-1.5 shadow-[0_0_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl transition-transform duration-700 hover:scale-[1.02]"
        style={{ transform: 'rotateY(-4deg) rotateX(2deg)' }}
      >
        <div className="h-full w-full rounded-xl border border-white/5 bg-gradient-to-br from-white/[0.06] to-transparent p-5">
          
          {/* Header (Traffic lights + Status) */}
          <div className="mb-8 flex items-center justify-between">
            <div className="flex gap-2">
              <div className="h-3 w-3 rounded-full bg-red-500/80 shadow-[0_0_10px_rgba(239,68,68,0.4)]" />
              <div className="h-3 w-3 rounded-full bg-yellow-500/80 shadow-[0_0_10px_rgba(234,179,8,0.4)]" />
              <div className="h-3 w-3 rounded-full bg-green-500/80 shadow-[0_0_10px_rgba(34,197,94,0.4)]" />
            </div>
            <div className="flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 shadow-[0_0_15px_hsl(var(--primary)/0.2)]">
              <div className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-primary">System Active</span>
            </div>
          </div>

          {/* Grid Body */}
          <div className="grid grid-cols-12 gap-5">
            {/* Sidebar */}
            <div className="col-span-4 space-y-3">
              {[
                { icon: Network, active: true },
                { icon: Database, active: false },
                { icon: Cpu, active: false },
                { icon: Bot, active: false },
              ].map((item, i) => (
                <div 
                  key={i} 
                  className={`flex items-center gap-3 rounded-xl border p-3 transition-colors ${
                    item.active 
                      ? 'border-primary/30 bg-primary/10' 
                      : 'border-white/5 bg-white/[0.02] hover:bg-white/[0.04]'
                  }`}
                >
                  <item.icon className={`h-4 w-4 ${item.active ? 'text-primary' : 'text-muted-foreground'}`} />
                  <div className="space-y-1.5 flex-1">
                    <div className={`h-1.5 w-full rounded-full ${item.active ? 'bg-primary/60' : 'bg-muted-foreground/30'}`} />
                    <div className={`h-1.5 w-2/3 rounded-full ${item.active ? 'bg-primary/30' : 'bg-muted-foreground/15'}`} />
                  </div>
                </div>
              ))}
            </div>

            {/* Main Data Area */}
            <div className="col-span-8 space-y-4">
              {/* Chart Area */}
              <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                <div className="mb-5 flex items-center justify-between">
                  <div className="h-2 w-24 rounded-full bg-muted-foreground/40" />
                  <Activity className="h-4 w-4 text-primary" />
                </div>
                <div className="flex items-end gap-2 h-24">
                  {[35, 60, 45, 80, 55, 95, 100].map((h, i) => (
                    <div key={i} className="group relative w-full flex-1 rounded-t-md bg-primary/10 transition-all hover:bg-primary/20">
                      <div 
                        className={`absolute bottom-0 w-full rounded-t-md transition-all duration-1000 ${
                          i === 6 ? 'bg-gradient-to-t from-primary to-orange-400 shadow-[0_0_15px_hsl(var(--primary)/0.5)]' : 'bg-primary/80'
                        }`}
                        style={{ height: `${h}%` }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Process Logs */}
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-white/5 bg-gradient-to-br from-white/[0.04] to-transparent p-4">
                  <Zap className="h-5 w-5 text-orange-400 mb-3" />
                  <div className="h-2 w-16 rounded-full bg-white/40 mb-2" />
                  <div className="text-xl font-mono text-white">+124%</div>
                </div>
                <div className="rounded-xl border border-white/5 bg-gradient-to-br from-white/[0.04] to-transparent p-4">
                  <ShieldCheck className="h-5 w-5 text-green-400 mb-3" />
                  <div className="h-2 w-16 rounded-full bg-white/40 mb-2" />
                  <div className="text-xl font-mono text-white text-glow">Secure</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating overlapping element 1 (Top Right) */}
      <div 
        className="absolute -right-8 top-16 z-20 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#111]/80 px-5 py-3.5 shadow-2xl backdrop-blur-xl floating-animation"
        style={{ animationDelay: '0.5s' }}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 border border-primary/30">
          <Bot className="h-5 w-5 text-primary" />
        </div>
        <div>
          <div className="text-sm font-bold text-white tracking-wide">Automating</div>
          <div className="h-1.5 w-20 rounded-full bg-muted-foreground/30 mt-1.5 overflow-hidden">
             <div className="h-full bg-primary rounded-full w-2/3 animate-pulse" />
          </div>
        </div>
      </div>

      {/* Floating overlapping element 2 (Bottom Left) */}
      <div 
        className="absolute -bottom-6 -left-6 z-20 flex items-center gap-4 rounded-2xl border border-white/10 bg-[#111]/80 px-5 py-4 shadow-2xl backdrop-blur-xl floating-animation"
        style={{ animationDelay: '1.2s' }}
      >
        <div className="relative flex h-10 w-10 items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-white/10 border-t-white/80 animate-spin" style={{ animationDuration: '3s' }} />
          <div className="absolute inset-1 rounded-full border-2 border-primary/20 border-b-primary animate-spin" style={{ animationDuration: '2s', animationDirection: 'reverse' }} />
          <span className="text-[10px] font-bold text-white">AI</span>
        </div>
        <div className="space-y-1.5">
          <div className="h-2 w-24 rounded-full bg-white/60" />
          <div className="h-1.5 w-16 rounded-full bg-white/30" />
        </div>
      </div>
    </div>
  );
}
