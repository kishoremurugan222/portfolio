import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Sparkles, CheckCircle } from 'lucide-react';

export const About = () => {
  return (
    <section id="about" className="py-24 border-t border-[#1F1F1F] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Tag */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-8 h-[1px] bg-[#C9A96E]" />
          <span className="text-xs uppercase tracking-widest text-[#C9A96E] font-semibold">
            ABOUT ME
          </span>
        </div>

        {/* Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Editorial Headline (5 cols) */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white tracking-tight leading-tight">
              I'm Kishore<span className="text-[#C9A96E]">.</span>
            </h2>
            <div className="mt-4 text-lg text-[#DEC18C] font-heading font-medium">
              Bridging academic data science theory with practical, industry-focused AI execution.
            </div>
            <div className="mt-8 pt-6 border-t border-[#262626] hidden lg:block">
              <p className="text-xs text-[#737373] leading-relaxed">
                Focused on continuous learning, algorithmic problem-solving, and building performant, modern web and data applications.
              </p>
            </div>
          </div>

          {/* Right Column: Statement & Key Highlights (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <p className="text-base sm:text-lg text-[#D4D4D4] leading-relaxed font-light">
              I am an M.Sc. Data Science student at Periyar Maniammai University. I am interested in building a career in Artificial Intelligence and Data Science, with a strong interest in applying my technical knowledge to real-world problems. I am looking forward to gaining industrial experience, developing my skills, and contributing to practical AI and data-driven solutions.
            </p>

            {/* Factual Statistics / Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              
              <div className="p-5 rounded-xl bg-[#141414] border border-[#262626] hover:border-[#C9A96E]/40 transition-all duration-300 group">
                <div className="p-2 w-fit rounded-lg bg-[#1B1B1B] text-[#C9A96E] mb-3 group-hover:scale-105 transition-transform">
                  <GraduationCap size={20} />
                </div>
                <div className="text-sm font-semibold text-white font-heading">M.Sc. Data Science</div>
                <div className="text-xs text-[#A1A1A1] mt-1">Periyar Maniammai Univ.</div>
                <div className="text-[11px] text-[#C9A96E] mt-2 font-medium">Current Program</div>
              </div>

              <div className="p-5 rounded-xl bg-[#141414] border border-[#262626] hover:border-[#C9A96E]/40 transition-all duration-300 group">
                <div className="p-2 w-fit rounded-lg bg-[#1B1B1B] text-[#C9A96E] mb-3 group-hover:scale-105 transition-transform">
                  <GraduationCap size={20} />
                </div>
                <div className="text-sm font-semibold text-white font-heading">B.Sc. Data Science</div>
                <div className="text-xs text-[#A1A1A1] mt-1">Periyar Maniammai Univ.</div>
                <div className="text-[11px] text-[#A1A1A1] mt-2">Undergraduate Degree</div>
              </div>

              <div className="p-5 rounded-xl bg-[#141414] border border-[#262626] hover:border-[#C9A96E]/40 transition-all duration-300 group">
                <div className="p-2 w-fit rounded-lg bg-[#1B1B1B] text-[#C9A96E] mb-3 group-hover:scale-105 transition-transform">
                  <Briefcase size={20} />
                </div>
                <div className="text-sm font-semibold text-white font-heading">AI Developer</div>
                <div className="text-xs text-[#A1A1A1] mt-1">ESOL Technologies</div>
                <div className="text-[11px] text-[#C9A96E] mt-2 font-medium">Industry Internship</div>
              </div>

            </div>

            {/* Core Values / Focus Points */}
            <div className="pt-4 flex flex-wrap gap-4 text-xs text-[#A1A1A1]">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]" />
                <span>Real-world Problem Solving</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]" />
                <span>Data-driven Engineering</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]" />
                <span>Algorithmic Rigor</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
export default About;
