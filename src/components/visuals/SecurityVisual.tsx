import React from 'react';
import { Shield, Lock, Server, CheckCircle2 } from 'lucide-react';

export default function SecurityVisual() {
  return (
    <div className="relative w-full max-w-[500px] mx-auto fade-in floating-animation" style={{ perspective: '1000px' }}>
      <div className="absolute inset-0 bg-green-500/10 blur-[100px] rounded-full" />
      
      <div 
        className="relative z-10 w-full rounded-3xl border border-green-500/20 bg-black/60 p-6 shadow-[0_0_60px_rgba(34,197,94,0.15)] backdrop-blur-2xl overflow-hidden"
        style={{ transform: 'rotateY(4deg) rotateX(2deg)' }}
      >
        {/* Scanning Laser */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-green-400 shadow-[0_0_20px_rgba(74,222,128,1)] animate-scan-vertical opacity-70" />

        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/20 border border-green-500/30">
              <Shield className="h-6 w-6 text-green-400" />
              <div className="absolute inset-0 rounded-xl border border-green-400/50 animate-ping opacity-20" />
            </div>
            <div>
              <div className="text-white font-bold tracking-wider">THREAT PREVENTION</div>
              <div className="text-green-400 text-xs font-mono">STATUS: SECURE</div>
            </div>
          </div>
          <div className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-green-300 font-mono">Live</span>
          </div>
        </div>

        <div className="space-y-4 relative">
          {[
            { label: 'Data Encryption', icon: Lock, status: 'Active' },
            { label: 'Network Firewall', icon: Server, status: 'Active' },
            { label: 'Intrusion Detection', icon: Shield, status: 'Monitoring' }
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 relative overflow-hidden group">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-green-500/50" />
              <div className="flex items-center gap-3 pl-2">
                <item.icon className="h-5 w-5 text-muted-foreground group-hover:text-green-400 transition-colors" />
                <span className="text-sm font-medium text-gray-300">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground uppercase">{item.status}</span>
                <CheckCircle2 className="h-4 w-4 text-green-400" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div 
        className="absolute -right-10 -bottom-10 z-20 flex items-center gap-4 rounded-2xl border border-orange-500/20 bg-[#111]/90 px-6 py-4 shadow-2xl backdrop-blur-xl floating-animation"
        style={{ animationDelay: '1s' }}
      >
         <div className="text-orange-400">
           <Lock className="h-8 w-8" />
         </div>
         <div>
           <div className="text-xs text-gray-400 uppercase tracking-widest">Blocks Today</div>
           <div className="text-2xl font-mono text-white font-bold">14,208</div>
         </div>
      </div>
    </div>
  );
}