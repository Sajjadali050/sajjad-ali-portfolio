import React from 'react';
import {
  SITE,
  EXPERIENCE_ITEMS,
  EDUCATION_ITEMS,
  CERTIFICATION_ITEMS,
} from '../data/portfolioData';

export const Qualifications: React.FC = () => {
  return (
    <section
      id="qualifications"
      className="relative w-full text-gray-100 py-24 border-t border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-12 relative z-10 flex flex-col gap-16">
        {/* Top Heading + Quick CV / Business Card Buttons */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="text-[#a31515] font-bold uppercase text-sm md:text-base tracking-[0.2em]">
              Career Journey & Verified Credentials
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight uppercase text-white">
              EXPERIENCE & CREDENTIALS.
            </h2>
            <div className="w-24 h-1.5 bg-[#a31515] rounded-full mt-2" />
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={SITE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-white/5 hover:bg-white/15 text-white border border-white/15 transition-all"
            >
              Download CV (PDF) ↗
            </a>
            <a
              href={SITE.businessCardUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[#dc2626] hover:bg-[#ef4444] text-white shadow-[0_0_20px_rgba(220,38,38,0.4)] transition-all"
            >
              Digital Business Card ↗
            </a>
          </div>
        </div>

        {/* Row 1: Work Experience (SSCC & Document Controller) */}
        <div className="flex flex-col gap-5">
          <h3 className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-gray-400">
            Work Experience
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {EXPERIENCE_ITEMS.map((exp) => (
              <div
                key={exp.id}
                className={`glass glass-panel-card rounded-3xl p-6 md:p-8 flex flex-col justify-between gap-4 border transition-all duration-300 ${
                  exp.featured
                    ? 'border-red-500/40 bg-gradient-to-br from-[#26080c]/70 to-[#0b0b0f]/80'
                    : 'border-white/10 hover:border-red-500/30'
                }`}
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex w-fit px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                        exp.featured
                          ? 'bg-[#dc2626] text-white'
                          : 'bg-white/10 text-gray-300'
                      }`}
                    >
                      {exp.period}
                    </span>

                    {exp.driveUrl && (
                      <a
                        href={exp.driveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-extrabold text-red-400 hover:text-red-300 underline underline-offset-4"
                      >
                        {exp.linkLabel || 'View Document ↗'}
                      </a>
                    )}
                  </div>

                  <h4 className="text-2xl md:text-3xl font-black text-white mt-1">
                    {exp.role}
                  </h4>
                  <p className="text-red-400 font-bold text-sm md:text-base">
                    {exp.company}
                  </p>
                  <p className="text-gray-300 text-sm md:text-base leading-relaxed mt-1">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Education (2 Cards) */}
        <div className="flex flex-col gap-5">
          <h3 className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-gray-400">
            Education (2)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EDUCATION_ITEMS.map((edu) => (
              <div
                key={edu.id}
                className="glass glass-panel-card rounded-3xl p-6 md:p-8 flex flex-col justify-between gap-6 border border-white/10 hover:border-red-500/40 transition-all duration-300"
              >
                <div className="flex flex-col gap-2.5">
                  <span className="inline-flex w-fit px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#a31515]/20 text-red-400 ring-1 ring-red-500/30">
                    {edu.year}
                  </span>
                  <h4 className="text-xl md:text-2xl font-black text-white leading-tight mt-1">
                    {edu.degree}
                  </h4>
                  <p className="text-red-400 font-bold text-sm md:text-base">
                    {edu.institution}
                  </p>
                  <p className="text-gray-400 text-sm leading-relaxed mt-1">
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
                    {edu.buttonText}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Row 3: Certifications & Credentials (5 Cards) */}
        <div className="flex flex-col gap-5">
          <h3 className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-gray-400">
            Certifications & Credentials (5)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CERTIFICATION_ITEMS.map((cert, idx) => (
              <div
                key={cert.id}
                className={`glass glass-panel-card rounded-2xl p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-white/10 hover:border-red-500/40 transition-all duration-300 ${
                  idx === CERTIFICATION_ITEMS.length - 1 ? 'md:col-span-2' : ''
                }`}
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
                    className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#a31515]/80 hover:bg-[#dc2626] text-white transition-all duration-300"
                  >
                    {cert.buttonText}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
