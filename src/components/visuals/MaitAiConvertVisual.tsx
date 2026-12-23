import React from 'react';
import { Bot, MessageSquare, ArrowRight, UserCheck, Smartphone } from 'lucide-react';

export default function MaitAiConvertVisual() {
  return (
    <div className="relative w-full max-w-[500px] mx-auto fade-in floating-animation" style={{ perspective: '1000px' }}>
      <div className="absolute inset-0 bg-green-500/10 blur-[100px] rounded-full" />
      
      <div 
        className="relative z-10 w-full rounded-3xl border border-white/10 bg-[#0a0a0a]/80 p-6 shadow-[0_0_60px_rgba(34,197,94,0.1)] backdrop-blur-2xl"
        style={{ transform: 'rotateY(-2deg) rotateX(2deg)' }}
      >
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="h-10 w-10 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center">
                <Bot className="h-5 w-5 text-green-400" />
              </div>
              <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-[#0a0a0a]" />
            </div>
            <div>
              <div className="text-white font-bold text-sm">MaitAi Assistant</div>
              <div className="text-xs text-green-400">Online 24/7</div>
            </div>
          </div>
          <Smartphone className="h-5 w-5 text-gray-500" />
        </div>

        {/* Chat Interface Mockup */}
        <div className="space-y-4 mb-6">
          <div className="flex justify-end">
            <div className="bg-white/10 text-gray-200 text-sm p-3 rounded-2xl rounded-tr-sm max-w-[80%]">
              Olá! Gostaria de saber mais sobre a solução B2B.
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <div className="h-8 w-8 rounded-full bg-green-500/20 flex-shrink-0 flex items-center justify-center border border-green-500/30">
              <Bot className="h-4 w-4 text-green-400" />
            </div>
            <div className="bg-green-500/10 border border-green-500/20 text-white text-sm p-3 rounded-2xl rounded-tl-sm max-w-[80%] shadow-[0_0_15px_rgba(34,197,94,0.1)]">
              Excelente! Nossas soluções B2B são feitas sob medida. Para começarmos, qual o seu setor?
            </div>
          </div>
          
          {/* Typing indicator */}
          <div className="flex items-start gap-3">
             <div className="h-8 w-8 rounded-full bg-white/5 flex-shrink-0 flex items-center justify-center">
               <UserCheck className="h-4 w-4 text-gray-400" />
             </div>
             <div className="bg-white/5 border border-white/10 p-3 rounded-2xl rounded-tl-sm flex gap-1.5 items-center">
               <div className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce" />
               <div className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
               <div className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
             </div>
          </div>
        </div>

        <div className="p-4 rounded-xl border border-green-500/20 bg-green-500/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-500/20 rounded-lg">
              <MessageSquare className="h-4 w-4 text-green-400" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">Lead Qualified</div>
              <div className="text-xs text-gray-400">Meeting scheduled in Calendar</div>
            </div>
          </div>
          <ArrowRight className="h-5 w-5 text-green-400" />
        </div>
      </div>

      <div 
        className="absolute -right-6 top-10 z-20 flex flex-col gap-1 rounded-2xl border border-white/10 bg-[#111]/90 px-5 py-4 shadow-2xl backdrop-blur-xl floating-animation"
        style={{ animationDelay: '1s' }}
      >
         <div className="text-[10px] text-gray-400 uppercase tracking-widest">Conversion Rate</div>
         <div className="text-xl font-bold text-green-400">32.4% <span className="text-xs text-gray-500">↑</span></div>
      </div>
    </div>
  );
}