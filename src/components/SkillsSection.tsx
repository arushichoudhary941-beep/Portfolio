import { useState, useMemo } from 'react';
import { 
  Code2, 
  Cpu, 
  Layers, 
  Wrench, 
  Sparkles, 
  Check, 
  Search, 
  ArrowUpRight
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Reveal, StaggerContainer, StaggerItem } from './MotionWrappers';

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />;
      case 'Layers':
        return <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />;
      case 'Wrench':
        return <Wrench className="w-4 h-4 text-amber-600 dark:text-amber-400" />;
      case 'Cpu':
        return <Cpu className="w-4 h-4 text-violet-600 dark:text-violet-400" />;
      case 'Sparkles':
      default:
        return <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
    }
  };

  const filteredCategories = useMemo(() => {
    return SKILL_CATEGORIES.map(category => {
      if (selectedCategory !== 'All' && category.title !== selectedCategory) {
        return null;
      }

      if (!searchQuery.trim()) {
        return category;
      }

      const q = searchQuery.toLowerCase().trim();
      const matchedSkills = category.skills.filter(s => 
        s.name.toLowerCase().includes(q) || 
        (s.level && s.level.toLowerCase().includes(q))
      );

      if (matchedSkills.length > 0 || category.title.toLowerCase().includes(q) || category.description.toLowerCase().includes(q)) {
        return {
          ...category,
          skills: matchedSkills.length > 0 ? matchedSkills : category.skills
        };
      }

      return null;
    }).filter(Boolean) as typeof SKILL_CATEGORIES;
  }, [selectedCategory, searchQuery]);

  const totalSkillsCount = useMemo(() => {
    return SKILL_CATEGORIES.reduce((acc, cat) => acc + cat.skills.length, 0);
  }, []);

  return (
    <section id="skills" className="py-24 md:py-32 relative border-t border-zinc-200 dark:border-white/[0.06] bg-zinc-50/50 dark:bg-zinc-950/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading with Reveal */}
        <Reveal amount={0.2} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <span className="font-mono text-sm text-zinc-500 dark:text-zinc-400 tracking-wider uppercase font-semibold">
              02 // Technical Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white font-heading">
              Skills & Engineering Stack
            </h2>
            <p className="text-zinc-600 dark:text-zinc-300 text-base sm:text-lg max-w-2xl font-normal leading-relaxed">
              Systematic toolkit covering systems programming, distributed backends, modern React interfaces, and production agentic pipelines.
            </p>
          </div>

          {/* Filter Controls & Search */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="w-4 h-4 text-zinc-400 dark:text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter stack (Python, React)..."
                className="w-full sm:w-60 pl-10 pr-3.5 py-2 rounded-xl bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-white/[0.08] text-sm text-zinc-900 dark:text-zinc-200 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-zinc-400 dark:focus:border-white/25 transition-colors font-mono shadow-sm dark:shadow-none"
              />
            </div>

            {/* Category tabs */}
            <div className="flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-900/90 p-1.5 rounded-xl border border-zinc-200 dark:border-white/[0.08] overflow-x-auto shadow-inner">
              <button
                onClick={() => setSelectedCategory('All')}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-mono transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === 'All'
                    ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold shadow-md shadow-indigo-500/20'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                }`}
              >
                All ({totalSkillsCount})
              </button>
              {SKILL_CATEGORIES.map(cat => (
                <button
                  key={cat.title}
                  onClick={() => setSelectedCategory(cat.title)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-mono transition-all whitespace-nowrap cursor-pointer ${
                    selectedCategory === cat.title
                      ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold shadow-md shadow-indigo-500/20'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Categories Grid with Staggered Scroll Reveal */}
        {filteredCategories.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-zinc-900/30 rounded-2xl border border-zinc-200 dark:border-white/[0.06] space-y-3">
            <p className="text-base font-mono text-zinc-600 dark:text-zinc-400">No skill matching "{searchQuery}"</p>
            <button
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              className="text-sm font-mono text-indigo-600 dark:text-indigo-400 underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <StaggerContainer
            key={`${selectedCategory}-${searchQuery}`}
            amount={0.1}
            staggerChildren={0.08}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredCategories.map((cat) => (
              <StaggerItem
                key={cat.title}
                className="h-full"
              >
                <div className="p-6 sm:p-7 h-full rounded-2xl bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-white/[0.08] hover:border-zinc-300 dark:hover:border-white/20 transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-md">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 flex items-center justify-center">
                          {getCategoryIcon(cat.iconName)}
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-zinc-950 dark:text-white font-heading">{cat.title}</h3>
                          <p className="text-xs font-mono text-zinc-500">{cat.skills.length} skills listed</p>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-zinc-600 dark:text-zinc-300 font-normal leading-relaxed">
                      {cat.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {cat.skills.map((skill) => (
                        <div
                          key={skill.name}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-mono transition-all border ${
                            skill.highlight
                              ? 'bg-zinc-900 dark:bg-zinc-800 text-white border-zinc-900 dark:border-white/20 font-medium shadow-sm ring-1 ring-emerald-500/30'
                              : 'bg-zinc-100 dark:bg-zinc-900/90 text-zinc-800 dark:text-zinc-200 border-zinc-200 dark:border-white/[0.08]'
                          }`}
                        >
                          {skill.highlight && <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>}
                          <span>{skill.name}</span>
                          {skill.level && (
                            <span className="text-xs text-zinc-400 dark:text-zinc-400 font-normal">
                              ({skill.level})
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom link */}
                  <div className="pt-4 mt-6 border-t border-zinc-200/80 dark:border-white/[0.06] flex items-center justify-between text-xs sm:text-sm font-mono text-zinc-500">
                    <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium">
                      <Check className="w-3.5 h-3.5" />
                      <span>Applied in production</span>
                    </span>
                    <a
                      href="#projects"
                      className="text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white flex items-center gap-1.5 transition-colors font-semibold"
                    >
                      <span>View Projects</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}

      </div>
    </section>
  );
}


