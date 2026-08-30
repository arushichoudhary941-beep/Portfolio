import { useState } from 'react';
import { 
  X, 
  Printer, 
  Copy, 
  Check
} from 'lucide-react';
import { 
  PERSONAL_INFO
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyTextCV = () => {
    const textCV = `
ARUSHI CHOUDHARY
Email: ${PERSONAL_INFO.email} | Phone: ${PERSONAL_INFO.phone}
LinkedIn: ${PERSONAL_INFO.linkedin}
GitHub: ${PERSONAL_INFO.github}

SKILLS:
- Languages: Java, JavaScript, C, C++, Python
- Technologies: HTML, CSS, Node.js, React, Tailwind CSS, Express.js, Agentic AI, AI Fundamentals, Generative AI
- Databases/Tools: MySQL, MongoDB, Git, GitHub, Oracle Cloud Platforms
- Soft Skills: Problem solving, Team collaboration, Time management, Adaptability

PROJECTS:
1. SehatAI | Aug 2026 - Present
- Developed a comprehensive agentic AI healthcare assistant trained on extensive medical data to serve as an all-in-one health management tool.
- Core feature: intelligent specialist doctor recommendation engine — analyzes patient symptoms and medical history to suggest the most relevant specialist for consultation.
- Designed to reduce the barrier to quality healthcare by guiding users to the right medical professionals quickly and accurately.
- Tech Stack: React.js, Node.js, Python, MongoDB

2. LifelinkAI | Sept 2025 – Nov 2025
- Developed a fully agentic AI system to solve the critical problem of blood unavailability — intelligently connects patients in need with donors and nearby blood banks in real time.
- The AI autonomously identifies blood type matches, locates available donors, and coordinates urgent requests when blood banks report shortages.
- Won 1st Prize at the International Hackathon conducted by Fore School of Management for this solution addressing a real-world healthcare emergency gap.
- Tech Stack: MongoDB, Express.js, React.js, Node.js, Tailwind CSS, OpenAI

TRAINING & LEADERSHIP:
- Cyber Awareness - Summer Campaign | Lovely Professional University | Jun 2025 - Jul 2025
- Led a Cyber Awareness Campaign under WNS, educating 30+ students on essential cybersecurity practices and responsible digital behavior.
- Mentored students in Python programming and successfully facilitated CyberSmart certification.

CERTIFICATES:
- Generative AI Professional | Oracle | Oct 2025
- AI Foundations Associate | Oracle | Oct 2025
- Data Science Professional | Oracle | Oct 2025

ACHIEVEMENTS:
- Secured 1st Place in an international-level hackathon organized by Fore School of Management, New Delhi.

EDUCATION:
- Lovely Professional University: B.Tech Computer Science and Engineering (Aug 2025 - Present) | CGPA: 7.02
- De Nobili School: Higher Secondary Education (May 2023 - Mar 2025) | 72.8%
- De Nobili School: Secondary Education (Jun 2022 - Mar 2023) | 83.5%
    `.trim();

    navigator.clipboard.writeText(textCV);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div 
      id="resume-modal-overlay" 
      className="resume-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-zinc-950/60 dark:bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
    >
      <div 
        id="resume-modal-card" 
        className="resume-modal-container relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-white/[0.08] rounded-2xl shadow-2xl overflow-hidden my-auto text-zinc-900 dark:text-zinc-100"
      >
        
        {/* Header Toolbar (Hidden during Print) */}
        <div className="no-print print:hidden p-4 sm:p-5 border-b border-zinc-200 dark:border-white/[0.06] bg-zinc-50 dark:bg-zinc-900/60 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-heading font-bold text-zinc-950 dark:text-white text-lg">Curriculum Vitae</span>
            <span className="text-sm text-zinc-500 font-mono">/ Arushi Choudhary</span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              id="copy-cv-text-btn"
              onClick={handleCopyTextCV}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-mono bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/[0.08] transition-colors cursor-pointer shadow-sm font-medium"
              title="Copy plain text CV to clipboard"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'COPIED' : 'COPY TEXT'}</span>
            </button>

            <button
              id="print-cv-btn"
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-mono bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition-all cursor-pointer shadow-sm hover:shadow-indigo-500/20 active:scale-95"
              title="Print or export PDF version"
            >
              <Printer className="w-4 h-4" />
              <span>Print</span>
            </button>

            <button
              id="close-resume-modal-btn"
              onClick={onClose}
              className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white border border-zinc-200 dark:border-white/[0.08] transition-colors cursor-pointer"
              title="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable / Viewable Resume Document Body */}
        <div 
          id="printable-cv-document" 
          className="resume-print-body flex-1 overflow-y-auto p-6 sm:p-10 bg-white dark:bg-zinc-950 space-y-7 font-sans print:bg-white print:text-black print:p-0 print:m-0 text-left"
        >
          
          {/* Resume Header */}
          <div className="resume-section space-y-3.5 border-b border-zinc-200 dark:border-white/[0.06] pb-5 print:border-zinc-400">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight text-zinc-950 dark:text-white font-heading print:text-black">
                {PERSONAL_INFO.name}
              </h1>
              <span className="text-sm font-mono text-zinc-500 print:text-zinc-700">
                {PERSONAL_INFO.location}
              </span>
            </div>
            
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 text-xs sm:text-sm font-mono text-zinc-600 dark:text-zinc-400 print:text-black">
              <span><strong>Email:</strong> <a href={`mailto:${PERSONAL_INFO.email}`} className="text-zinc-800 dark:text-zinc-200 print:text-black hover:underline">{PERSONAL_INFO.email}</a></span>
              <span>•</span>
              <span><strong>Phone:</strong> <a href={`tel:${PERSONAL_INFO.phone}`} className="text-zinc-800 dark:text-zinc-200 print:text-black hover:underline">{PERSONAL_INFO.phone}</a></span>
              <span>•</span>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="text-zinc-800 dark:text-zinc-300 print:text-black hover:underline">
                LinkedIn
              </a>
              <span>•</span>
              <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="text-zinc-800 dark:text-zinc-300 print:text-black hover:underline">
                GitHub
              </a>
            </div>
          </div>

          {/* Section: Skills */}
          <div className="resume-section space-y-2.5">
            <h2 className="text-xs sm:text-sm font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 border-b border-zinc-200 dark:border-white/[0.06] pb-1 print:text-zinc-800 print:border-zinc-300 font-bold">
              Technical Skills
            </h2>
            <div className="text-sm space-y-2 text-zinc-700 dark:text-zinc-300 font-normal print:text-black">
              <p><strong className="text-zinc-950 dark:text-white font-mono print:text-black">Languages:</strong> Java, JavaScript, C, C++, Python</p>
              <p><strong className="text-zinc-950 dark:text-white font-mono print:text-black">Technologies & AI:</strong> React.js, Node.js, Express.js, Agentic AI, AI Foundations, Generative AI, Tailwind CSS, HTML5, CSS3</p>
              <p><strong className="text-zinc-950 dark:text-white font-mono print:text-black">Databases & Cloud:</strong> MySQL, MongoDB, Git, GitHub, Oracle Cloud Platforms (OCI)</p>
              <p><strong className="text-zinc-950 dark:text-white font-mono print:text-black">Professional Strengths:</strong> Problem solving, Team collaboration, Systems architecture, Rapid prototyping</p>
            </div>
          </div>

          {/* Section: Projects */}
          <div className="resume-section space-y-5">
            <h2 className="text-xs sm:text-sm font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 border-b border-zinc-200 dark:border-white/[0.06] pb-1 print:text-zinc-800 print:border-zinc-300 font-bold">
              Featured Projects
            </h2>

            {/* SehatAI */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm font-bold text-zinc-950 dark:text-white print:text-black">
                <span className="font-heading text-base font-bold">SehatAI — Agentic Healthcare Assistant</span>
                <span className="font-mono text-xs sm:text-sm font-normal text-zinc-500 print:text-zinc-700">Aug 2026 – Present</span>
              </div>
              <ul className="list-disc list-inside space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300 font-normal print:text-black pl-1">
                <li>Developed a comprehensive agentic AI healthcare assistant trained on clinical taxonomies to streamline patient triage.</li>
                <li>Engineered intelligent specialist doctor recommendation engine analyzing patient context to guide users to suitable medical specialists.</li>
                <li>Designed intuitive workflows to reduce barriers to timely, expert clinical consultations.</li>
              </ul>
              <p className="text-xs sm:text-sm font-mono text-zinc-500 dark:text-zinc-400 print:text-zinc-700">Tech Stack: React.js, Node.js, Python, MongoDB</p>
            </div>

            {/* LifelinkAI */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between text-sm font-bold text-zinc-950 dark:text-white print:text-black">
                <span className="font-heading text-base font-bold">LifelinkAI — Autonomous Blood Allocation & Emergency Logistics</span>
                <span className="font-mono text-xs sm:text-sm font-normal text-zinc-500 print:text-zinc-700">Sept 2025 – Nov 2025</span>
              </div>
              <ul className="list-disc list-inside space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300 font-normal print:text-black pl-1">
                <li>Developed an autonomous agentic dispatch system connecting patients in critical need with donors and blood bank reserves in real time.</li>
                <li>Engineered multi-agent coordination for emergency routing, blood group compatibility matching, and automated donor notification.</li>
                <li>Awarded 1st Place at the International Hackathon by Fore School of Management, New Delhi.</li>
              </ul>
              <p className="text-xs sm:text-sm font-mono text-zinc-500 dark:text-zinc-400 print:text-zinc-700">Tech Stack: MongoDB, Express.js, React.js, Node.js, Tailwind CSS, OpenAI</p>
            </div>
          </div>

          {/* Section: Training */}
          <div className="resume-section space-y-2.5">
            <h2 className="text-xs sm:text-sm font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 border-b border-zinc-200 dark:border-white/[0.06] pb-1 print:text-zinc-800 print:border-zinc-300 font-bold">
              Training & Leadership
            </h2>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-sm font-bold text-zinc-950 dark:text-white print:text-black">
                <span className="font-heading text-base">Cyber Awareness Campaign Mentor — Lovely Professional University</span>
                <span className="font-mono text-xs sm:text-sm font-normal text-zinc-500 print:text-zinc-700">Jun 2025 – Jul 2025</span>
              </div>
              <ul className="list-disc list-inside space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300 font-normal print:text-black pl-1">
                <li>Spearheaded a campus cyber awareness initiative under WNS, training 30+ students on cybersecurity fundamentals and digital privacy.</li>
                <li>Mentored participants through hands-on Python programming modules and facilitated CyberSmart certifications.</li>
              </ul>
            </div>
          </div>

          {/* Section: Certificates */}
          <div className="resume-section space-y-2.5">
            <h2 className="text-xs sm:text-sm font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 border-b border-zinc-200 dark:border-white/[0.06] pb-1 print:text-zinc-800 print:border-zinc-300 font-bold">
              Oracle Certifications
            </h2>
            <div className="space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300 font-mono print:text-black">
              <div className="flex justify-between">
                <span>Oracle Cloud Infrastructure: Generative AI Professional</span>
                <span className="text-zinc-500 print:text-zinc-700">Oct 2025</span>
              </div>
              <div className="flex justify-between">
                <span>Oracle Cloud Infrastructure: AI Foundations Associate</span>
                <span className="text-zinc-500 print:text-zinc-700">Oct 2025</span>
              </div>
              <div className="flex justify-between">
                <span>Oracle Cloud Infrastructure: Data Science Professional</span>
                <span className="text-zinc-500 print:text-zinc-700">Oct 2025</span>
              </div>
            </div>
          </div>

          {/* Section: Education */}
          <div className="resume-section space-y-3.5">
            <h2 className="text-xs sm:text-sm font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 border-b border-zinc-200 dark:border-white/[0.06] pb-1 print:text-zinc-800 print:border-zinc-300 font-bold">
              Education
            </h2>
            
            <div className="space-y-3 text-sm text-zinc-700 dark:text-zinc-300 print:text-black">
              <div>
                <div className="flex justify-between font-bold text-zinc-950 dark:text-white print:text-black text-base">
                  <span>Lovely Professional University</span>
                  <span className="font-mono text-zinc-500 font-normal print:text-zinc-700 text-xs sm:text-sm">Phagwara, Punjab</span>
                </div>
                <div className="flex justify-between text-zinc-500 font-mono text-xs sm:text-sm print:text-zinc-700">
                  <span>B.Tech Computer Science and Engineering • CGPA: 7.02</span>
                  <span>Aug 2025 – Present</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between font-bold text-zinc-950 dark:text-white print:text-black text-base">
                  <span>De Nobili School</span>
                  <span className="font-mono text-zinc-500 font-normal print:text-zinc-700 text-xs sm:text-sm">Dhanbad, Jharkhand</span>
                </div>
                <div className="flex justify-between text-zinc-500 font-mono text-xs sm:text-sm print:text-zinc-700">
                  <span>Higher Secondary Education (Class XII) • 72.8%</span>
                  <span>May 2023 – Mar 2025</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between font-bold text-zinc-950 dark:text-white print:text-black text-base">
                  <span>De Nobili School</span>
                  <span className="font-mono text-zinc-500 font-normal print:text-zinc-700 text-xs sm:text-sm">Dhanbad, Jharkhand</span>
                </div>
                <div className="flex justify-between text-zinc-500 font-mono text-xs sm:text-sm print:text-zinc-700">
                  <span>Secondary Education (Class X) • 83.5%</span>
                  <span>Jun 2022 – Mar 2023</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

