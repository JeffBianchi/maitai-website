import React from 'react';
import { Cloud, Server, Database, Globe, Cpu } from 'lucide-react';

export default function CloudVisual() {
  return (
    <div className="relative w-full max-w-[500px] mx-auto fade-in floating-animation" style={{ perspective: '1000px' }}>
      <div className="absolute inset-0 bg-blue-500/10 blur-[100px] rounded-full" />
      
      <div 
        className="relative z-10 w-full rounded-3xl border border-white/10 bg-[#050b14]/80 p-8 shadow-[0_0_60px_rgba(59,130,246,0.15)] backdrop-blur-2xl aspect-square flex items-center justify-center overflow-hidden"
        style={{ transform: 'rotateY(-2deg) rotateX(-2deg)' }}
      >
        {/* Connection Lines */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/30 to-transparent absolute" />
          <div className="h-full w-[1px] bg-gradient-to-b from-transparent via-blue-500/30 to-transparent absolute" />
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/30 to-transparent absolute rotate-45" />
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/30 to-transparent absolute -rotate-45" />
        </div>

        {/* Center Node */}
        <div className="relative z-20 flex h-24 w-24 items-center justify-center rounded-2xl bg-blue-500/20 border border-blue-400/40 shadow-[0_0_40px_rgba(59,130,246,0.4)] backdrop-blur-md">
          <div className="absolute inset-0 rounded-2xl border-2 border-blue-400/20 animate-ping opacity-20" />
          <Cloud className="h-10 w-10 text-blue-400" />
        </div>

        {/* Satellite Nodes */}
        <div className="absolute top-8 left-8 flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 border border-white/10 backdrop-blur-md">
          <Server className="h-5 w-5 text-gray-300" />
        </div>
        <div className="absolute bottom-8 right-8 flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 border border-white/10 backdrop-blur-md">
          <Database className="h-5 w-5 text-gray-300" />
        </div>
        <div className="absolute top-8 right-8 flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 border border-white/10 backdrop-blur-md">
          <Globe className="h-5 w-5 text-gray-300" />
        </div>
        <div className="absolute bottom-8 left-8 flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 border border-white/10 backdrop-blur-md">
          <Cpu className="h-5 w-5 text-gray-300" />
        </div>

        {/* Data Packets (Pings) */}
        <div className="absolute top-1/4 left-1/4 h-2 w-2 bg-blue-400 rounded-full shadow-[0_0_10px_#60a5fa] animate-ping" />
        <div className="absolute bottom-1/4 right-1/4 h-2 w-2 bg-blue-400 rounded-full shadow-[0_0_10px_#60a5fa] animate-ping" style={{ animationDelay: '0.5s' }} />
      </div>

      <div 
        className="absolute -right-4 top-1/2 z-20 flex items-center gap-3 rounded-xl border border-blue-500/30 bg-[#0a1526]/90 px-4 py-2 shadow-2xl backdrop-blur-xl floating-animation"
        style={{ animationDelay: '0.8s' }}
      >
         <div className="h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
         <span className="text-sm font-medium text-blue-100">99.99% Uptime</span>
      </div>
    </div>
  );
}