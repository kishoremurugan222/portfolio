import React from 'react';
import { Mail, Linkedin, Github, ArrowUp } from 'lucide-react';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-[#1C1C1C] bg-[#090909]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand & Tagline */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="font-heading text-lg font-bold tracking-widest text-white">
                KISHORE
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]" />
            </div>
            <p className="text-xs text-[#8A8A8A] mt-1 font-light">
              AI & Data Science Enthusiast
            </p>
          </div>

          {/* Social Links & Back to Top */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <a
                href="https://github.com/kishoremurugan222/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2 rounded-lg text-[#8A8A8A] hover:text-[#C9A96E] hover:bg-[#141414] transition-colors"
              >
                <Github size={16} />
              </a>
              <a
                href="https://www.linkedin.com/in/kishoremurugan366051/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2 rounded-lg text-[#8A8A8A] hover:text-[#C9A96E] hover:bg-[#141414] transition-colors"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="kishoremurugan666@gmail.com"
                aria-label="Email Kishore"
                className="p-2 rounded-lg text-[#8A8A8A] hover:text-[#C9A96E] hover:bg-[#141414] transition-colors"
              >
                <Mail size={16} />
              </a>
            </div>

            <span className="w-[1px] h-4 bg-[#262626] hidden sm:block" />

            <button
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="p-2 rounded-lg text-[#8A8A8A] hover:text-white hover:bg-[#141414] border border-[#222222] transition-colors"
            >
              <ArrowUp size={16} />
            </button>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-[#161616] text-center text-xs text-[#555555]">
          © 2026 Kishore. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
export default Footer;
