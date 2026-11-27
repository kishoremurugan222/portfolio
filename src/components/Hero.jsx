import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileText, Sparkles } from 'lucide-react';
import profileImg from '../assets/profile1.png';

export const Hero = ({ onOpenResume }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.96 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 lg:py-32 overflow-hidden"
    >
      {/* Subtle radial ambient gradient in the background - purely subtle */}
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(201, 169, 110, 0.12) 0%, rgba(11, 11, 11, 0) 70%)'
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs (7 cols on desktop) */}
          <motion.div 
            className="lg:col-span-7 flex flex-col justify-center text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Small Label */}
            <motion.div variants={itemVariants} className="mb-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#181818] border border-[#2B2B2B] text-[#C9A96E]">
                <Sparkles size={12} className="text-[#C9A96E]" />
                AI & DATA SCIENCE
              </span>
            </motion.div>

            {/* Large Heading */}
            <motion.h1 
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold font-heading text-[#F5F5F5] tracking-tight leading-[1.08] mb-4"
            >
              Hi, I'm <span className="text-white relative">Kishore<span className="text-[#C9A96E]">.</span></span>
            </motion.h1>

            {/* Supporting Headline */}
            <motion.h2 
              variants={itemVariants}
              className="text-xl sm:text-2xl text-[#C9A96E] font-heading font-medium tracking-tight mb-5"
            >
              AI & Data Science Enthusiast
            </motion.h2>

            {/* Short Description */}
            <motion.p 
              variants={itemVariants}
              className="text-base sm:text-lg text-[#A1A1A1] max-w-xl leading-relaxed mb-8 font-light"
            >
              I build practical solutions using AI, data science, and modern web technologies.
            </motion.p>

            {/* Action Buttons */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-wrap items-center gap-4 mb-10"
            >
              <button
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold bg-[#C9A96E] text-[#0B0B0B] hover:bg-[#DEC18C] active:scale-[0.98] transition-all duration-200 shadow-md shadow-[#C9A96E]/10"
              >
                <FileText size={16} />
                <span>View Resume</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-medium border border-[#262626] bg-[#141414] text-[#E5E5E5] hover:border-[#C9A96E]/50 hover:text-white active:scale-[0.98] transition-all duration-200"
              >
                <span>Let's Connect</span>
                <ArrowRight size={15} className="text-[#C9A96E]" />
              </a>
            </motion.div>

            {/* Subtle Tech Row */}
            <motion.div 
              variants={itemVariants}
              className="pt-6 border-t border-[#1F1F1F] max-w-xl"
            >
              <p className="text-xs uppercase tracking-wider text-[#737373] mb-2 font-medium">Core Stack</p>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A1A1A1]">
                <span className="text-[#D4D4D4] font-medium">Python</span>
                <span className="text-[#3A3A3A]">·</span>
                <span className="text-[#D4D4D4] font-medium">Java</span>
                <span className="text-[#3A3A3A]">·</span>
                <span className="text-[#D4D4D4] font-medium">React</span>
                <span className="text-[#3A3A3A]">·</span>
                <span className="text-[#D4D4D4] font-medium">AI</span>
                <span className="text-[#3A3A3A]">·</span>
                <span className="text-[#D4D4D4] font-medium">Data Science</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Sophisticated Profile Card (5 cols on desktop) */}
          <motion.div 
            className="lg:col-span-5 flex justify-center lg:justify-end"
            variants={imageVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="relative group max-w-sm sm:max-w-md w-full">
              {/* Subtle ambient border glow */}
              <div className="absolute -inset-1 bg-gradient-to-b from-[#C9A96E]/20 via-[#262626]/40 to-transparent rounded-2xl blur-sm opacity-60 group-hover:opacity-80 transition duration-500" />
              
              {/* Image Frame Container */}
              <div className="relative rounded-2xl overflow-hidden bg-[#141414] border border-[#2B2B2B] p-2.5 shadow-2xl">
                <div className="relative rounded-xl overflow-hidden aspect-[3/4] bg-[#0E0E0E]">
                  <img
                    src={profileImg}
                    alt="Kishore - AI & Data Science Graduate"
                    className="w-full h-full object-cover object-top filter grayscale-[12%] contrast-[1.04] group-hover:grayscale-0 group-hover:scale-[1.02] transition-all duration-700 ease-out"
                    loading="eager"
                  />
                  
                  {/* Subtle inner gradient shade */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/80 via-transparent to-transparent pointer-events-none" />

                  {/* Corner Accent Detail */}
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#0B0B0B]/85 backdrop-blur-md border border-[#C9A96E]/30 text-[11px] text-[#C9A96E] font-medium tracking-wider uppercase">
                    M.Sc. DS
                  </div>

                  {/* Bottom Information Bar inside frame */}
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-lg bg-[#0F0F0F]/90 backdrop-blur-md border border-[#262626] flex items-center justify-between">
                    <div>
                      <div className="text-xs font-semibold text-white">Kishore</div>
                      <div className="text-[11px] text-[#A1A1A1]">Periyar Maniammai Univ.</div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[11px] text-[#D4D4D4] font-medium">Available</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
export default Hero;
