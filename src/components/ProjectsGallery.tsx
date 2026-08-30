import { useState } from 'react';
import { 
  Trophy, 
  Github, 
  Play, 
  Search, 
  CheckCircle2, 
  Stethoscope,
  Activity,
  ArrowUpRight,
  Sparkles,
  Zap
} from 'lucide-react';
import { Project } from '../types';
import { PROJECTS } from '../data/portfolioData';
import { Reveal, StaggerContainer, StaggerItem } from './MotionWrappers';
import { triggerConfetti } from '../utils/confetti';

interface ProjectsGalleryProps {
  onSelectProject: (project: Project) => void;
}

export default function ProjectsGallery({ onSelectProject }: ProjectsGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filterOptions = ['All', 'Agentic AI', 'Healthcare Systems', 'Full-Stack'];

  const filteredProjects = PROJECTS.filter((p) => {
    const matchesFilter =
      activeFilter === 'All' ||
      p.category === activeFilter ||
      (activeFilter === 'Healthcare Systems' && (p.id === 'sehat-ai' || p.id === 'lifelink-ai')) ||
      (activeFilter === 'Full-Stack' && p.techStack.includes('React.js'));

    const matchesSearch =
      searchQuery.trim() === '' ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.overview.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.techStack.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesFilter && matchesSearch;
  });

  return (
    <section id="projects" className="py-20 md:py-28 relative border-t border-zinc-200 dark:border-white/[0.06] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with Intersection Reveal */}
        <Reveal amount={0.2} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 font-mono text-sm text-indigo-600 dark:text-indigo-400 tracking-wider uppercase font-semibold">
              <Sparkles className="w-4 h-4" />
              <span>01 // Selected Engineering Projects</span>
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white font-heading">
              Featured Systems & Case Studies
            </h2>
            <p className="text-zinc-600 dark:text-zinc-300 text-base sm:text-lg max-w-2xl font-normal leading-relaxed">
              Autonomous multi-agent workflows and resilient healthcare platforms engineered for high-stakes clinical decisioning and emergency coordination.
            </p>
          </div>

          {/* Search & Filters */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="w-4 h-4 text-zinc-400 dark:text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search stack or title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-60 pl-10 pr-3.5 py-2 rounded-xl bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-white/[0.08] text-sm text-zinc-900 dark:text-zinc-200 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-indigo-400 dark:focus:border-indigo-400/40 transition-colors font-mono shadow-sm"
              />
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-900/90 p-1.5 rounded-xl border border-zinc-200 dark:border-white/[0.08] overflow-x-auto shadow-inner">
              {filterOptions.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm transition-all whitespace-nowrap font-mono cursor-pointer ${
                    activeFilter === cat
                      ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold shadow-md shadow-indigo-500/20'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Projects Grid with Staggered Scroll Reveal */}
        <StaggerContainer
          key={`${activeFilter}-${searchQuery}`}
          amount={0.15}
          staggerChildren={0.15}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {filteredProjects.map((project) => {
            const isLifelink = project.id === 'lifelink-ai';

            return (
              <StaggerItem
                key={project.id}
                className="h-full"
              >
                <div
                  id={`project-card-${project.id}`}
                  className={`group h-full rounded-2xl bg-white dark:bg-zinc-900/50 border transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-2xl hover:scale-[1.01] ${
                    isLifelink 
                      ? 'border-amber-500/30 hover:border-amber-500/60 shadow-amber-500/5' 
                      : 'border-emerald-500/30 hover:border-emerald-500/60 shadow-emerald-500/5'
                  }`}
                >
                  {/* Visual Header / Mockup Preview with Vibrant Subtle Color Tone */}
                  <div className={`p-6 sm:p-7 border-b flex flex-col justify-between space-y-4 ${
                    isLifelink 
                      ? 'border-amber-500/20 bg-gradient-to-br from-amber-500/10 via-rose-500/5 to-transparent' 
                      : 'border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent'
                  }`}>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3.5">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center border shadow-sm ${
                          isLifelink 
                            ? 'bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400' 
                            : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
                        }`}>
                          {isLifelink ? <Activity className="w-6 h-6 animate-pulse" /> : <Stethoscope className="w-6 h-6" />}
                        </div>
                        <div>
                          <h3 className="text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-white font-heading group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                            {project.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-zinc-500 font-mono">{project.timeline}</p>
                        </div>
                      </div>

                      {project.badge && (
                        <button
                          onClick={(e) => {
                            if (isLifelink) {
                              e.stopPropagation();
                              triggerConfetti(e.clientX, e.clientY);
                            }
                          }}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-mono font-bold transition-all shadow-sm ${
                            isLifelink 
                              ? 'bg-amber-500/20 text-amber-800 dark:text-amber-300 border border-amber-500/40 hover:scale-105 cursor-pointer' 
                              : 'bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-500/40'
                          }`}
                          title={isLifelink ? 'Click for confetti!' : undefined}
                        >
                          {isLifelink && <Trophy className="w-4 h-4 text-amber-500 animate-bounce" />}
                          <span>{project.badge}</span>
                        </button>
                      )}
                    </div>

                    <p className="text-sm sm:text-base text-zinc-800 dark:text-zinc-100 font-medium leading-relaxed">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="p-6 sm:p-7 space-y-6 flex-1 flex flex-col justify-between text-left">
                    
                    {/* Summary */}
                    <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed font-normal">
                      {project.overview}
                    </p>

                    {/* Highlights */}
                    <div className="space-y-2.5 py-1">
                      <p className="text-xs sm:text-sm font-mono uppercase tracking-wider text-zinc-500 font-semibold">
                        Technical Architecture & Impact:
                      </p>
                      <ul className="space-y-2">
                        {project.highlights.slice(0, 3).map((hl, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-200 font-normal">
                            <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${
                              isLifelink ? 'text-amber-500' : 'text-emerald-500'
                            }`} />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Stack Chips with Colorful Borders */}
                    <div className="space-y-2 pt-2 border-t border-zinc-200/80 dark:border-white/[0.06]">
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 rounded-lg text-xs sm:text-sm font-mono font-medium bg-zinc-100 dark:bg-zinc-900/90 text-zinc-800 dark:text-zinc-200 border border-zinc-200/80 dark:border-white/10 hover:border-indigo-400/50 transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Bar */}
                    <div className="pt-4 border-t border-zinc-200/80 dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
                      <button
                        id={`run-demo-${project.id}`}
                        onClick={() => onSelectProject(project)}
                        className={`px-5 py-3 rounded-xl text-sm font-bold flex items-center gap-2 transition-all shadow-md cursor-pointer text-white ${
                          isLifelink
                            ? 'bg-gradient-to-r from-amber-600 via-rose-600 to-red-600 hover:opacity-95 shadow-amber-600/20'
                            : 'bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:opacity-95 shadow-emerald-600/20'
                        }`}
                      >
                        <Play className="w-4 h-4 fill-current" />
                        <span>Interactive Case Study & Specs</span>
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-3 rounded-xl text-sm font-mono font-semibold text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-white/[0.08] flex items-center gap-2 transition-colors shadow-sm"
                      >
                        <Github className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
                        <span>Source</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500" />
                      </a>
                    </div>

                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16 bg-white dark:bg-zinc-900/30 rounded-2xl border border-zinc-200 dark:border-white/[0.06] space-y-3">
            <p className="text-sm font-mono text-zinc-600 dark:text-zinc-400">No project matched "{searchQuery}"</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveFilter('All');
              }}
              className="text-xs font-mono text-indigo-600 dark:text-indigo-400 underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}

