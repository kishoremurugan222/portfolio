import React from 'react';
import { achievements } from '../data/achievements';
import { Trophy, Code2, Sparkles, Target } from 'lucide-react';

export const Achievements = () => {
  return (
    <section id="achievements" className="py-24 border-t border-[#1F1F1F] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[1px] bg-[#C9A96E]" />
              <span className="text-xs uppercase tracking-widest text-[#C9A96E] font-semibold">
                HONORS & COMPETITIONS
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white tracking-tight">
              Achievements<span className="text-[#C9A96E]">.</span>
            </h2>
          </div>
          <p className="text-sm text-[#A1A1A1] max-w-md font-light">
            Competitive technical awards recognizing fast problem-solving, code optimization, and debugging accuracy.
          </p>
        </div>

        {/* Editorial Achievements Grid */}
        <div className="space-y-6">
          {achievements.map((item) => (
            <div
              key={item.number}
              className="relative rounded-2xl bg-gradient-to-r from-[#141414] via-[#121212] to-[#141414] border border-[#262626] hover:border-[#C9A96E]/50 transition-all duration-300 p-8 sm:p-10 group overflow-hidden"
            >
              {/* Subtle ambient light on card */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A96E]/5 rounded-full blur-3xl pointer-events-none group-hover:bg-[#C9A96E]/10 transition-colors" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                {/* Large Number Visual */}
                <div className="lg:col-span-3 flex items-baseline gap-4">
                  <span className="font-heading font-bold text-6xl sm:text-7xl lg:text-8xl text-transparent bg-clip-text bg-gradient-to-b from-[#C9A96E] to-[#4A3B22] select-none tracking-tighter">
                    {item.number}
                  </span>
                  <div className="lg:hidden">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#C9A96E]/10 text-[#C9A96E] border border-[#C9A96E]/20">
                      <Trophy size={13} /> {item.title}
                    </span>
                  </div>
                </div>

                {/* Content Details */}
                <div className="lg:col-span-6 space-y-3">
                  <div className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#C9A96E]/10 text-[#C9A96E] border border-[#C9A96E]/20">
                    <Trophy size={13} /> {item.title}
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white tracking-tight">
                    {item.event}
                  </h3>

                  <p className="text-sm sm:text-base text-[#A1A1A1] leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>

                {/* Tags / Metadata Badges */}
                <div className="lg:col-span-3 flex lg:flex-col lg:items-end justify-start gap-2 pt-4 lg:pt-0 border-t lg:border-t-0 border-[#222222]">
                  <span className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#1C1C1C] border border-[#2E2E2E] text-[#D4D4D4] inline-flex items-center gap-1.5">
                    <Code2 size={13} className="text-[#C9A96E]" />
                    {item.tag}
                  </span>
                  <span className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#161616] border border-[#262626] text-[#888888] inline-flex items-center gap-1.5">
                    <Target size={13} className="text-[#C9A96E]" />
                    {item.category}
                  </span>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
export default Achievements;
