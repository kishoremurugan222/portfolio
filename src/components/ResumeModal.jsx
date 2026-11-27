import React from 'react';
import { X, Download, ExternalLink, GraduationCap, Briefcase, Award, CheckCircle2 } from 'lucide-react';

export const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    // In a real deployment this would link to an actual PDF file
    window.print();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-title"
    >
      <div 
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#121212] border border-[#262626] rounded-xl p-6 sm:p-8 shadow-2xl text-[#F5F5F5]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-[#262626] pb-4 mb-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#C9A96E] font-medium">Curriculum Vitae</span>
            <h2 id="resume-title" className="text-2xl font-bold font-heading text-white mt-1">Kishore</h2>
            <p className="text-sm text-[#A1A1A1]">AI & Data Science Enthusiast · Periyar Maniammai University</p>
          </div>
          <button 
            onClick={onClose}
            aria-label="Close resume preview"
            className="p-2 text-[#A1A1A1] hover:text-white rounded-lg hover:bg-[#1C1C1C] transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content Body */}
        <div className="space-y-6 text-sm">
          {/* Summary */}
          <div>
            <h3 className="text-xs uppercase tracking-wider text-[#C9A96E] font-semibold mb-2">Professional Profile</h3>
            <p className="text-[#D4D4D4] leading-relaxed">
              M.Sc. Data Science student with proven foundation in Artificial Intelligence, machine learning algorithms, and modern software development. Experienced in building practical data-driven solutions with Python, modern web frameworks, and relational/document databases.
            </p>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-xs uppercase tracking-wider text-[#C9A96E] font-semibold mb-3 flex items-center gap-2">
              <GraduationCap size={16} /> Education
            </h3>
            <div className="space-y-3">
              <div className="border-l-2 border-[#C9A96E]/50 pl-3">
                <div className="font-semibold text-white">M.Sc. Data Science</div>
                <div className="text-[#A1A1A1] text-xs">Periyar Maniammai University · Currently Pursuing</div>
              </div>
              <div className="border-l-2 border-[#262626] pl-3">
                <div className="font-semibold text-white">B.Sc. Data Science</div>
                <div className="text-[#A1A1A1] text-xs">Periyar Maniammai University · Graduated</div>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div>
            <h3 className="text-xs uppercase tracking-wider text-[#C9A96E] font-semibold mb-3 flex items-center gap-2">
              <Briefcase size={16} /> Experience
            </h3>
            <div className="border-l-2 border-[#C9A96E]/50 pl-3">
              <div className="flex justify-between items-baseline">
                <span className="font-semibold text-white">AI Developer Intern</span>
                <span className="text-xs text-[#C9A96E]">May 2026 — June 2026</span>
              </div>
              <div className="text-[#A1A1A1] text-xs mb-1">ESOL Technologies</div>
              <p className="text-[#B5B5B5] text-xs leading-relaxed">
                Worked as an AI Developer Intern and gained practical exposure to AI and data-related development in an industry environment.
              </p>
            </div>
          </div>

          {/* Core Technical Competencies */}
          <div>
            <h3 className="text-xs uppercase tracking-wider text-[#C9A96E] font-semibold mb-2">Core Technical Competencies</h3>
            <div className="flex flex-wrap gap-1.5">
              {['Python', 'Java', 'JavaScript', 'HTML', 'React.js', 'Tailwind CSS', 'Express.js', 'MySQL', 'MongoDB'].map(skill => (
                <span key={skill} className="px-2.5 py-1 text-xs bg-[#1A1A1A] border border-[#2E2E2E] rounded text-[#E5E5E5]">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Key Honor */}
          <div>
            <h3 className="text-xs uppercase tracking-wider text-[#C9A96E] font-semibold mb-2 flex items-center gap-2">
              <Award size={16} /> Key Achievement
            </h3>
            <div className="flex items-center gap-2 text-xs bg-[#161616] p-3 rounded-lg border border-[#262626]">
              <CheckCircle2 size={16} className="text-[#C9A96E] flex-shrink-0" />
              <div>
                <span className="font-medium text-white">1st Prize Winner</span> — Python Debugging Contest
              </div>
            </div>
          </div>
        </div>

        {/* Action Footer */}
        <div className="mt-8 pt-4 border-t border-[#262626] flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-[#737373]">
            Verified official portfolio credential document
          </p>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={handleDownload}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium rounded-lg bg-[#C9A96E] text-[#0B0B0B] hover:bg-[#DEC18C] transition-colors"
            >
              <Download size={14} /> Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="flex-1 sm:flex-initial px-4 py-2 text-xs font-medium rounded-lg bg-[#1F1F1F] text-[#E0E0E0] hover:bg-[#2A2A2A] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ResumeModal;
