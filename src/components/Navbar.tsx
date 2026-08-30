import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, ArrowUpRight, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import ThemeToggle from './ThemeToggle';
import FontSwitcher from './FontSwitcher';

interface NavbarProps {
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export default function Navbar({ onOpenResume, onOpenContact }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Work', href: '#projects' },
    { label: 'Capabilities', href: '#skills' },
    { label: 'Accolades', href: '#certifications' },
    { label: 'Background', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/85 dark:bg-[#08090d]/85 backdrop-blur-xl border-b border-zinc-200/80 dark:border-white/[0.07] py-3.5 shadow-sm dark:shadow-none'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand */}
        <a
          id="nav-brand-logo"
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 group"
        >
          <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 flex items-center justify-center font-mono text-sm font-bold text-zinc-900 dark:text-white group-hover:border-zinc-300 dark:group-hover:border-white/30 group-hover:bg-zinc-200 dark:group-hover:bg-zinc-800 transition-all shadow-sm">
            AC
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-heading font-bold text-zinc-900 dark:text-white text-base sm:text-lg tracking-tight group-hover:text-zinc-700 dark:group-hover:text-zinc-200 transition-colors">
                {PERSONAL_INFO.name}
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse"></span>
                <span className="hidden sm:inline">Open to Roles</span>
              </span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 font-mono font-medium tracking-tight">AI & Full-Stack Engineer</p>
          </div>
        </a>

        {/* Desktop Nav Pills */}
        <nav className="hidden md:flex items-center gap-1.5 bg-zinc-100/90 dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-white/[0.08] rounded-full px-3.5 py-1.5 backdrop-blur-md shadow-inner">
          {navLinks.map((link) => (
            <a
              key={link.label}
              id={`nav-link-${link.label.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="px-4 py-1.5 rounded-full text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:bg-white/80 dark:hover:bg-white/[0.06] transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Buttons, Typography & Theme Toggle */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Typography Preset Picker */}
          <FontSwitcher id="navbar-font-switcher" />

          {/* Theme Toggle Button */}
          <ThemeToggle id="navbar-theme-toggle" />

          <button
            id="nav-resume-button"
            onClick={onOpenResume}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-zinc-700 dark:text-zinc-300 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900/80 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-white/[0.08] dark:hover:border-white/20 transition-all cursor-pointer shadow-sm"
          >
            <FileText className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
            <span>CV</span>
          </button>

          <button
            id="nav-contact-button"
            onClick={onOpenContact}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-white dark:text-zinc-950 bg-zinc-900 dark:bg-white hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all shadow-sm cursor-pointer"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-4 h-4 text-white dark:text-zinc-950" />
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex sm:hidden items-center gap-2">
          <FontSwitcher id="mobile-nav-font-switcher" isMobile />
          <ThemeToggle id="mobile-nav-theme-toggle" />

          <button
            id="nav-mobile-resume-btn"
            onClick={onOpenResume}
            className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-200"
            title="View Resume"
          >
            <FileText className="w-4 h-4 text-zinc-600 dark:text-zinc-300" />
          </button>
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-nav-drawer" className="sm:hidden bg-white/95 dark:bg-[#0c0e14]/95 border-b border-zinc-200 dark:border-white/10 px-6 py-5 shadow-2xl backdrop-blur-2xl animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-4 py-2.5 rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/[0.04] transition-colors"
              >
                {link.label}
              </a>
            ))}
            
            <div className="pt-3 mt-2 border-t border-zinc-200 dark:border-white/10 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-200 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10"
              >
                <FileText className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
                <span>View CV / Resume</span>
              </button>
              
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold text-white dark:text-zinc-950 bg-zinc-900 dark:bg-white"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Arushi</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

