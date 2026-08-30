import { 
  Users, 
  MapPin, 
  Calendar, 
  CheckCircle2, 
  ShieldCheck, 
  School
} from 'lucide-react';
import { EDUCATION_DATA, TRAINING_EXPERIENCE } from '../data/portfolioData';
import { Reveal, StaggerContainer, StaggerItem } from './MotionWrappers';

export default function ExperienceEducation() {
  return (
    <section id="experience" className="py-24 md:py-32 relative border-t border-zinc-200 dark:border-white/[0.06] bg-zinc-50/50 dark:bg-zinc-950/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Heading with Reveal */}
        <Reveal amount={0.2} className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="font-mono text-sm text-zinc-500 dark:text-zinc-400 tracking-wider uppercase font-semibold">
              04 // Academic Background & Community
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white font-heading">
              Education & Leadership
            </h2>
            <p className="text-zinc-600 dark:text-zinc-300 text-base sm:text-lg max-w-2xl font-normal leading-relaxed">
              Formal training in Computer Science Engineering alongside outreach and technical instruction in Python and cybersecurity awareness.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT: Education Timeline (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <Reveal amount={0.2} className="flex items-center gap-2.5 pb-3 border-b border-zinc-200 dark:border-white/[0.06]">
              <School className="w-5 h-5 text-zinc-500 dark:text-zinc-400" />
              <h3 className="text-lg font-bold text-zinc-950 dark:text-white font-heading">Academic Path</h3>
            </Reveal>

            <StaggerContainer amount={0.15} staggerChildren={0.1} className="space-y-4">
              {EDUCATION_DATA.map((edu) => {
                const isCurrent = edu.period.includes('Present');

                return (
                  <StaggerItem key={edu.id}>
                    <div
                      className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-white/[0.08] hover:border-zinc-300 dark:hover:border-white/20 transition-all text-left space-y-3.5 shadow-sm hover:shadow-md"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2.5">
                            <h4 className="text-lg font-bold text-zinc-950 dark:text-white font-heading">
                              {edu.institution}
                            </h4>
                            {isCurrent && (
                              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                                CURRENT
                              </span>
                            )}
                          </div>
                          <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 font-medium">
                            {edu.degree} {edu.field && `• ${edu.field}`}
                          </p>
                        </div>

                        {/* Score Badge */}
                        <div>
                          <span className="inline-flex items-center px-3 py-1 rounded-lg text-sm font-mono font-bold bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/[0.08] text-zinc-800 dark:text-zinc-200">
                            {edu.scoreType}: {edu.score}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-mono text-zinc-500">
                        <span className="flex items-center gap-1.5">
                          <MapPin className="w-4 h-4 text-zinc-400 dark:text-zinc-500" />
                          <span>{edu.location}</span>
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-4 h-4 text-zinc-400 dark:text-zinc-500" />
                          <span>{edu.period}</span>
                        </span>
                      </div>

                      {edu.highlights && (
                        <div className="mt-2 pt-3 border-t border-zinc-100 dark:border-white/[0.04]">
                          <ul className="space-y-1.5 text-sm text-zinc-600 dark:text-zinc-300 font-normal">
                            {edu.highlights.map((hl, hIdx) => (
                              <li key={hIdx} className="flex items-start gap-2">
                                <CheckCircle2 className="w-4 h-4 text-zinc-400 dark:text-zinc-500 shrink-0 mt-0.5" />
                                <span>{hl}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>

          {/* RIGHT: Leadership & Training (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal amount={0.2} className="flex items-center gap-2.5 pb-3 border-b border-zinc-200 dark:border-white/[0.06]">
              <Users className="w-5 h-5 text-zinc-500 dark:text-zinc-400" />
              <h3 className="text-lg font-bold text-zinc-950 dark:text-white font-heading">Mentorship & Outreach</h3>
            </Reveal>

            <StaggerContainer amount={0.15} staggerChildren={0.12} className="space-y-4 text-left">
              {TRAINING_EXPERIENCE.map((exp) => (
                <StaggerItem key={exp.id}>
                  <div
                    className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-white/[0.08] hover:border-zinc-300 dark:hover:border-white/20 transition-all space-y-4 shadow-sm hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1">
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-mono uppercase font-semibold bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/[0.08]">
                          {exp.badge}
                        </span>
                        <h4 className="text-lg font-bold text-zinc-950 dark:text-white font-heading pt-1">
                          {exp.role}
                        </h4>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400 font-mono font-medium">
                          {exp.organization}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-zinc-500">
                      <Calendar className="w-4 h-4 text-zinc-400 dark:text-zinc-500" />
                      <span>{exp.period}</span>
                    </div>

                    {/* Impact points */}
                    <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-white/[0.04]">
                      <ul className="space-y-2">
                        {exp.points.map((pt, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-200 font-normal leading-relaxed">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400 shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Certificate Note */}
                    {exp.certificateNote && (
                      <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-white/[0.06] flex items-center justify-between text-xs sm:text-sm font-mono">
                        <span className="text-zinc-500">Recognition:</span>
                        <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 font-semibold">
                          <ShieldCheck className="w-4 h-4" />
                          <span>{exp.certificateNote}</span>
                        </span>
                      </div>
                    )}
                  </div>
                </StaggerItem>
              ))}

              {/* Core Strengths */}
              <StaggerItem>
                <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900/30 border border-zinc-200 dark:border-white/[0.06] space-y-2.5 shadow-sm">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">Professional Traits</p>
                  <div className="flex flex-wrap gap-1.5">
                    {['Systems Thinking', 'Clinical Workflows', 'Empathetic Communication', 'Rapid Prototyping', 'Team Mentorship'].map((skill, sIdx) => (
                      <span key={sIdx} className="px-2.5 py-1 rounded text-xs font-mono bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-300 border border-zinc-200 dark:border-white/[0.06]">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            </StaggerContainer>

          </div>

        </div>

      </div>
    </section>
  );
}

