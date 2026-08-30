import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  Linkedin, 
  Github, 
  MapPin, 
  Send, 
  Check, 
  Copy, 
  ArrowUpRight,
  ExternalLink,
  RefreshCw,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Reveal, StaggerContainer, StaggerItem } from './MotionWrappers';
import { triggerConfetti } from '../utils/confetti';

const SUBJECT_PRESETS = [
  'AI Engineering Opportunity',
  'Healthcare AI Collaboration',
  'Full-Stack Project Inquiry',
  'Research Partnership',
  'General Connection'
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastDispatchedData, setLastDispatchedData] = useState<typeof formData | null>(null);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    // Form field validation
    if (!formData.name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!formData.email.trim() || !validateEmail(formData.email)) {
      setErrorMsg('Please provide a valid email address.');
      return;
    }
    if (!formData.subject.trim()) {
      setErrorMsg('Please provide a subject line.');
      return;
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setErrorMsg('Please enter a message of at least 10 characters.');
      return;
    }

    setIsSubmitting(true);

    const fullSubject = `[Portfolio Inquiry] ${formData.subject} - from ${formData.name}`;
    const fullBody = `Name: ${formData.name}\nEmail: ${formData.email}\nTopic / Subject: ${formData.subject}\n\nMessage:\n${formData.message}\n\n---\nSent via Arushi Choudhary Portfolio`;

    // Construct Mailto URL targeting the specified email address
    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      fullSubject
    )}&body=${encodeURIComponent(fullBody)}`;

    // Store for confirmation modal/state
    setLastDispatchedData({ ...formData });

    setTimeout(() => {
      // Trigger client mailto dispatch
      try {
        window.location.href = mailtoUrl;
      } catch (err) {
        console.warn('Mailto triggered', err);
      }

      triggerConfetti();
      setIsSubmitting(false);
      setSubmissionSuccess(true);
    }, 500);
  };

  const handleOpenWebmail = () => {
    if (!lastDispatchedData) return;
    const fullSubject = `[Portfolio Inquiry] ${lastDispatchedData.subject} - from ${lastDispatchedData.name}`;
    const fullBody = `Name: ${lastDispatchedData.name}\nEmail: ${lastDispatchedData.email}\nTopic: ${lastDispatchedData.subject}\n\nMessage:\n${lastDispatchedData.message}\n\n---\nSent via Arushi Choudhary Portfolio`;
    
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      PERSONAL_INFO.email
    )}&su=${encodeURIComponent(fullSubject)}&body=${encodeURIComponent(fullBody)}`;
    
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyFormattedEmail = () => {
    if (!lastDispatchedData) return;
    const textToCopy = `To: ${PERSONAL_INFO.email}\nSubject: [Portfolio Inquiry] ${lastDispatchedData.subject} - from ${lastDispatchedData.name}\nFrom: ${lastDispatchedData.name} <${lastDispatchedData.email}>\n\n${lastDispatchedData.message}`;
    handleCopy(textToCopy, 'full-message');
  };

  const handleResetForm = () => {
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    setSubmissionSuccess(false);
    setErrorMsg(null);
    setLastDispatchedData(null);
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative border-t border-zinc-200 dark:border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Heading with Reveal */}
        <Reveal amount={0.2} className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="font-mono text-xs text-zinc-500 tracking-wider uppercase">
              05 // Direct Communications
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white font-heading">
              Initiate Contact
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm max-w-xl font-light">
              Available for full-time engineering roles, AI healthcare research, and production system development. Submit a message or reach out directly.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Contact Information Cards (5 cols) with Stagger */}
          <StaggerContainer amount={0.15} staggerChildren={0.1} className="lg:col-span-5 space-y-4">
            
            {/* Email Card */}
            <StaggerItem>
              <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-white/[0.08] hover:border-zinc-300 dark:hover:border-white/20 transition-all flex items-center justify-between group shadow-sm hover:shadow-md">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 flex items-center justify-center text-zinc-700 dark:text-zinc-300">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">Destination Inbox</p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-xs sm:text-sm font-mono text-zinc-950 dark:text-white hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors break-all"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                  className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white border border-zinc-200 dark:border-white/[0.06] transition-colors cursor-pointer"
                  title="Copy Email Address"
                >
                  {copiedField === 'email' ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </StaggerItem>

            {/* Phone Card */}
            <StaggerItem>
              <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-white/[0.08] hover:border-zinc-300 dark:hover:border-white/20 transition-all flex items-center justify-between group shadow-sm hover:shadow-md">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 flex items-center justify-center text-zinc-700 dark:text-zinc-300">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">Phone / WhatsApp</p>
                    <a
                      href={`tel:${PERSONAL_INFO.phone}`}
                      className="text-xs sm:text-sm font-mono text-zinc-950 dark:text-white hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
                    >
                      {PERSONAL_INFO.phone}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                  className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white border border-zinc-200 dark:border-white/[0.06] transition-colors cursor-pointer"
                  title="Copy Phone Number"
                >
                  {copiedField === 'phone' ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </StaggerItem>

            {/* LinkedIn Card */}
            <StaggerItem>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-5 rounded-2xl bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-white/[0.08] hover:border-zinc-300 dark:hover:border-white/20 transition-all flex items-center justify-between group shadow-sm hover:shadow-md"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 flex items-center justify-center text-zinc-700 dark:text-zinc-300">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">LinkedIn Profile</p>
                    <p className="text-xs sm:text-sm font-mono text-zinc-950 dark:text-white group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors">
                      in/arushi-choudhary-184693356
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors" />
              </a>
            </StaggerItem>

            {/* GitHub Card */}
            <StaggerItem>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="p-5 rounded-2xl bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-white/[0.08] hover:border-zinc-300 dark:hover:border-white/20 transition-all flex items-center justify-between group shadow-sm hover:shadow-md"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 flex items-center justify-center text-zinc-700 dark:text-zinc-300">
                    <Github className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">GitHub Repositories</p>
                    <p className="text-xs sm:text-sm font-mono text-zinc-950 dark:text-white group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors">
                      github.com/arushichoudhary941-beep
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors" />
              </a>
            </StaggerItem>

            {/* Location & Status Note */}
            <StaggerItem>
              <div className="p-5 rounded-2xl bg-zinc-100/70 dark:bg-zinc-900/20 border border-zinc-200 dark:border-white/[0.06] space-y-2 text-left">
                <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300 text-xs font-mono">
                  <MapPin className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-light">
                  {PERSONAL_INFO.availableFor}
                </p>
              </div>
            </StaggerItem>

          </StaggerContainer>

          {/* Right Functional Contact Form (7 cols) with Reveal */}
          <Reveal
            amount={0.15}
            yOffset={24}
            className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-white/[0.08] space-y-6 shadow-sm hover:shadow-md transition-shadow"
          >
            
            {submissionSuccess && lastDispatchedData ? (
              /* Success Confirmation View */
              <div className="space-y-6 text-left animate-in fade-in zoom-in-95 duration-300">
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-3.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-emerald-800 dark:text-emerald-300 font-heading">Message Ready to Dispatch</h4>
                    <p className="text-xs text-zinc-700 dark:text-zinc-300 font-light">
                      Your message has been addressed to <strong className="text-zinc-950 dark:text-white font-mono">{PERSONAL_INFO.email}</strong>. Use the direct actions below to send or copy:
                    </p>
                  </div>
                </div>

                {/* Message Payload Summary Card */}
                <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-white/[0.06] space-y-2.5 text-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-zinc-200 dark:border-white/[0.06]">
                    <span className="font-mono text-zinc-600 dark:text-zinc-400">Payload Overview</span>
                    <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">To: {PERSONAL_INFO.email}</span>
                  </div>
                  <p><strong className="text-zinc-600 dark:text-zinc-400 font-mono">Sender:</strong> {lastDispatchedData.name} ({lastDispatchedData.email})</p>
                  <p><strong className="text-zinc-600 dark:text-zinc-400 font-mono">Subject:</strong> {lastDispatchedData.subject}</p>
                  <div className="pt-2 border-t border-zinc-200 dark:border-white/[0.06]">
                    <p className="text-zinc-500 font-mono text-[10px] uppercase mb-1">Message Content:</p>
                    <p className="text-zinc-800 dark:text-zinc-200 bg-white dark:bg-zinc-900/90 p-3 rounded-lg border border-zinc-200 dark:border-white/[0.06] font-mono text-xs whitespace-pre-wrap">
                      {lastDispatchedData.message}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={handleOpenWebmail}
                    className="px-4 py-2.5 rounded-lg text-xs font-medium text-white dark:text-black bg-zinc-900 dark:bg-white hover:bg-zinc-800 dark:hover:bg-zinc-200 flex items-center gap-2 transition-all cursor-pointer shadow-sm"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open in Gmail</span>
                  </button>

                  <button
                    onClick={handleCopyFormattedEmail}
                    className="px-4 py-2.5 rounded-lg text-xs font-mono text-zinc-800 dark:text-zinc-200 bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-white/[0.08] flex items-center gap-2 transition-all cursor-pointer"
                  >
                    {copiedField === 'full-message' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span className="text-emerald-600 dark:text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Raw Text</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleResetForm}
                    className="px-4 py-2.5 rounded-lg text-xs font-mono text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white bg-transparent border border-zinc-200 dark:border-white/[0.08] hover:border-zinc-300 dark:hover:border-white/20 flex items-center gap-2 transition-all ml-auto cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>
            ) : (
              /* Active Form View */
              <div className="text-left space-y-6">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-zinc-950 dark:text-white font-heading">Send a Message</h3>
                    <span className="text-[10px] font-mono text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-900 px-2.5 py-1 rounded border border-zinc-200 dark:border-white/[0.06]">
                      to: {PERSONAL_INFO.email}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 font-light">
                    Every message is delivered directly to Arushi's verified contact endpoint.
                  </p>
                </div>

                {/* Error Banner */}
                {errorMsg && (
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center gap-2.5 text-xs text-rose-700 dark:text-rose-300">
                    <AlertCircle className="w-4 h-4 shrink-0 text-rose-600 dark:text-rose-400" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name and Email Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-zinc-600 dark:text-zinc-400 flex items-center justify-between">
                        <span>NAME *</span>
                        <span className="text-[10px] text-zinc-400 dark:text-zinc-600">REQUIRED</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Miller"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-white/[0.08] text-xs text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-zinc-400 dark:focus:border-white/30 transition-colors shadow-sm dark:shadow-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-zinc-600 dark:text-zinc-400 flex items-center justify-between">
                        <span>EMAIL *</span>
                        <span className="text-[10px] text-zinc-400 dark:text-zinc-600">REQUIRED</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. alex@company.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-white/[0.08] text-xs text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-zinc-400 dark:focus:border-white/30 transition-colors shadow-sm dark:shadow-none"
                      />
                    </div>
                  </div>

                  {/* Subject Field & Presets */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-mono text-zinc-600 dark:text-zinc-400">
                        TOPIC / SUBJECT *
                      </label>
                      <span className="text-[10px] font-mono text-zinc-500">Quick presets:</span>
                    </div>

                    {/* Topic Preset Chips */}
                    <div className="flex flex-wrap gap-1.5">
                      {SUBJECT_PRESETS.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setFormData({ ...formData, subject: preset })}
                          className={`text-[11px] font-mono px-2.5 py-1 rounded-md border transition-all cursor-pointer ${
                            formData.subject === preset
                              ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-black dark:border-white font-medium shadow-sm'
                              : 'bg-zinc-100 dark:bg-zinc-950/50 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-white/[0.06] hover:border-zinc-300 dark:hover:border-white/20 hover:text-zinc-900 dark:hover:text-white'
                          }`}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>

                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. AI Engineering Internship Opportunity"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-white/[0.08] text-xs text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-zinc-400 dark:focus:border-white/30 transition-colors shadow-sm dark:shadow-none"
                    />
                  </div>

                  {/* Message Field */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-mono text-zinc-600 dark:text-zinc-400">MESSAGE *</label>
                      <span className="text-[10px] font-mono text-zinc-400 dark:text-zinc-600">{formData.message.length} chars</span>
                    </div>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your note or opportunity details here..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-white/[0.08] text-xs text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-zinc-400 dark:focus:border-white/30 transition-colors resize-none font-sans shadow-sm dark:shadow-none"
                    />
                  </div>

                  {/* Submit Button & Target Note */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-[11px] font-mono text-zinc-500 flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-zinc-400" />
                      <span>Directly delivered to {PERSONAL_INFO.email}</span>
                    </p>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto px-6 py-2.5 rounded-lg text-xs font-medium text-white dark:text-black bg-zinc-900 dark:bg-white hover:bg-zinc-800 dark:hover:bg-zinc-200 flex items-center justify-center gap-2 transition-all disabled:opacity-50 cursor-pointer shadow-sm"
                    >
                      {isSubmitting ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Dispatching...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Send Inquiry</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            )}

          </Reveal>

        </div>

      </div>
    </section>
  );
}


