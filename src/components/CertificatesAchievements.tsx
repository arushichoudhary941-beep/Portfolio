import React from 'react';
import { 
  Trophy, 
  Award, 
  Sparkles, 
  Cpu, 
  LineChart, 
  CheckCircle2, 
  ShieldCheck, 
  Building2,
  Calendar
} from 'lucide-react';
import { CERTIFICATES, ACHIEVEMENTS } from '../data/portfolioData';
import { Reveal, StaggerContainer, StaggerItem } from './MotionWrappers';
import { triggerConfetti } from '../utils/confetti';

export default function CertificatesAchievements() {
  const getCertIcon = (name: string) => {
    switch (name) {
      case 'Sparkles':
        return <Sparkles className="w-4 h-4 text-amber-500" />;
      case 'Cpu':
        return <Cpu className="w-4 h-4 text-cyan-500" />;
      case 'LineChart':
        return <LineChart className="w-4 h-4 text-violet-500" />;
      default:
        return <Award className="w-4 h-4 text-indigo-500" />;
    }
  };

  const handleSpotlightClick = (e: React.MouseEvent) => {
    triggerConfetti(e.clientX, e.clientY);
  };

  return (
    <section id="certifications" className="py-24 md:py-32 relative border-t border-zinc-200 dark:border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Heading with Reveal */}
        <Reveal amount={0.2} className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="font-mono text-sm text-zinc-500 dark:text-zinc-400 tracking-wider uppercase font-semibold">
              03 // Honors & Industry Credentials
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white font-heading">
              Accolades & Certifications
            </h2>
            <p className="text-zinc-600 dark:text-zinc-300 text-base sm:text-lg max-w-2xl font-normal leading-relaxed">
              International competitive hackathon championship and official Oracle enterprise credentials in Generative AI, AI Foundations, and Data Science.
            </p>
          </div>
        </Reveal>

        {/* 1. International Hackathon 1st Place Spotlight with Reveal */}
        {ACHIEVEMENTS.map((ach) => (
          <Reveal
            key={ach.id}
            amount={0.15}
            yOffset={28}
            className="relative rounded-2xl bg-gradient-to-br from-amber-500/10 via-white to-amber-50/30 dark:from-amber-500/15 dark:via-zinc-900/40 dark:to-zinc-950/60 border border-amber-500/40 p-7 sm:p-9 shadow-md hover:shadow-xl transition-all overflow-hidden cursor-pointer group"
            onClick={handleSpotlightClick}
          >
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Trophy & Title */}
              <div className="lg:col-span-8 space-y-4 text-left">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-mono font-bold bg-amber-500/15 text-amber-900 dark:text-amber-300 border border-amber-500/30">
                    <Trophy className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    <span>{ach.rank}</span>
                  </span>
                  
                  <span className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 font-mono flex items-center gap-1.5 font-medium">
                    <Building2 className="w-4 h-4 text-zinc-400 dark:text-zinc-500" />
                    <span>{ach.organization}, {ach.location}</span>
                  </span>

                  <span className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 font-mono flex items-center gap-1.5 font-medium">
                    <Calendar className="w-4 h-4 text-zinc-400 dark:text-zinc-500" />
                    <span>{ach.date}</span>
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-zinc-950 dark:text-white font-heading tracking-tight">
                  {ach.title}
                </h3>

                <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-200 leading-relaxed font-normal">
                  {ach.description}
                </p>

                <div className="p-4 sm:p-5 rounded-xl bg-white/80 dark:bg-zinc-950/60 border border-zinc-200 dark:border-white/[0.06] space-y-1.5">
                  <p className="text-xs sm:text-sm font-mono font-bold text-amber-700 dark:text-amber-300 uppercase tracking-wider">Judges' Evaluation & Innovation:</p>
                  <p className="text-sm text-zinc-700 dark:text-zinc-200 font-normal leading-relaxed">
                    {ach.impact}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {ach.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg text-xs sm:text-sm font-mono font-medium bg-amber-500/10 text-amber-900 dark:text-amber-300 border border-amber-500/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Visual Highlight Box */}
              <div className="lg:col-span-4 flex flex-col items-center justify-center p-7 rounded-2xl bg-white dark:bg-zinc-950/70 border border-zinc-200 dark:border-white/[0.08] text-center space-y-3.5 shadow-sm">
                <div className="w-16 h-16 rounded-2xl bg-amber-500/10 dark:bg-zinc-900 border border-amber-500/40 flex items-center justify-center shadow-inner">
                  <Trophy className="w-8 h-8 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <p className="text-lg font-bold text-zinc-950 dark:text-white font-heading">Fore School of Management</p>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-mono mt-0.5">International Hackathon • New Delhi</p>
                </div>
                <div className="pt-2 border-t border-zinc-200 dark:border-white/[0.06] w-full text-center">
                  <span className="text-xs sm:text-sm font-mono font-semibold text-emerald-600 dark:text-emerald-400">✓ Official 1st Position Award</span>
                </div>
              </div>

            </div>
          </Reveal>
        ))}

        {/* 2. Oracle Professional Certifications Section with Staggered Reveal */}
        <div className="space-y-6">
          <Reveal amount={0.2} className="flex items-center justify-between border-b border-zinc-200 dark:border-white/[0.06] pb-4">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 flex items-center justify-center font-mono font-bold text-sm text-zinc-800 dark:text-zinc-200">
                OCI
              </div>
              <div>
                <h3 className="text-xl font-bold text-zinc-950 dark:text-white font-heading">Oracle Certified Professional Suite</h3>
                <p className="text-xs sm:text-sm text-zinc-500 font-mono">Issued Oct 2025 • Oracle Cloud Infrastructure</p>
              </div>
            </div>
            <span className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-mono font-medium bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300">
              <ShieldCheck className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
              <span>3 Verified Badges</span>
            </span>
          </Reveal>

          <StaggerContainer
            amount={0.15}
            staggerChildren={0.1}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {CERTIFICATES.map((cert) => (
              <StaggerItem
                key={cert.id}
                className="h-full"
              >
                <div className="p-6 sm:p-7 h-full rounded-2xl bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-white/[0.08] hover:border-zinc-300 dark:hover:border-white/20 transition-all duration-300 flex flex-col justify-between space-y-5 shadow-sm hover:shadow-md">
                  <div className="space-y-4 text-left">
                    {/* Top Bar */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 flex items-center justify-center">
                        {getCertIcon(cert.iconName)}
                      </div>
                      <span className="px-2.5 py-1 rounded-lg text-xs font-mono uppercase font-semibold bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/[0.08]">
                        {cert.issuer}
                      </span>
                    </div>

                    {/* Title & Issued Date */}
                    <div>
                      <h4 className="text-lg font-bold text-zinc-950 dark:text-white font-heading">
                        {cert.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-zinc-500 font-mono mt-1">Issued: {cert.issuedDate}</p>
                    </div>

                    {/* Topics Covered */}
                    <div className="space-y-2 pt-2">
                      <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 font-semibold">
                        Domains Mastered:
                      </p>
                      <ul className="space-y-1.5 text-sm text-zinc-700 dark:text-zinc-200 font-normal">
                        {cert.topics.map((t, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400 shrink-0" />
                            <span>{t}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Footer Validation */}
                  <div className="pt-4 border-t border-zinc-200/80 dark:border-white/[0.06] flex items-center justify-between text-xs sm:text-sm font-mono text-zinc-500">
                    <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium">
                      <ShieldCheck className="w-4 h-4" />
                      <span>Verified Credential</span>
                    </span>
                    <span>Oracle Cloud</span>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

      </div>
    </section>
  );
}

