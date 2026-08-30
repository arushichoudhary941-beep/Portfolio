import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Trophy, 
  FileText, 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  ArrowRight, 
  Check, 
  Copy, 
  Terminal, 
  Award,
  ArrowUpRight,
  Sparkles,
  Zap,
  Activity,
  Stethoscope,
  Code2
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { StaggerContainer, StaggerItem, elegantEase } from './MotionWrappers';
import { triggerConfetti } from '../utils/confetti';
import InteractiveAgentSimulator from './InteractiveAgentSimulator';

interface HeroProps {
  onOpenResume: () => void;
  onOpenContact: () => void;
  onExploreProjects: () => void;
}

export default function Hero({ onOpenResume, onOpenContact, onExploreProjects }: HeroProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [heroCardMode, setHeroCardMode] = useState<'sandbox' | 'dossier' | 'terminal'>('sandbox');
  const [dossierSubTab, setDossierSubTab] = useState<'overview' | 'stack' | 'accolades'>('overview');

  const handleCopy = (text: string, type: 'email' | 'phone', e?: React.MouseEvent) => {
    navigator.clipboard.writeText(text);
    if (e) triggerConfetti(e.clientX, e.clientY);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleAwardClick = (e: React.MouseEvent) => {
    triggerConfetti(e.clientX, e.clientY);
  };

  return (
    <section id="hero-section" className="relative pt-28 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      
      {/* Dynamic Colorful Ambient Lighting Mesh Orbs */}
      <div className="absolute inset-0 bg-grid-subtle opacity-70 pointer-events-none" />
      
      {/* Top Right Cyan-Emerald Aura */}
      <div className="absolute -top-10 right-0 w-[450px] h-[450px] bg-gradient-to-br from-emerald-400/20 via-cyan-400/20 to-transparent blur-[120px] rounded-full pointer-events-none animate-pulse" style={{ animationDuration: '6s' }} />
      
      {/* Top Left Electric Violet-Indigo Aura */}
      <div className="absolute top-20 -left-20 w-[400px] h-[400px] bg-gradient-to-tr from-violet-600/15 via-indigo-500/15 to-transparent blur-[110px] rounded-full pointer-events-none animate-pulse" style={{ animationDuration: '8s' }} />

      {/* Center Amber Gold Accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-r from-amber-400/10 via-rose-500/10 to-violet-500/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Main Grid: Left Intro + Right Interactive Sandbox & Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Typography & Introduction */}
          <motion.div 
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: elegantEase }}
            className="lg:col-span-6 space-y-6 text-left"
          >
            
            {/* Live Status Pill & Hackathon Tag */}
            <div className="flex flex-wrap items-center gap-2.5">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1, ease: elegantEase }}
                className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/30 text-xs text-emerald-700 dark:text-emerald-300 shadow-sm"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="font-mono text-[11px] font-semibold">Available for AI Engineering Internships</span>
              </motion.div>

              <button
                onClick={handleAwardClick}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-800 dark:text-amber-300 text-xs font-mono font-bold transition-all cursor-pointer shadow-sm hover:scale-105"
                title="Click for celebratory confetti!"
              >
                <Trophy className="w-3.5 h-3.5 text-amber-500" />
                <span>🏆 1st Prize Hackathon Winner</span>
              </button>
            </div>

            {/* Main Headline with Gradient Spark */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-zinc-950 dark:text-white font-heading leading-[1.05]">
                Arushi <span className="bg-gradient-to-r from-cyan-600 via-indigo-600 to-violet-600 dark:from-cyan-400 dark:via-indigo-300 dark:to-violet-400 bg-clip-text text-transparent">Choudhary</span>
              </h1>
              <p className="text-lg sm:text-xl text-zinc-800 dark:text-zinc-200 font-normal leading-relaxed max-w-xl">
                AI Systems Engineer & Full-Stack Developer specializing in{' '}
                <span className="text-zinc-950 dark:text-white font-semibold underline decoration-emerald-500/40 dark:decoration-emerald-400/50 underline-offset-4 decoration-2">
                  autonomous multi-agent loops
                </span>{' '}
                and critical healthcare logistics.
              </p>
            </div>

            {/* Narrative & Credentials Note */}
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl font-light">
              Creator of <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">LifelinkAI</strong> (Autonomous emergency blood dispatch) & <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">SehatAI</strong> (Clinical diagnostic specialist recommender). <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">3x Oracle Certified</strong> in Generative AI, AI Foundations & Data Science.
            </p>

            {/* Action Buttons with Gradient & Shadow Vibrancy */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                id="hero-explore-projects-btn"
                onClick={onExploreProjects}
                className="px-5 py-3 rounded-xl font-semibold text-xs sm:text-sm text-white bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900 dark:from-white dark:via-zinc-100 dark:to-white dark:text-zinc-950 hover:opacity-90 transition-all flex items-center gap-2 shadow-lg shadow-zinc-900/10 dark:shadow-white/10 group cursor-pointer"
              >
                <span>View Selected Works</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-cyan-400 dark:text-cyan-600" />
              </button>

              <button
                id="hero-view-cv-btn"
                onClick={onOpenResume}
                className="px-4 py-3 rounded-xl font-medium text-xs sm:text-sm text-zinc-800 dark:text-zinc-200 bg-white dark:bg-zinc-900/90 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-white/10 hover:border-zinc-300 dark:hover:border-white/25 transition-all flex items-center gap-2 cursor-pointer shadow-sm"
              >
                <FileText className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
                <span>Curriculum Vitae</span>
              </button>

              <button
                id="hero-get-in-touch-btn"
                onClick={() => {
                  triggerConfetti();
                  onOpenContact();
                }}
                className="px-4 py-3 rounded-xl font-semibold text-xs sm:text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 border border-indigo-200 dark:border-indigo-800/50 transition-all flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-indigo-500" />
                <span>Initiate Contact</span>
              </button>
            </div>

            {/* Fast Connect Bar */}
            <div className="pt-2 flex flex-wrap items-center gap-2 sm:gap-2.5 text-xs">
              {/* Copy Email */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 shadow-sm">
                <Mail className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-zinc-950 dark:hover:text-white transition-colors font-mono text-[11px]">
                  {PERSONAL_INFO.email}
                </a>
                <button
                  onClick={(e) => handleCopy(PERSONAL_INFO.email, 'email', e)}
                  className="p-0.5 text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer"
                  title="Copy email"
                >
                  {copiedEmail ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>

              {/* Phone */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 shadow-sm">
                <Phone className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
                <a href={`tel:${PERSONAL_INFO.phone}`} className="hover:text-zinc-950 dark:hover:text-white transition-colors font-mono text-[11px]">
                  {PERSONAL_INFO.phone}
                </a>
                <button
                  onClick={(e) => handleCopy(PERSONAL_INFO.phone, 'phone', e)}
                  className="p-0.5 text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer"
                  title="Copy phone"
                >
                  {copiedPhone ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>

              {/* GitHub */}
              <a
                id="hero-github-link"
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-300 dark:hover:border-white/20 transition-all font-mono text-[11px] shadow-sm"
              >
                <Github className="w-3.5 h-3.5 text-violet-500" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3 text-zinc-400 dark:text-zinc-500" />
              </a>

              {/* LinkedIn */}
              <a
                id="hero-linkedin-link"
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-300 dark:hover:border-white/20 transition-all font-mono text-[11px] shadow-sm"
              >
                <Linkedin className="w-3.5 h-3.5 text-blue-500" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 text-zinc-400 dark:text-zinc-500" />
              </a>
            </div>

          </motion.div>

          {/* Right Column: Interactive Live AI Agent Simulator & Dossier */}
          <motion.div 
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: elegantEase }}
            className="lg:col-span-6"
          >
            <InteractiveAgentSimulator 
              initialMode="lifelink"
              onOpenContact={onOpenContact}
              onOpenResume={onOpenResume}
            />
          </motion.div>

        </div>

        {/* Vibrant Bento Stats Ribbon with Interactive Accents */}
        <StaggerContainer 
          amount={0.2}
          className="pt-10 border-t border-zinc-200 dark:border-white/[0.08] grid grid-cols-2 md:grid-cols-4 gap-6 text-left"
        >
          {/* Card 1 */}
          <StaggerItem className="p-4 rounded-2xl bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/20 dark:border-amber-500/30 space-y-1 shadow-sm hover:scale-[1.02] transition-transform cursor-pointer" onClick={handleAwardClick}>
            <div className="flex items-center justify-between">
              <p className="font-heading text-2xl sm:text-3xl font-bold text-amber-700 dark:text-amber-400 tracking-tight">1st Place</p>
              <Trophy className="w-5 h-5 text-amber-500" />
            </div>
            <p className="text-xs text-zinc-800 dark:text-zinc-200 font-semibold">International Hackathon</p>
            <p className="text-[11px] text-zinc-600 dark:text-zinc-400 font-mono">Fore School of Management</p>
          </StaggerItem>

          {/* Card 2 */}
          <StaggerItem className="p-4 rounded-2xl bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-transparent border border-cyan-500/20 dark:border-cyan-500/30 space-y-1 shadow-sm hover:scale-[1.02] transition-transform">
            <div className="flex items-center justify-between">
              <p className="font-heading text-2xl sm:text-3xl font-bold text-cyan-700 dark:text-cyan-400 tracking-tight">3x Certified</p>
              <Award className="w-5 h-5 text-cyan-500" />
            </div>
            <p className="text-xs text-zinc-800 dark:text-zinc-200 font-semibold">Oracle Cloud Professional</p>
            <p className="text-[11px] text-zinc-600 dark:text-zinc-400 font-mono">Generative AI & Data Science</p>
          </StaggerItem>

          {/* Card 3 */}
          <StaggerItem className="p-4 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent border border-emerald-500/20 dark:border-emerald-500/30 space-y-1 shadow-sm hover:scale-[1.02] transition-transform">
            <div className="flex items-center justify-between">
              <p className="font-heading text-2xl sm:text-3xl font-bold text-emerald-700 dark:text-emerald-400 tracking-tight">7.02 CGPA</p>
              <Zap className="w-5 h-5 text-emerald-500" />
            </div>
            <p className="text-xs text-zinc-800 dark:text-zinc-200 font-semibold">B.Tech Computer Science</p>
            <p className="text-[11px] text-zinc-600 dark:text-zinc-400 font-mono">Lovely Professional Univ.</p>
          </StaggerItem>

          {/* Card 4 */}
          <StaggerItem className="p-4 rounded-2xl bg-gradient-to-br from-violet-500/10 via-purple-500/5 to-transparent border border-violet-500/20 dark:border-violet-500/30 space-y-1 shadow-sm hover:scale-[1.02] transition-transform">
            <div className="flex items-center justify-between">
              <p className="font-heading text-2xl sm:text-3xl font-bold text-violet-700 dark:text-violet-400 tracking-tight">30+ Mentored</p>
              <Sparkles className="w-5 h-5 text-violet-500" />
            </div>
            <p className="text-xs text-zinc-800 dark:text-zinc-200 font-semibold">Cyber Awareness & Python</p>
            <p className="text-[11px] text-zinc-600 dark:text-zinc-400 font-mono">WNS Outreach Campaign</p>
          </StaggerItem>
        </StaggerContainer>

      </div>
    </section>
  );
}

