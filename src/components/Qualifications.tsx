import React from 'react';
import { EDUCATION_ITEMS, CERTIFICATION_ITEMS } from '../data/portfolioData';

export const Qualifications: React.FC = () => {
  return (
    <section
      id="qualifications"
      className="relative w-full text-gray-100 py-24 border-t border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-12 relative z-10">
        {/* Heading */}
        <div className="flex flex-col gap-2 mb-12">
          <span className="text-[#a31515] font-bold uppercase text-sm md:text-base tracking-[0.2em]">
            Academic & Professional Credentials
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight uppercase text-white">
            EDUCATION & CERTIFICATIONS.
          </h2>
          <div className="w-24 h-1.5 bg-[#a31515] rounded-full mt-2" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Education Column */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <h3 className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-gray-400">
              Education
            </h3>
            {EDUCATION_ITEMS.map((edu) => (
              <div
                key={edu.id}
                className="glass glass-panel-card rounded-3xl p-6 md:p-8 flex flex-col justify-between gap-6 border border-white/10 hover:border-red-500/40 transition-all duration-300 h-full"
              >
                <div className="flex flex-col gap-3">
                  <span className="inline-flex w-fit px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#a31515]/20 text-red-400 ring-1 ring-red-500/30">
                    {edu.year}
                  </span>
                  <h4 className="text-2xl md:text-3xl font-black text-white leading-tight">
                    {edu.degree}
                  </h4>
                  <p className="text-red-400 font-bold text-sm md:text-base">
                    {edu.institution}
                  </p>
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed mt-1">
                    {edu.details}
                  </p>
                </div>

                {edu.driveUrl && (
                  <a
                    href={edu.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-fit px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/5 hover:bg-[#a31515] text-white border border-white/15 transition-all duration-300"
                  >
                    View Credential ↗
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <h3 className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-gray-400">
              Certifications & Training
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {CERTIFICATION_ITEMS.map((cert) => (
                <div
                  key={cert.id}
                  className="glass glass-panel-card rounded-2xl p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-white/10 hover:border-red-500/40 transition-all duration-300"
                >
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-red-400">
                      {cert.badge}
                    </span>
                    <h4 className="text-lg md:text-xl font-black text-white">
                      {cert.title}
                    </h4>
                    <p className="text-gray-400 text-xs md:text-sm">
                      {cert.issuer}
                    </p>
                  </div>

                  {cert.driveUrl && (
                    <a
                      href={cert.driveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-[#a31515]/80 hover:bg-[#dc2626] text-white transition-all duration-300"
                    >
                      Certificate ↗
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
