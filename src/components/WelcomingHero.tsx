import React from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  ArrowRight, 
  FileText, 
  Bot, 
  Cpu, 
  Trophy, 
  Zap, 
  MessageSquareCode,
  CheckCircle2,
  Stethoscope,
  Activity,
  HeartHandshake
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { elegantEase } from './MotionWrappers';
import { triggerConfetti } from '../utils/confetti';
import InteractiveParticleBackground from './InteractiveParticleBackground';

interface WelcomingHeroProps {
  onOpenResume: () => void;
  onOpenContact: () => void;
  onExploreProjects: () => void;
}

export default function WelcomingHero({
  onOpenResume,
  onOpenContact,
  onExploreProjects,
}: WelcomingHeroProps) {

  const handleEagerClick = (e: React.MouseEvent) => {
    triggerConfetti(e.clientX, e.clientY);
  };

  return (
    <section id="welcoming-hero" className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
      
      {/* Subtle Interactive Particle Canvas Background */}
      <InteractiveParticleBackground />

      {/* Dynamic Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[360px] bg-gradient-to-r from-indigo-500/15 via-violet-500/15 to-emerald-500/15 dark:from-indigo-600/20 dark:via-purple-600/20 dark:to-emerald-500/15 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-12 -left-20 w-[350px] h-[350px] bg-cyan-500/10 dark:bg-cyan-500/15 blur-[100px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-20 -right-20 w-[400px] h-[400px] bg-amber-500/10 dark:bg-amber-500/15 blur-[110px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
        
        {/* Welcoming Top Tag & Eager Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: elegantEase }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/90 dark:bg-zinc-900/90 border border-zinc-200/90 dark:border-white/[0.1] shadow-sm backdrop-blur-md">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span className="font-mono text-sm font-semibold text-zinc-800 dark:text-zinc-200">
              Actively Seeking AI & Agentic Engineering Roles
            </span>
          </div>

          <button
            onClick={handleEagerClick}
            className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 hover:from-indigo-500/20 hover:via-purple-500/20 hover:to-pink-500/20 border border-indigo-500/30 text-indigo-700 dark:text-indigo-300 font-mono text-sm font-semibold transition-all cursor-pointer shadow-sm hover:scale-105"
            title="Click for celebration"
          >
            <Sparkles className="w-4 h-4 text-indigo-500 group-hover:rotate-12 transition-transform" />
            <span>Eager to Build Next-Gen Agentic AI</span>
            <span className="text-xs bg-indigo-500/20 dark:bg-indigo-500/30 px-2 py-0.5 rounded-full font-medium">✨ Click Me</span>
          </button>
        </motion.div>

        {/* Big Welcoming Greeting & Name */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: elegantEase }}
          className="space-y-4 max-w-4xl mx-auto"
        >
          <div className="flex items-center justify-center gap-2 text-zinc-600 dark:text-zinc-400 font-mono text-base sm:text-lg uppercase tracking-wider font-semibold">
            <span>👋 Hello & Welcome! I am</span>
          </div>

          {/* Prominent Large Name */}
          <h1 
            id="hero-developer-name"
            onClick={handleEagerClick}
            className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold font-heading tracking-tight text-zinc-950 dark:text-white cursor-pointer select-none transition-transform hover:scale-[1.01]"
          >
            <span className="bg-gradient-to-r from-zinc-950 via-indigo-950 to-zinc-900 dark:from-white dark:via-zinc-100 dark:to-zinc-300 bg-clip-text text-transparent">
              {PERSONAL_INFO.name}
            </span>
          </h1>

          {/* Subtitle / Role */}
          <p className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-indigo-600 dark:text-indigo-400 tracking-tight">
            Agentic AI Architect & Full-Stack Systems Developer
          </p>

          {/* Welcoming Eager Passion Paragraph */}
          <p className="text-lg sm:text-xl md:text-2xl text-zinc-700 dark:text-zinc-200 font-normal leading-relaxed max-w-3xl mx-auto pt-2">
            I am driven by a deep passion to <strong className="font-bold text-zinc-950 dark:text-white">engineer autonomous AI agents</strong> that solve mission-critical challenges. From real-time emergency blood dispatch networks to clinical healthcare triage, I am extremely eager to bring ambitious, intelligent agentic workflows to life.
          </p>
        </motion.div>

        {/* Interactive Eager Highlights: What I'm Eager To Build */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: elegantEase }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto text-left"
        >
          <div className="p-4 sm:p-5 rounded-xl bg-white/80 dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-white/[0.08] backdrop-blur-sm shadow-sm hover:border-indigo-400/50 dark:hover:border-indigo-500/40 transition-colors group">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
                <Bot className="w-5 h-5" />
              </div>
              <span className="font-heading font-bold text-sm sm:text-base text-zinc-950 dark:text-white">Autonomous Agents</span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 font-normal leading-relaxed">
              Multi-agent swarms, tool-use reasoning, and dynamic state execution.
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-xl bg-white/80 dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-white/[0.08] backdrop-blur-sm shadow-sm hover:border-amber-400/50 dark:hover:border-amber-500/40 transition-colors group">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform">
                <Activity className="w-5 h-5" />
              </div>
              <span className="font-heading font-bold text-sm sm:text-base text-zinc-950 dark:text-white">Emergency Logistics</span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 font-normal leading-relaxed">
              Real-time donor dispatch & intelligent life-critical routing (LifelinkAI).
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-xl bg-white/80 dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-white/[0.08] backdrop-blur-sm shadow-sm hover:border-emerald-400/50 dark:hover:border-emerald-500/40 transition-colors group">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                <Stethoscope className="w-5 h-5" />
              </div>
              <span className="font-heading font-bold text-sm sm:text-base text-zinc-950 dark:text-white">Clinical AI Triage</span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 font-normal leading-relaxed">
              Diagnostic reasoning and specialist recommendation engines (SehatAI).
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-xl bg-white/80 dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-white/[0.08] backdrop-blur-sm shadow-sm hover:border-violet-400/50 dark:hover:border-violet-500/40 transition-colors group">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400 group-hover:scale-110 transition-transform">
                <Trophy className="w-5 h-5" />
              </div>
              <span className="font-heading font-bold text-sm sm:text-base text-zinc-950 dark:text-white">Hackathon Winner</span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 font-normal leading-relaxed">
              1st Prize @ Fore School Intl Hackathon & 3x Oracle Certified.
            </p>
          </div>
        </motion.div>

        {/* Eager Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: elegantEase }}
          className="flex flex-wrap items-center justify-center gap-4 pt-2"
        >
          <button
            id="hero-build-agent-btn"
            onClick={(e) => {
              triggerConfetti(e.clientX, e.clientY);
              onOpenContact();
            }}
            className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-violet-700 hover:from-indigo-500 hover:via-indigo-600 hover:to-violet-600 text-white font-semibold text-base shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer group"
          >
            <HeartHandshake className="w-5 h-5 text-indigo-200 group-hover:scale-110 transition-transform" />
            <span>Let's Build an Agent Together</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            id="hero-explore-projects-btn"
            onClick={onExploreProjects}
            className="flex items-center gap-2.5 px-5 py-3.5 rounded-xl bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-white/[0.1] font-mono text-sm font-semibold transition-all cursor-pointer shadow-sm hover:border-zinc-300 dark:hover:border-white/20"
          >
            <Bot className="w-4 h-4 text-indigo-500" />
            <span>Explore My Agentic Systems</span>
          </button>

          <button
            id="hero-open-resume-btn"
            onClick={onOpenResume}
            className="flex items-center gap-2.5 px-5 py-3.5 rounded-xl bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-white/[0.1] font-mono text-sm font-semibold transition-all cursor-pointer shadow-sm hover:border-zinc-300 dark:hover:border-white/20"
          >
            <FileText className="w-4 h-4 text-zinc-500" />
            <span>Curriculum Vitae</span>
          </button>
        </motion.div>

      </div>
    </section>
  );
}
