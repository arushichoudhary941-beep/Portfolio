import React, { useState, useEffect } from 'react';
import { 
  X, 
  Github, 
  Trophy, 
  CheckCircle2, 
  Play, 
  RefreshCw, 
  Stethoscope, 
  Activity, 
  Brain, 
  MapPin, 
  Sparkles,
  Layers,
  FileCheck,
  Zap,
  Users
} from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

// Preset clinical cases for SehatAI simulator
const SEHAT_CASES = [
  {
    id: 'cardio',
    name: 'Chest Tightness & Palpitations',
    symptoms: 'Patient reports acute substernal chest pressure radiating to left shoulder, accompanied by mild dyspnea and sweating during physical exertion.',
    specialist: 'Cardiologist',
    urgency: 'High (Immediate Consultation Recommended)',
    confidence: 96.4,
    recommendedTests: ['12-Lead ECG', 'Serum Troponin-I', 'Echocardiogram'],
    agentAnalysis: 'Symptoms are clinically indicative of suspected myocardial ischemia or acute coronary syndrome. Immediate triage to a senior cardiologist or emergency cardiac unit is prioritized.',
    recommendedActions: 'Rest immediately, avoid exertion, and seek emergency cardiac evaluation if pain exceeds 15 minutes.'
  },
  {
    id: 'neuro',
    name: 'Migraine with Visual Aura',
    symptoms: 'Unilateral throbbing headache lasting 8 hours, preceded by scintillating scotoma (zigzag visual flashes), nausea, and intense photophobia.',
    specialist: 'Neurologist',
    urgency: 'Medium (Priority Clinic Triage)',
    confidence: 94.8,
    recommendedTests: ['Brain MRI / CT (if refractoriness)', 'Fundoscopy Examination'],
    agentAnalysis: 'Classic neurological presentation of migraine with aura. Agent ruled out immediate intracerebral hemorrhage due to lack of focal motor deficits.',
    recommendedActions: 'Maintain a dark, quiet environment, adhere to prescribed triptans/analgesics, and consult a neurologist for prophylactic therapy.'
  },
  {
    id: 'derma',
    name: 'Severe Urticaria & Facial Rash',
    symptoms: 'Erythematous pruritic wheals appearing rapidly across neck and face following intake of new antibiotic medication.',
    specialist: 'Dermatologist / Allergist',
    urgency: 'High (Suspected Drug Reaction)',
    confidence: 97.2,
    recommendedTests: ['Serum IgE Test', 'Patch Allergy Panel'],
    agentAnalysis: 'Acute drug-induced urticaria. Agent checked for airway edema; recommended immediate cessation of suspected trigger drug under clinical supervision.',
    recommendedActions: 'Discontinue suspected trigger agent immediately; administer antihistamines as prescribed, and seek clinical allergy triage.'
  },
  {
    id: 'ortho',
    name: 'Acute Knee Joint Swelling & Pain',
    symptoms: 'Sudden popping sound in right knee during sports, followed by joint effusion, inability to bear weight, and restricted range of motion.',
    specialist: 'Orthopedic Surgeon / Sports Medicine Specialist',
    urgency: 'Moderate (Specialist Review within 24h)',
    confidence: 95.1,
    recommendedTests: ['Knee Joint MRI', 'Plain Radiograph (AP & Lateral)'],
    agentAnalysis: 'High clinical suspicion of Anterior Cruciate Ligament (ACL) or meniscal tear. Conservative R.I.C.E. protocol initiated pending MRI confirmation.',
    recommendedActions: 'Immobilize knee with brace, apply ice packs 15 mins every 2 hours, keep elevated, and schedule orthopedic consultation.'
  }
];

// Preset emergency cases for LifelinkAI simulator
const LIFELINK_CASES = [
  {
    id: 'trauma',
    hospital: 'Metro City Trauma Care Center',
    patient: 'Emergency Patient #4092 (Road Traffic Trauma)',
    bloodType: 'O Negative (Universal Donor)',
    unitsNeeded: 3,
    urgency: 'CRITICAL (Tier-1 Immediate)',
    compatibleTypes: ['O-'],
    matchedDonors: [
      { name: 'Rahul S.', distance: '1.4 km', bloodGroup: 'O-', phone: 'Verified OTP', eta: '12 mins', status: 'En Route' },
      { name: 'Priya K.', distance: '2.8 km', bloodGroup: 'O-', phone: 'Verified OTP', eta: '22 mins', status: 'Accepted' },
      { name: 'Central Blood Bank Reserve', distance: '3.1 km', bloodGroup: 'O- (2 units)', phone: 'Reserved', eta: 'Instant Courier', status: 'Dispatched' }
    ],
    agentLog: [
      '🚨 Triage alert received: Patient #4092 hemoglobin < 6.8 g/dL with active trauma hemorrhage.',
      '🧬 Algorithm evaluated ABO/Rh compatibility: O- required (Zero tolerance mismatch).',
      '📍 2dsphere spatial index scanned 18 registered donors in 5km radius.',
      '⚡ Autonomous IVR and Push notifications triggered to top 3 ranked donors.',
      '✅ 2 verified volunteer donors confirmed acceptance within 4 minutes. Reserve courier en route.'
    ]
  },
  {
    id: 'maternity',
    hospital: 'District Mother & Child Specialty Hospital',
    patient: 'Maternity Ward ICU #108 (Postpartum Hemorrhage)',
    bloodType: 'B Positive',
    unitsNeeded: 2,
    urgency: 'HIGH (Tier-2 Urgent)',
    compatibleTypes: ['B+', 'B-', 'O+', 'O-'],
    matchedDonors: [
      { name: 'Amit V.', distance: '0.9 km', bloodGroup: 'B+', phone: 'Verified OTP', eta: '8 mins', status: 'Arrived at Lab' },
      { name: 'Sneha M.', distance: '1.7 km', bloodGroup: 'O+', phone: 'Verified OTP', eta: '15 mins', status: 'En Route' }
    ],
    agentLog: [
      '🚨 Urgent requisition logged from ICU Ward #108 for B+ compatible blood units.',
      '🧬 Compatibility matrix computed: Eligible groups B+, B-, O+, O-.',
      '📍 Proximity engine filtered 4 available matched donors nearby.',
      '⚡ System automated donor outreach and locked 2 immediate units at District Red Cross reserve.',
      '✅ Lab screening verification completed; donor Amit V. checked in at hospital desk.'
    ]
  }
];

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<'simulator' | 'architecture' | 'highlights'>('simulator');
  
  // SehatAI State
  const [selectedSehatCase, setSelectedSehatCase] = useState(SEHAT_CASES[0]);
  const [customSymptom, setCustomSymptom] = useState('');
  const [isAnalyzingSehat, setIsAnalyzingSehat] = useState(false);
  const [sehatResult, setSehatResult] = useState<typeof SEHAT_CASES[0] | null>(SEHAT_CASES[0]);

  // LifelinkAI State
  const [selectedLifelinkCase, setSelectedLifelinkCase] = useState(LIFELINK_CASES[0]);

  useEffect(() => {
    // Reset state when project changes
    setActiveTab('simulator');
    setSehatResult(SEHAT_CASES[0]);
    setSelectedSehatCase(SEHAT_CASES[0]);
    setSelectedLifelinkCase(LIFELINK_CASES[0]);
  }, [project]);

  if (!project) return null;

  const handleRunSehatTriage = (caseItem?: typeof SEHAT_CASES[0]) => {
    setIsAnalyzingSehat(true);
    const target = caseItem || selectedSehatCase;
    setTimeout(() => {
      setSehatResult(target);
      setIsAnalyzingSehat(false);
    }, 600);
  };

  const handleCustomSymptomAnalysis = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customSymptom.trim()) return;
    
    setIsAnalyzingSehat(true);
    setTimeout(() => {
      const lower = customSymptom.toLowerCase();
      let matched = SEHAT_CASES[0];
      if (lower.includes('head') || lower.includes('dizzy') || lower.includes('migraine') || lower.includes('brain') || lower.includes('vision')) {
        matched = SEHAT_CASES[1];
      } else if (lower.includes('skin') || lower.includes('rash') || lower.includes('itch') || lower.includes('allergy')) {
        matched = SEHAT_CASES[2];
      } else if (lower.includes('knee') || lower.includes('bone') || lower.includes('joint') || lower.includes('fracture') || lower.includes('leg') || lower.includes('back')) {
        matched = SEHAT_CASES[3];
      }
      
      setSehatResult({
        ...matched,
        name: `Custom: "${customSymptom.slice(0, 26)}..."`,
        symptoms: customSymptom
      });
      setIsAnalyzingSehat(false);
    }, 700);
  };

  const handleRunLifelinkDispatch = (caseItem: typeof LIFELINK_CASES[0]) => {
    setSelectedLifelinkCase(caseItem);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-8 bg-black/60 dark:bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl overflow-hidden my-auto text-zinc-900 dark:text-zinc-100">
        
        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/70 flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-zinc-950 dark:text-white">{project.title}</h2>
              {project.badge && (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                  {project.badge}
                </span>
              )}
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700">
                {project.timeline}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300">{project.tagline}</p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800/80 dark:hover:bg-zinc-700 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer"
            title="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 px-5 sm:px-6 pt-3 pb-2 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900/90 text-xs font-medium overflow-x-auto">
          <button
            onClick={() => setActiveTab('simulator')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'simulator'
                ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white font-semibold shadow-sm'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-200/50 dark:hover:bg-zinc-800'
            }`}
          >
            <Play className="w-3.5 h-3.5" />
            <span>Interactive Agent Simulator</span>
          </button>

          <button
            onClick={() => setActiveTab('architecture')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'architecture'
                ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white font-semibold shadow-sm'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-200/50 dark:hover:bg-zinc-800'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Architecture & System Design</span>
          </button>

          <button
            onClick={() => setActiveTab('highlights')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'highlights'
                ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white font-semibold shadow-sm'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-200/50 dark:hover:bg-zinc-800'
            }`}
          >
            <FileCheck className="w-3.5 h-3.5" />
            <span>CV Highlights & Impact</span>
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">

          {/* TAB 1: INTERACTIVE SIMULATOR */}
          {activeTab === 'simulator' && (
            <div className="space-y-6">
              
              {/* SEHAT AI SIMULATOR */}
              {project.id === 'sehat-ai' && (
                <div className="space-y-5">
                  <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950/50 border border-zinc-200 dark:border-zinc-800 flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-white shrink-0">
                      <Stethoscope className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-zinc-950 dark:text-white">Live Clinical Specialist Triage Simulation</h4>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                        Test how SehatAI parses natural language patient symptoms, applies clinical taxonomy embeddings, evaluates urgency, and autonomously recommends the exact medical specialist.
                      </p>
                    </div>
                  </div>

                  {/* Preset Clinical Scenarios */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 flex items-center justify-between">
                      <span>Select a Sample Patient Scenario:</span>
                      <span className="text-[11px] text-zinc-500 font-mono">Click to run instant agent reasoning</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {SEHAT_CASES.map((c) => (
                        <button
                          key={c.id}
                          onClick={() => {
                            setSelectedSehatCase(c);
                            handleRunSehatTriage(c);
                          }}
                          className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                            selectedSehatCase.id === c.id
                              ? 'bg-zinc-100 dark:bg-zinc-800/80 border-zinc-400 dark:border-zinc-600 text-zinc-950 dark:text-white shadow-sm'
                              : 'bg-zinc-50 dark:bg-zinc-900/60 border-zinc-200 dark:border-zinc-800/60 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-zinc-900 dark:text-zinc-200">{c.name}</span>
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-200 dark:bg-zinc-700/80 text-zinc-700 dark:text-zinc-300">{c.specialist}</span>
                          </div>
                          <p className="text-[11px] text-zinc-500 mt-1 line-clamp-2">{c.symptoms}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Custom Symptom Input */}
                  <form onSubmit={handleCustomSymptomAnalysis} className="space-y-2">
                    <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">Or Describe Custom Symptoms:</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={customSymptom}
                        onChange={(e) => setCustomSymptom(e.target.value)}
                        placeholder="e.g., severe migraine with light sensitivity, joint pain in morning, or chest tightness..."
                        className="flex-1 px-3.5 py-2 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-500 shadow-sm"
                      />
                      <button
                        type="submit"
                        disabled={isAnalyzingSehat || !customSymptom.trim()}
                        className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 disabled:opacity-50 text-white dark:text-zinc-950 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                      >
                        {isAnalyzingSehat ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                        <span>Analyze</span>
                      </button>
                    </div>
                  </form>

                  {/* Diagnostic Result Card */}
                  {sehatResult && (
                    <div className="p-4 sm:p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-950/80 border border-zinc-200 dark:border-zinc-800 space-y-4 animate-in fade-in duration-300">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-200 dark:border-zinc-800">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Agentic Triage Outcome:</span>
                          <span className="text-xs font-bold text-zinc-950 dark:text-white">{sehatResult.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                            Confidence: {sehatResult.confidence}%
                          </span>
                        </div>
                      </div>

                      {/* Specialist Banner */}
                      <div className="p-3.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                        <div>
                          <p className="text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-semibold">Recommended Specialist</p>
                          <p className="text-lg font-bold text-zinc-950 dark:text-white font-heading mt-0.5">{sehatResult.specialist}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-semibold">Clinical Urgency</p>
                          <p className="text-xs font-bold text-amber-600 dark:text-amber-300 mt-0.5">{sehatResult.urgency}</p>
                        </div>
                      </div>

                      {/* Agent Reasoning */}
                      <div className="space-y-1.5">
                        <p className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                          <Brain className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
                          <span>AI Clinical Reasoning & Rationale:</span>
                        </p>
                        <p className="text-xs text-zinc-700 dark:text-zinc-300 bg-white dark:bg-zinc-900 p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 leading-relaxed">
                          {sehatResult.agentAnalysis}
                        </p>
                      </div>

                      {/* Tests & Guidance */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                        <div className="p-3 rounded-lg bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
                          <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-200 mb-1.5">Recommended Diagnostic Tests:</p>
                          <ul className="space-y-1 text-xs text-zinc-600 dark:text-zinc-300">
                            {sehatResult.recommendedTests.map((t, idx) => (
                              <li key={idx} className="flex items-center gap-1.5">
                                <CheckCircle2 className="w-3 h-3 text-emerald-500 dark:text-emerald-400 shrink-0" />
                                <span>{t}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="p-3 rounded-lg bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
                          <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-200 mb-1.5">Pre-Consultation Safety Guidance:</p>
                          <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                            {sehatResult.recommendedActions}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* LIFELINK AI SIMULATOR */}
              {project.id === 'lifelink-ai' && (
                <div className="space-y-5">
                  <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-amber-500/20 text-amber-600 dark:text-amber-400 shrink-0">
                      <Trophy className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-zinc-950 dark:text-white">
                        Autonomous Emergency Blood Matching Dispatcher
                      </h4>
                      <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-0.5">
                        Experience the hackathon-winning multi-agent coordinator that instantly matches ABO/Rh compatibility, scans nearby donors within 5km, and triggers automated dispatch protocols.
                      </p>
                    </div>
                  </div>

                  {/* Scenario selection */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">Simulate Emergency Requisition:</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {LIFELINK_CASES.map((lc) => (
                        <button
                          key={lc.id}
                          onClick={() => handleRunLifelinkDispatch(lc)}
                          className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                            selectedLifelinkCase.id === lc.id
                              ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-400 dark:border-amber-500/80 text-zinc-950 dark:text-white shadow-sm'
                              : 'bg-zinc-50 dark:bg-zinc-800/60 border-zinc-200 dark:border-zinc-700/60 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-zinc-900 dark:text-amber-300">{lc.hospital}</span>
                            <span className="text-[10px] px-2 py-0.5 rounded bg-red-500/20 text-red-600 dark:text-red-300 font-mono font-bold">
                              Need: {lc.bloodType}
                            </span>
                          </div>
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1">{lc.patient} • {lc.unitsNeeded} Units Required</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Dispatch Console */}
                  {selectedLifelinkCase && (
                    <div className="p-4 sm:p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-950/80 border border-zinc-200 dark:border-zinc-800 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-200 dark:border-zinc-800">
                        <div>
                          <p className="text-xs text-zinc-500">Emergency Case Target</p>
                          <p className="text-sm font-bold text-zinc-950 dark:text-white">{selectedLifelinkCase.patient}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-red-500/20 text-red-700 dark:text-red-300 border border-red-500/30">
                            {selectedLifelinkCase.urgency}
                          </span>
                        </div>
                      </div>

                      {/* Live Donor Matches Grid */}
                      <div className="space-y-2">
                        <p className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
                          <span>Autonomous Donor Matchmaking (Proximity Radius: 5km):</span>
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          {selectedLifelinkCase.matchedDonors.map((d, idx) => (
                            <div key={idx} className="p-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-1">
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-bold text-zinc-950 dark:text-white">{d.name}</span>
                                <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-500/20 text-red-700 dark:text-red-300 font-mono font-bold">{d.bloodGroup}</span>
                              </div>
                              <p className="text-[11px] text-zinc-500 flex items-center gap-1">
                                <MapPin className="w-3 h-3 text-zinc-400" />
                                <span>{d.distance} away (ETA: {d.eta})</span>
                              </p>
                              <div className="pt-1 flex items-center justify-between text-[10px]">
                                <span className="text-emerald-600 dark:text-emerald-400 font-medium">✓ {d.status}</span>
                                <span className="text-zinc-400">{d.phone}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Agent Execution Logs */}
                      <div className="space-y-1.5">
                        <p className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                          <Activity className="w-3.5 h-3.5 text-amber-500" />
                          <span>Real-Time Autonomous Agent Event Stream:</span>
                        </p>
                        <div className="p-3 rounded-xl bg-white dark:bg-zinc-900 font-mono text-[11px] text-zinc-700 dark:text-zinc-300 space-y-1.5 border border-zinc-200 dark:border-zinc-800">
                          {selectedLifelinkCase.agentLog.map((log, idx) => (
                            <div key={idx} className="flex items-start gap-2">
                              <span className="text-zinc-400 select-none">[{idx + 1}]</span>
                              <span>{log}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

            </div>
          )}

          {/* TAB 2: ARCHITECTURE & SYSTEM DESIGN */}
          {activeTab === 'architecture' && (
            <div className="space-y-5">
              <div className="space-y-2">
                <h4 className="text-sm font-bold text-zinc-950 dark:text-white">System Architecture & Pipeline</h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-300">
                  Engineered with a high-throughput, decoupled architecture combining modern JavaScript on the client with specialized AI agent reasoning microservices.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {project.architecturePoints.map((point, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 space-y-1.5">
                    <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
                      <Zap className="w-4 h-4 text-amber-500" />
                      <span className="text-xs font-semibold text-zinc-900 dark:text-white">Architecture Module 0{idx + 1}</span>
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">{point}</p>
                  </div>
                ))}
              </div>

              {/* Tech Stack Pills */}
              <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 space-y-2">
                <h5 className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Tech Stack & Infrastructure</h5>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: HIGHLIGHTS & CV IMPACT */}
          {activeTab === 'highlights' && (
            <div className="space-y-5">
              <div className="space-y-2">
                <h4 className="text-sm font-bold text-zinc-950 dark:text-white">Key Features & Resume Milestones</h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-300">{project.overview}</p>
              </div>

              <div className="space-y-3">
                {project.keyFeatures.map((feat, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 shrink-0">
                      <Sparkles className="w-4 h-4 text-amber-500" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-zinc-950 dark:text-white">{feat.title}</h5>
                      <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-0.5 leading-relaxed">{feat.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800">
                <h5 className="text-xs font-semibold text-zinc-900 dark:text-zinc-200 mb-2">CV Accomplishments:</h5>
                <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300">
                  {project.highlights.map((h, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400 mt-0.5 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-xl text-xs font-semibold text-zinc-700 dark:text-zinc-200 bg-white dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 border border-zinc-200 dark:border-zinc-700 flex items-center gap-2 transition-all"
            >
              <Github className="w-4 h-4" />
              <span>View Source on GitHub</span>
            </a>
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-semibold text-zinc-700 dark:text-zinc-200 bg-zinc-200 hover:bg-zinc-300 dark:bg-zinc-800 dark:hover:bg-zinc-700 transition-all cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}

