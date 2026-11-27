import React from 'react';
import { experiences } from '../data/experience';
import { Briefcase, Calendar, MapPin, Building2 } from 'lucide-react';

export const Experience = () => {
  return (
    <section id="experience" className="py-24 border-t border-[#1F1F1F] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[1px] bg-[#C9A96E]" />
              <span className="text-xs uppercase tracking-widest text-[#C9A96E] font-semibold">
                PROFESSIONAL HISTORY
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white tracking-tight">
              Experience<span className="text-[#C9A96E]">.</span>
            </h2>
          </div>
          <p className="text-sm text-[#A1A1A1] max-w-md font-light">
            Industry exposure and practical development engagements in AI and data engineering.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="max-w-3xl relative ml-2 sm:ml-6">
          {/* Vertical Timeline Guide Line */}
          <div className="absolute top-2 bottom-2 left-[11px] sm:left-[15px] w-[2px] bg-gradient-to-b from-[#C9A96E] via-[#2E2E2E] to-transparent" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className="relative pl-8 sm:pl-12 group">
                
                {/* Accent Timeline Node */}
                <div className="absolute left-[5px] sm:left-[9px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#0B0B0B] border-2 border-[#C9A96E] group-hover:scale-125 group-hover:bg-[#C9A96E] transition-all duration-300 shadow-sm shadow-[#C9A96E]/50" />

                {/* Experience Card */}
                <div className="p-6 sm:p-8 rounded-2xl bg-[#131313] border border-[#262626] group-hover:border-[#C9A96E]/40 transition-all duration-300">
                  
                  {/* Top Bar with Date and Company */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-[#212121]">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C9A96E]">
                      <Calendar size={13} />
                      <span>{exp.period}</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-[#8A8A8A]">
                      <Building2 size={13} />
                      <span className="font-medium text-[#C4C4C4]">{exp.company}</span>
                    </div>
                  </div>

                  {/* Role Title */}
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold font-heading text-white tracking-tight">
                        {exp.role}
                      </h3>
                      <div className="text-xs text-[#A1A1A1] mt-0.5 font-medium">
                        {exp.company} · {exp.location}
                      </div>
                    </div>

                    <span className="px-2.5 py-1 rounded text-[11px] font-medium bg-[#1D1D1D] text-[#C9A96E] border border-[#2D2D2D] whitespace-nowrap">
                      Internship
                    </span>
                  </div>

                  {/* Factual Description */}
                  <p className="text-sm sm:text-base text-[#B0B0B0] leading-relaxed font-light mt-3">
                    {exp.description}
                  </p>

                  {/* Highlight pill */}
                  <div className="mt-5 pt-4 border-t border-[#1C1C1C] flex items-center justify-between">
                    <span className="text-xs text-[#C9A96E] bg-[#C9A96E]/10 px-2.5 py-1 rounded-full font-medium">
                      {exp.highlightTag}
                    </span>
                    <span className="text-xs text-[#666666]">Verified Internship Record</span>
                  </div>

                </div>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
export default Experience;
