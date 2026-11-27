import React from 'react';
import { certifications } from '../data/certifications';
import { Award, ExternalLink, ShieldCheck, CheckCircle, Clock } from 'lucide-react';

export const Certifications = () => {
  const hasCertifications = certifications && certifications.length > 0;

  return (
    <section id="certifications" className="py-24 border-t border-[#1F1F1F] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[1px] bg-[#C9A96E]" />
              <span className="text-xs uppercase tracking-widest text-[#C9A96E] font-semibold">
                CREDENTIALS & VERIFICATIONS
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white tracking-tight">
              Certifications<span className="text-[#C9A96E]">.</span>
            </h2>
          </div>
          <p className="text-sm text-[#A1A1A1] max-w-md font-light">
            Professional milestones, specialized technical accreditations, and verified industry coursework.
          </p>
        </div>

        {hasCertifications ? (
          /* When certifications are populated in data/certifications.js */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert) => (
              <div
                key={cert.id || cert.title}
                className="p-6 rounded-2xl bg-[#131313] border border-[#262626] hover:border-[#C9A96E]/50 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 rounded-xl bg-[#1A1A1A] text-[#C9A96E] border border-[#2B2B2B]">
                      <Award size={20} />
                    </div>
                    {cert.year && (
                      <span className="text-xs text-[#8A8A8A] font-mono">{cert.year}</span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold font-heading text-white group-hover:text-[#DEC18C] transition-colors mb-1">
                    {cert.title}
                  </h3>

                  <div className="text-xs text-[#A1A1A1] mb-3">
                    {cert.organization}
                  </div>

                  {cert.credentialId && (
                    <div className="text-[11px] font-mono text-[#737373] bg-[#181818] px-2 py-1 rounded inline-block">
                      ID: {cert.credentialId}
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-[#1F1F1F]">
                  {cert.link ? (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#C9A96E] hover:text-[#DEC18C] font-medium"
                    >
                      <span>View Certificate</span>
                      <ExternalLink size={13} />
                    </a>
                  ) : (
                    <span className="text-xs text-[#666666]">Verified Credential</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Clean, editorial placeholder ensuring NO fake or fabricated certificates are shown */
          <div className="p-8 sm:p-10 rounded-2xl bg-[#121212] border border-[#242424] max-w-2xl">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-[#1A1A1A] text-[#C9A96E] border border-[#2E2E2E] flex-shrink-0">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold font-heading text-white mb-2">
                  Verified Accreditation Queue
                </h3>
                <p className="text-sm text-[#A1A1A1] leading-relaxed font-light mb-4">
                  Official certificates and industry-recognized credentials are added exclusively upon verified completion. Continuous specialized studies in AI algorithms, data pipelines, and full-stack engineering are in active progress.
                </p>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#737373]">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#181818] border border-[#262626]">
                    <Clock size={12} className="text-[#C9A96E]" /> In-progress Studies
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#181818] border border-[#262626]">
                    <CheckCircle size={12} className="text-[#C9A96E]" /> Data Architecture
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
export default Certifications;
