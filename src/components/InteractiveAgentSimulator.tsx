import React, { useState, useEffect, useRef } from 'react';
import { 
  Activity, 
  Stethoscope, 
  Terminal as TerminalIcon, 
  Play, 
  RotateCcw, 
  CheckCircle2, 
  ShieldAlert, 
  MapPin, 
  Clock, 
  Sparkles, 
  Send,
  Zap,
  Flame,
  Layers,
  ArrowRight
} from 'lucide-react';
import { triggerConfetti } from '../utils/confetti';
import { PERSONAL_INFO } from '../data/portfolioData';

interface InteractiveAgentSimulatorProps {
  initialMode?: 'lifelink' | 'sehat' | 'terminal';
  onOpenContact?: () => void;
  onOpenResume?: () => void;
}

export default function InteractiveAgentSimulator({
  initialMode = 'lifelink',
  onOpenContact,
  onOpenResume
}: InteractiveAgentSimulatorProps) {
  const [activeMode, setActiveMode] = useState<'lifelink' | 'sehat' | 'terminal'>(initialMode);

  // LifelinkAI State
  const [bloodType, setBloodType] = useState('O-');
  const [urgency, setUrgency] = useState<'Critical' | 'High' | 'Standard'>('Critical');
  const [hospital, setHospital] = useState('AIIMS Emergency Trauma Unit');
  const [isSimulatingLifelink, setIsSimulatingLifelink] = useState(false);
  const [lifelinkStep, setLifelinkStep] = useState(0);
  const [lifelinkLogs, setLifelinkLogs] = useState<string[]>([]);
  const [matchedDonor, setMatchedDonor] = useState<{ name: string; distance: string; eta: string; blood: string } | null>(null);

  // SehatAI State
  const [selectedSymptom, setSelectedSymptom] = useState('Chest tightness with radiated arm ache');
  const [customSymptom, setCustomSymptom] = useState('');
  const [isSimulatingSehat, setIsSimulatingSehat] = useState(false);
  const [sehatStep, setSehatStep] = useState(0);
  const [sehatDiagnosis, setSehatDiagnosis] = useState<{
    specialist: string;
    urgencyTier: string;
    confidence: number;
    actions: string[];
    riskScore: number;
  } | null>(null);

  // Terminal CLI State
  const [cliInput, setCliInput] = useState('');
  const [cliHistory, setCliHistory] = useState<Array<{ text: string; type: 'cmd' | 'output' | 'system' | 'success' | 'warning' }>>([
    { text: 'Arushi Choudhary Systems Kernel v2.5.0 initialized.', type: 'system' },
    { text: 'Type "help" or click below for interactive commands.', type: 'system' }
  ]);
  const cliEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom of terminal
  useEffect(() => {
    if (activeMode === 'terminal') {
      cliEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [cliHistory, activeMode]);

  // Lifelink Simulation Runner
  const runLifelinkSimulation = () => {
    if (isSimulatingLifelink) return;
    setIsSimulatingLifelink(true);
    setLifelinkStep(1);
    setLifelinkLogs(['[AGENT-ORCHESTRATOR] Received emergency blood request packet.']);
    setMatchedDonor(null);

    setTimeout(() => {
      setLifelinkStep(2);
      setLifelinkLogs(prev => [
        ...prev,
        `[AGENT-GEO] Querying MongoDB geospatial index for active donors near ${hospital}...`,
        `[AGENT-RULES] Checking strict ABO/Rh compatibility matrix for recipient [${bloodType}]...`
      ]);
    }, 700);

    setTimeout(() => {
      setLifelinkStep(3);
      setLifelinkLogs(prev => [
        ...prev,
        `[AGENT-DISPATCH] Identified 4 compatible donor candidates within 5.0 km radius.`,
        `[AGENT-DISPATCH] Optimal donor selected: ID #DN-8842 (Verified Universal Donor).`
      ]);
    }, 1400);

    setTimeout(() => {
      setLifelinkStep(4);
      setMatchedDonor({
        name: 'Rohan Verma (Verified Gold Donor)',
        distance: '2.3 km from Trauma Ward',
        eta: '7 mins',
        blood: bloodType
      });
      setLifelinkLogs(prev => [
        ...prev,
        `[AGENT-CONFIRM] Automated SMS & Push Notification dispatched via Webhooks.`,
        `[SUCCESS] Transport routing locked. Cold-chain preservation unit alerted!`
      ]);
      setIsSimulatingLifelink(false);
      triggerConfetti();
    }, 2100);
  };

  // SehatAI Simulation Runner
  const runSehatSimulation = (overrideText?: string) => {
    const textToUse = overrideText || customSymptom || selectedSymptom;
    if (isSimulatingSehat) return;
    setIsSimulatingSehat(true);
    setSehatStep(1);
    setSehatDiagnosis(null);

    setTimeout(() => {
      setSehatStep(2);
    }, 600);

    setTimeout(() => {
      setSehatStep(3);
      const lower = textToUse.toLowerCase();
      let spec = 'General Physician / Internal Medicine';
      let tier = 'Standard Routine Consultation';
      let conf = 94;
      let risk = 35;
      let acts = [
        'Schedule a non-emergency clinic visit within 48 hours.',
        'Monitor temperature, hydrate well, and track symptom onset.',
        'Avoid self-medicating with unprescribed antibiotics.'
      ];

      if (lower.includes('chest') || lower.includes('heart') || lower.includes('arm') || lower.includes('breath')) {
        spec = 'Cardiologist & Emergency Care Specialist';
        tier = 'Level 1: Critical Urgent Attention';
        conf = 98;
        risk = 92;
        acts = [
          'Immediate medical attention or ambulance transport recommended.',
          'Undergo urgent ECG and Cardiac Enzyme Biomarker testing.',
          'Rest in upright seated posture, avoid physical exertion.'
        ];
      } else if (lower.includes('head') || lower.includes('migraine') || lower.includes('dizzy') || lower.includes('numb')) {
        spec = 'Neurologist';
        tier = 'Level 2: High Priority Consultation';
        conf = 96;
        risk = 68;
        acts = [
          'Consult a Neurologist for cranial MRI / CT screening.',
          'Avoid bright sensory triggers and maintain blood pressure log.',
          'Record aura duration and specific pain lateralization.'
        ];
      } else if (lower.includes('joint') || lower.includes('back') || lower.includes('bone') || lower.includes('spine')) {
        spec = 'Orthopedic & Spine Specialist';
        tier = 'Level 2: Specialized Musculoskeletal Care';
        conf = 95;
        risk = 52;
        acts = [
          'Obtain lumbar / joint radiographic imaging (X-Ray / MRI).',
          'Avoid heavy axial loading and apply localized thermal therapy.',
          'Consult Orthopedic surgeon / physical therapy team.'
        ];
      }

      setSehatDiagnosis({
        specialist: spec,
        urgencyTier: tier,
        confidence: conf,
        riskScore: risk,
        actions: acts
      });
      setIsSimulatingSehat(false);
    }, 1300);
  };

  // Execute Terminal Command
  const handleCliSubmit = (e?: React.FormEvent, directCmd?: string) => {
    if (e) e.preventDefault();
    const cmd = (directCmd !== undefined ? directCmd : cliInput).trim().toLowerCase();
    if (!cmd) return;

    const newEntries: Array<{ text: string; type: 'cmd' | 'output' | 'system' | 'success' | 'warning' }> = [
      { text: `$ ${cmd}`, type: 'cmd' }
    ];

    switch (cmd) {
      case 'help':
        newEntries.push(
          { text: 'Available interactive commands:', type: 'system' },
          { text: '  • projects    - View AI & full-stack project case studies', type: 'output' },
          { text: '  • skills      - List technical proficiencies & tech stack', type: 'output' },
          { text: '  • awards      - Show Hackathon 1st prize & Oracle certs', type: 'output' },
          { text: '  • contact     - Display direct email and phone contact', type: 'output' },
          { text: '  • hire        - Request interview / internship consultation', type: 'success' },
          { text: '  • stats       - View academic CGPA & mentorship metrics', type: 'output' },
          { text: '  • confetti    - Trigger celebratory particle burst!', type: 'warning' },
          { text: '  • clear       - Clean terminal screen', type: 'system' }
        );
        break;

      case 'projects':
        newEntries.push(
          { text: 'Selected Projects by Arushi Choudhary:', type: 'system' },
          { text: '1. SehatAI: Autonomous Agentic Healthcare Assistant & Specialist Recommender (React, Node, Python, MongoDB)', type: 'output' },
          { text: '2. LifelinkAI: Autonomous Emergency Blood Allocation & Donor Dispatch (1st Prize Winner @ Fore School Hackathon)', type: 'success' },
          { text: '3. Cyber Awareness Outreach: Python & CyberSmart Training for 30+ Students', type: 'output' }
        );
        break;

      case 'skills':
        newEntries.push(
          { text: 'Technical Skills Matrix:', type: 'system' },
          { text: '• AI & Systems: Agentic AI, Generative AI, Oracle OCI AI Foundations, Prompt Engineering', type: 'output' },
          { text: '• Languages: Python, Java, JavaScript (ES6+), TypeScript, C++, C, SQL', type: 'output' },
          { text: '• Web & Backend: React.js, Node.js, Express.js, Tailwind CSS, REST APIs', type: 'output' },
          { text: '• Databases: MongoDB, MySQL, Git, GitHub', type: 'output' }
        );
        break;

      case 'awards':
        newEntries.push(
          { text: '🏆 1st Prize Winner — International Hackathon (Fore School of Management, New Delhi)', type: 'success' },
          { text: '🎓 3x Oracle Certified Professional: Generative AI, AI Foundations, Data Science', type: 'output' },
          { text: '🌟 Campus Mentor — Cyber Awareness Campaign under WNS & LPU', type: 'output' }
        );
        triggerConfetti();
        break;

      case 'contact':
        newEntries.push(
          { text: `Email: ${PERSONAL_INFO.email}`, type: 'success' },
          { text: `Phone: ${PERSONAL_INFO.phone}`, type: 'output' },
          { text: `LinkedIn: ${PERSONAL_INFO.linkedin}`, type: 'output' },
          { text: `GitHub: ${PERSONAL_INFO.github}`, type: 'output' }
        );
        break;

      case 'hire':
        newEntries.push(
          { text: '✨ Initiating communication pipeline with Arushi Choudhary...', type: 'success' },
          { text: `Direct Email: ${PERSONAL_INFO.email} | Phone: ${PERSONAL_INFO.phone}`, type: 'output' },
          { text: 'Status: Actively available for Summer / Fall AI Internships & Full-Stack engineering roles!', type: 'warning' }
        );
        triggerConfetti();
        if (onOpenContact) {
          setTimeout(onOpenContact, 800);
        }
        break;

      case 'stats':
        newEntries.push(
          { text: 'Academic & Engineering Metrics:', type: 'system' },
          { text: '• University: Lovely Professional University (B.Tech CSE, 2025-Present)', type: 'output' },
          { text: '• CGPA: 7.02 / 10.0', type: 'output' },
          { text: '• Students Mentored: 30+ students in Python & Cybersecurity', type: 'output' }
        );
        break;

      case 'confetti':
        triggerConfetti();
        newEntries.push({ text: '🎉 Confetti celebration triggered!', type: 'success' });
        break;

      case 'clear':
        setCliHistory([]);
        setCliInput('');
        return;

      default:
        newEntries.push(
          { text: `Command not found: "${cmd}". Type "help" for a list of valid commands.`, type: 'warning' }
        );
        break;
    }

    setCliHistory(prev => [...prev, ...newEntries]);
    setCliInput('');
  };

  return (
    <div className="w-full rounded-2xl bg-white/95 dark:bg-zinc-900/90 border border-zinc-200 dark:border-white/10 backdrop-blur-xl shadow-2xl overflow-hidden transition-all duration-300">
      
      {/* Top Header Bar with Colorful Ambient Accents */}
      <div className="px-4 py-3 border-b border-zinc-200 dark:border-white/[0.08] bg-zinc-100/90 dark:bg-zinc-950/80 flex flex-wrap items-center justify-between gap-3">
        
        {/* Left Mac-Style Colored Pills */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500/90 inline-block shadow-sm"></span>
            <span className="w-3 h-3 rounded-full bg-amber-500/90 inline-block shadow-sm"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-500/90 inline-block shadow-sm"></span>
          </div>
          <span className="font-mono text-xs font-semibold text-zinc-700 dark:text-zinc-300 ml-1.5 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
            <span>Interactive Live Sandbox</span>
          </span>
        </div>

        {/* Mode Selector Tabs with Vibrant Glowing States */}
        <div className="flex items-center gap-1 bg-zinc-200/80 dark:bg-zinc-900/90 p-1 rounded-xl border border-zinc-300/60 dark:border-white/[0.08]">
          <button
            onClick={() => setActiveMode('lifelink')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
              activeMode === 'lifelink'
                ? 'bg-gradient-to-r from-rose-600 to-amber-600 text-white font-semibold shadow-md shadow-rose-500/20'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>LifelinkAI (Emergency)</span>
          </button>

          <button
            onClick={() => setActiveMode('sehat')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
              activeMode === 'sehat'
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold shadow-md shadow-emerald-500/20'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
            }`}
          >
            <Stethoscope className="w-3.5 h-3.5" />
            <span>SehatAI (Triage)</span>
          </button>

          <button
            onClick={() => setActiveMode('terminal')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
              activeMode === 'terminal'
                ? 'bg-gradient-to-r from-violet-600 to-cyan-600 text-white font-semibold shadow-md shadow-violet-500/20'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
            }`}
          >
            <TerminalIcon className="w-3.5 h-3.5" />
            <span>CLI Terminal</span>
          </button>
        </div>

      </div>

      {/* Main Sandbox Interactive Body */}
      <div className="p-5 sm:p-6 text-left">
        
        {/* ================= MODE 1: LIFELINK AI SIMULATOR ================= */}
        {activeMode === 'lifelink' && (
          <div className="space-y-5">
            {/* Header / Intro */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-200 dark:border-white/[0.08] pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 font-semibold">
                    1st Prize Winner Hackathon Engine
                  </span>
                  <span className="text-xs text-zinc-500 font-mono">Autonomous Dispatch Simulation</span>
                </div>
                <h3 className="text-base font-bold text-zinc-900 dark:text-white font-heading mt-0.5">
                  LifelinkAI: Real-Time Blood Emergency Coordinator
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={runLifelinkSimulation}
                  disabled={isSimulatingLifelink}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-bold bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white shadow-lg shadow-rose-600/25 transition-all cursor-pointer disabled:opacity-50"
                >
                  <Play className={`w-3.5 h-3.5 ${isSimulatingLifelink ? 'animate-spin' : ''}`} />
                  <span>{isSimulatingLifelink ? 'DISPATCHING AGENTS...' : 'RUN AGENT LOOP'}</span>
                </button>
              </div>
            </div>

            {/* Interactive Form Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
              {/* Blood Type Selection */}
              <div className="p-3 rounded-xl bg-zinc-100/80 dark:bg-zinc-950/70 border border-zinc-200 dark:border-white/[0.08] space-y-1.5">
                <label className="text-zinc-500 text-[11px] block font-semibold">Target Blood Group:</label>
                <div className="flex flex-wrap gap-1">
                  {['O-', 'A+', 'B+', 'AB+', 'O+'].map(bt => (
                    <button
                      key={bt}
                      onClick={() => setBloodType(bt)}
                      disabled={isSimulatingLifelink}
                      className={`px-2 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                        bloodType === bt
                          ? 'bg-rose-600 text-white shadow-sm'
                          : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/10 hover:border-rose-400'
                      }`}
                    >
                      {bt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Urgency Tier */}
              <div className="p-3 rounded-xl bg-zinc-100/80 dark:bg-zinc-950/70 border border-zinc-200 dark:border-white/[0.08] space-y-1.5">
                <label className="text-zinc-500 text-[11px] block font-semibold">Emergency Priority:</label>
                <div className="flex flex-wrap gap-1">
                  {(['Critical', 'High', 'Standard'] as const).map(p => (
                    <button
                      key={p}
                      onClick={() => setUrgency(p)}
                      disabled={isSimulatingLifelink}
                      className={`px-2 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                        urgency === p
                          ? p === 'Critical'
                            ? 'bg-red-600 text-white'
                            : 'bg-amber-600 text-white'
                          : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/10'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Destination Facility */}
              <div className="p-3 rounded-xl bg-zinc-100/80 dark:bg-zinc-950/70 border border-zinc-200 dark:border-white/[0.08] space-y-1.5">
                <label className="text-zinc-500 text-[11px] block font-semibold">Admitting Ward:</label>
                <select
                  value={hospital}
                  onChange={(e) => setHospital(e.target.value)}
                  disabled={isSimulatingLifelink}
                  className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 text-zinc-800 dark:text-zinc-200 p-1.5 rounded-lg text-xs focus:outline-none"
                >
                  <option value="AIIMS Emergency Trauma Unit">AIIMS Trauma Center, Delhi</option>
                  <option value="Safdarjung Critical Care">Safdarjung Critical ICU</option>
                  <option value="LPU Health Emergency Center">LPU Healthcare Hospital</option>
                </select>
              </div>
            </div>

            {/* Live Visual Pipeline & Progress Bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>MULTI-AGENT COORDINATION FLOW</span>
                <span>STEP {lifelinkStep} / 4</span>
              </div>
              <div className="w-full h-2 bg-zinc-200 dark:bg-zinc-950 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-rose-500 via-amber-500 to-emerald-500 transition-all duration-500 rounded-full"
                  style={{ width: `${(lifelinkStep / 4) * 100}%` }}
                />
              </div>
            </div>

            {/* Terminal Logs & Match Card */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Real-Time Agent Logs */}
              <div className="lg:col-span-7 p-3.5 rounded-xl bg-zinc-950 text-zinc-200 font-mono text-xs border border-zinc-800 space-y-1.5 max-h-48 overflow-y-auto">
                <div className="text-[10px] text-zinc-500 uppercase tracking-widest pb-1 border-b border-zinc-800/80 flex items-center justify-between">
                  <span>Autonomous Kernel Output</span>
                  <span className="inline-flex items-center gap-1 text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                    <span>LIVE</span>
                  </span>
                </div>
                {lifelinkLogs.length === 0 ? (
                  <p className="text-zinc-500 text-[11px] italic pt-2">
                    Click "RUN AGENT LOOP" above to observe the autonomous dispatch algorithm in action.
                  </p>
                ) : (
                  lifelinkLogs.map((log, idx) => (
                    <p key={idx} className={`text-[11px] leading-relaxed ${
                      log.includes('[SUCCESS]') ? 'text-emerald-400 font-bold' :
                      log.includes('[AGENT-CONFIRM]') ? 'text-cyan-300' :
                      log.includes('[AGENT-RULES]') ? 'text-amber-300' :
                      'text-zinc-300'
                    }`}>
                      {log}
                    </p>
                  ))
                )}
              </div>

              {/* Matched Donor Card / Result Preview */}
              <div className="lg:col-span-5 p-4 rounded-xl bg-gradient-to-br from-rose-500/10 via-amber-500/5 to-transparent border border-rose-500/20 dark:border-rose-500/30 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-rose-600 dark:text-rose-400 font-bold flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      <span>{matchedDonor ? 'OPTIMAL MATCH CONFIRMED' : 'WAITING FOR TRIGGER'}</span>
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-rose-500/20 text-rose-700 dark:text-rose-300 font-bold">
                      {bloodType}
                    </span>
                  </div>

                  {matchedDonor ? (
                    <div className="mt-3 space-y-2 text-xs font-mono text-zinc-800 dark:text-zinc-200">
                      <p className="font-bold text-sm text-zinc-950 dark:text-white">{matchedDonor.name}</p>
                      <div className="space-y-1 text-zinc-600 dark:text-zinc-400 text-[11px]">
                        <p className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-amber-500" />
                          <span>{matchedDonor.distance}</span>
                        </p>
                        <p className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-emerald-500" />
                          <span>Estimated Arrival: <strong className="text-emerald-600 dark:text-emerald-400 font-bold">{matchedDonor.eta}</strong></span>
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 text-center text-zinc-400 text-xs py-4 font-mono">
                      No active emergency running. Select priority & click Run Agent Loop.
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-rose-500/20 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                  <span>Geospatial Index: <strong className="text-zinc-700 dark:text-zinc-300">2dsphere</strong></span>
                  <span>Accuracy: <strong className="text-emerald-600 dark:text-emerald-400">100%</strong></span>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* ================= MODE 2: SEHAT AI CLINICAL TRIAGE ================= */}
        {activeMode === 'sehat' && (
          <div className="space-y-5">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-200 dark:border-white/[0.08] pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-semibold">
                    Flagship Healthcare Reasoning Model
                  </span>
                  <span className="text-xs text-zinc-500 font-mono">Clinical Specialist Routing</span>
                </div>
                <h3 className="text-base font-bold text-zinc-900 dark:text-white font-heading mt-0.5">
                  SehatAI: Diagnostic Triage & Doctor Recommendation
                </h3>
              </div>

              <button
                onClick={() => runSehatSimulation()}
                disabled={isSimulatingSehat}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-bold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-600/25 transition-all cursor-pointer disabled:opacity-50"
              >
                <Sparkles className={`w-3.5 h-3.5 ${isSimulatingSehat ? 'animate-spin' : ''}`} />
                <span>{isSimulatingSehat ? 'ANALYZING CLINICAL PROFILE...' : 'DIAGNOSE & ROUTE'}</span>
              </button>
            </div>

            {/* Quick Symptom Scenario Chips */}
            <div className="space-y-2">
              <label className="text-[11px] font-mono font-semibold text-zinc-500 uppercase tracking-wider block">
                Select or Click a Test Symptom Scenario:
              </label>
              <div className="flex flex-wrap gap-2">
                {[
                  'Chest tightness with radiated arm ache',
                  'Acute unilateral throbbing migraine & nausea',
                  'Chronic lower lumbar joint inflammation',
                  'Sudden high fever (103°F) + petechial skin rash'
                ].map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      setSelectedSymptom(s);
                      setCustomSymptom('');
                      runSehatSimulation(s);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer text-left ${
                      selectedSymptom === s && !customSymptom
                        ? 'bg-emerald-600 text-white shadow-sm font-semibold'
                        : 'bg-zinc-100 dark:bg-zinc-900/80 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/10 hover:border-emerald-400'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Input */}
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Or type custom symptoms (e.g., persistent wheezing and dry cough for 3 days)..."
                value={customSymptom}
                onChange={(e) => setCustomSymptom(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') runSehatSimulation();
                }}
                className="flex-1 px-3.5 py-2 rounded-xl bg-zinc-100/90 dark:bg-zinc-950 border border-zinc-200 dark:border-white/10 text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 font-mono focus:outline-none focus:border-emerald-500"
              />
              <button
                onClick={() => runSehatSimulation()}
                className="px-3.5 py-2 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-xs font-mono font-semibold flex items-center gap-1.5 hover:bg-zinc-800 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Test</span>
              </button>
            </div>

            {/* Triage Output Card */}
            {sehatDiagnosis ? (
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent border border-emerald-500/20 dark:border-emerald-500/30 space-y-4">
                
                {/* Top Row: Specialist Recommendation & Urgency */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-emerald-500/20 pb-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-bold">
                      Recommended Medical Specialist
                    </span>
                    <h4 className="text-base sm:text-lg font-bold text-zinc-950 dark:text-white font-heading">
                      {sehatDiagnosis.specialist}
                    </h4>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold ${
                      sehatDiagnosis.riskScore > 75 
                        ? 'bg-red-500/20 text-red-600 dark:text-red-400 border border-red-500/30'
                        : 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                    }`}>
                      {sehatDiagnosis.urgencyTier}
                    </span>
                    <span className="text-xs font-mono text-zinc-500">
                      Confidence: <strong>{sehatDiagnosis.confidence}%</strong>
                    </span>
                  </div>
                </div>

                {/* Next Steps / Protocol */}
                <div className="space-y-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 font-semibold block">
                    Synthesized Clinical Protocol & Immediate Guidance:
                  </span>
                  <ul className="space-y-1.5">
                    {sehatDiagnosis.actions.map((act, idx) => (
                      <li key={idx} className="text-xs text-zinc-700 dark:text-zinc-300 font-sans flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            ) : (
              <div className="p-6 rounded-xl bg-zinc-100/60 dark:bg-zinc-950/60 border border-zinc-200 dark:border-white/10 text-center font-mono text-xs text-zinc-500">
                Click one of the test symptoms or enter custom symptoms to execute SehatAI's multi-step clinical reasoning agent.
              </div>
            )}

          </div>
        )}

        {/* ================= MODE 3: INTERACTIVE CLI TERMINAL ================= */}
        {activeMode === 'terminal' && (
          <div className="space-y-3">
            {/* Terminal Screen */}
            <div className="p-4 rounded-xl bg-zinc-950 text-zinc-200 font-mono text-xs border border-zinc-800 h-64 overflow-y-auto space-y-1.5 shadow-inner">
              {cliHistory.map((item, idx) => (
                <div key={idx} className={`leading-relaxed text-[11px] ${
                  item.type === 'cmd' ? 'text-amber-400 font-bold' :
                  item.type === 'success' ? 'text-emerald-400 font-semibold' :
                  item.type === 'warning' ? 'text-rose-400' :
                  item.type === 'system' ? 'text-cyan-400 font-medium' :
                  'text-zinc-300'
                }`}>
                  {item.text}
                </div>
              ))}
              <div ref={cliEndRef} />
            </div>

            {/* Quick Command Chips */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[11px] font-mono text-zinc-500 mr-1">Quick Run:</span>
              {['help', 'projects', 'skills', 'awards', 'hire', 'stats', 'confetti', 'clear'].map((cmd) => (
                <button
                  key={cmd}
                  onClick={() => handleCliSubmit(undefined, cmd)}
                  className="px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700 border border-zinc-200 dark:border-white/10 text-[11px] font-mono transition-colors cursor-pointer"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Command Input Field */}
            <form onSubmit={handleCliSubmit} className="flex items-center gap-2">
              <div className="flex-1 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 font-mono text-xs text-amber-500 font-bold">
                  $
                </span>
                <input
                  type="text"
                  value={cliInput}
                  onChange={(e) => setCliInput(e.target.value)}
                  placeholder="Type a command (e.g., 'hire', 'skills', 'awards', 'help')..."
                  className="w-full pl-7 pr-3 py-2 rounded-xl bg-zinc-100/90 dark:bg-zinc-950 border border-zinc-200 dark:border-white/10 text-xs text-zinc-900 dark:text-zinc-100 font-mono placeholder:text-zinc-500 focus:outline-none focus:border-amber-500"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-black font-mono font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
              >
                <span>EXECUTE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>

          </div>
        )}

      </div>

      {/* Bottom Footer Status Bar */}
      <div className="px-5 py-2.5 bg-zinc-100/90 dark:bg-zinc-950 border-t border-zinc-200 dark:border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-zinc-500">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>ENGINE: REACT 18 + NODE.JS + PYTHON AGENT RUNTIME</span>
        </div>
        <button
          onClick={() => triggerConfetti()}
          className="text-zinc-600 dark:text-zinc-400 hover:text-amber-500 transition-colors flex items-center gap-1 cursor-pointer"
          title="Celebrate"
        >
          <span>🎉 Celebrate</span>
        </button>
      </div>

    </div>
  );
}
