import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { API_BASE } from '../lib/api';

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

const CONTACT_ENDPOINT =
  import.meta.env.VITE_CONTACT_API_URL || `${API_BASE}/api/contact`;

export function ContactSection() {
  const { profile } = usePortfolio();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderRole, setSenderRole] = useState('');
  const [messageText, setMessageText] = useState('');
  const [websiteTrap, setWebsiteTrap] = useState('');
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const copyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitStatus('submitting');
    setStatusMessage('');

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: senderName.trim(),
          email: senderEmail.trim(),
          subject: senderRole.trim(),
          message: messageText.trim(),
          website: websiteTrap,
        }),
      });

      const data = await response.json().catch(() => null);

      if (response.ok) {
        setSubmitStatus('success');
        setStatusMessage(data?.message || 'Thank you! Your message has been received.');
        setSenderName('');
        setSenderEmail('');
        setSenderRole('');
        setMessageText('');
        return;
      }

      const detailText =
        data?.error ||
        (typeof data?.detail === 'string'
          ? data.detail
          : Array.isArray(data?.detail) && data.detail[0]?.msg
            ? data.detail[0].msg
            : 'Please check your input and try again.');
      setSubmitStatus('error');
      setStatusMessage(detailText);
    } catch {
      setSubmitStatus('error');
      setStatusMessage('Unable to reach the backend API right now. You can also email directly.');
    }
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 bg-[#2B000D] text-[#FFF0F4] border-t border-[#7C0A2A]/55"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="inline-block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#D9476D]">
              06 / Contact &amp; Direct Links
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FFF0F4]">
              Connect With {profile.displayName}
            </h2>
            <p className="text-base text-[#FFF0F4]/80 max-w-2xl">
              Open to entry-level Mechanical Engineering opportunities across production,
              sensor testing, quality inspection, maintenance, and manufacturing operations.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Links Cards (Phone, Email, LinkedIn, GitHub) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Phone Card */}
            <div className="rounded-2xl bg-[#7C0A2A]/28 text-[#FFF0F4] p-6 border border-[#7C0A2A] border-t-4 border-t-[#D9476D] flex flex-col justify-between gap-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#D9476D]">
                    Phone
                  </span>
                  <Phone className="w-5 h-5 text-[#D9476D]" />
                </div>
                <a
                  href={profile.phoneHref}
                  className="block text-2xl font-extrabold text-white hover:text-[#D9476D] transition-colors"
                >
                  {profile.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={profile.phoneHref}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D9476D] text-[#2B000D] text-xs font-bold hover:bg-[#FFF0F4] transition-colors"
                >
                  Call Now
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => copyValue('phone', profile.phoneDisplay)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#7C0A2A] bg-[#2B000D]/60 text-xs font-semibold text-[#FFF0F4] hover:border-[#D9476D] cursor-pointer"
                >
                  {copiedKey === 'phone' ? (
                    <Check className="w-3.5 h-3.5 text-[#D9476D]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[#D9476D]" />
                  )}
                  {copiedKey === 'phone' ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            {/* Email Card */}
            <div className="rounded-2xl bg-[#7C0A2A]/28 text-[#FFF0F4] p-6 border border-[#7C0A2A] border-t-4 border-t-[#D9476D] flex flex-col justify-between gap-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#D9476D]">
                    Email
                  </span>
                  <Mail className="w-5 h-5 text-[#D9476D]" />
                </div>
                <a
                  href={profile.emailHref}
                  className="block text-base sm:text-lg font-extrabold text-white hover:text-[#D9476D] transition-colors break-all"
                >
                  {profile.email}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={profile.emailHref}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D9476D] text-[#2B000D] text-xs font-bold hover:bg-[#FFF0F4] transition-colors"
                >
                  Send Email
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => copyValue('email', profile.email)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#7C0A2A] bg-[#2B000D]/60 text-xs font-semibold text-[#FFF0F4] hover:border-[#D9476D] cursor-pointer"
                >
                  {copiedKey === 'email' ? (
                    <Check className="w-3.5 h-3.5 text-[#D9476D]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[#D9476D]" />
                  )}
                  {copiedKey === 'email' ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            {/* LinkedIn Card */}
            <div className="rounded-2xl bg-[#7C0A2A] text-[#FFF0F4] p-6 flex flex-col justify-between gap-5 shadow-lg border border-[#D9476D]/30">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#FFF0F4]">
                    LinkedIn Profile
                  </span>
                  <Linkedin className="w-5 h-5 text-[#FFF0F4]" />
                </div>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-base font-bold text-white underline underline-offset-4 break-all hover:text-[#FFF0F4]/80 transition-colors"
                >
                  {profile.linkedinHandle}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D9476D] text-[#2B000D] text-xs font-bold hover:bg-[#FFF0F4] transition-colors"
                >
                  Open LinkedIn
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => copyValue('linkedin', profile.linkedinUrl)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#2B000D]/55 text-xs font-semibold text-[#FFF0F4] hover:bg-[#2B000D]/80 cursor-pointer"
                >
                  {copiedKey === 'linkedin' ? (
                    <Check className="w-3.5 h-3.5 text-[#D9476D]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[#D9476D]" />
                  )}
                  {copiedKey === 'linkedin' ? 'Copied' : 'Copy Link'}
                </button>
              </div>
            </div>

            {/* GitHub Card */}
            <div className="rounded-2xl bg-[#7C0A2A] text-[#FFF0F4] p-6 flex flex-col justify-between gap-5 shadow-lg border border-[#D9476D]/30">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#FFF0F4]">
                    GitHub Profile
                  </span>
                  <Github className="w-5 h-5 text-[#FFF0F4]" />
                </div>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-base font-bold text-white underline underline-offset-4 break-all hover:text-[#FFF0F4]/80 transition-colors"
                >
                  {profile.githubHandle}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D9476D] text-[#2B000D] text-xs font-bold hover:bg-[#FFF0F4] transition-colors"
                >
                  Open GitHub
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => copyValue('github', profile.githubUrl)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#2B000D]/55 text-xs font-semibold text-[#FFF0F4] hover:bg-[#2B000D]/80 cursor-pointer"
                >
                  {copiedKey === 'github' ? (
                    <Check className="w-3.5 h-3.5 text-[#D9476D]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[#D9476D]" />
                  )}
                  {copiedKey === 'github' ? 'Copied' : 'Copy Link'}
                </button>
              </div>
            </div>
          </div>

          {/* Backend-Connected Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-5 rounded-3xl bg-[#7C0A2A]/25 border border-[#7C0A2A] p-6 sm:p-8 space-y-4"
          >
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D9476D]">
                Quick Outreach
              </p>
              <h3 className="text-xl font-extrabold text-white">Send a Message to Vetrivel</h3>
            </div>

            <div className="space-y-3">
              {/* Hidden honeypot input for bot detection */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={websiteTrap}
                onChange={(e) => setWebsiteTrap(e.target.value)}
                className="hidden"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="senderName"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#FFF0F4]/85 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="senderName"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Hiring Manager"
                    className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-4 py-2.5 text-sm text-[#FFF0F4] placeholder:text-[#FFF0F4]/45 focus:outline-none focus:border-[#D9476D]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="senderEmail"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#FFF0F4]/85 mb-1.5"
                  >
                    Your Email
                  </label>
                  <input
                    id="senderEmail"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-4 py-2.5 text-sm text-[#FFF0F4] placeholder:text-[#FFF0F4]/45 focus:outline-none focus:border-[#D9476D]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="senderRole"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[#FFF0F4]/85 mb-1.5"
                >
                  Subject / Role
                </label>
                <input
                  id="senderRole"
                  type="text"
                  required
                  minLength={2}
                  maxLength={150}
                  value={senderRole}
                  onChange={(e) => setSenderRole(e.target.value)}
                  placeholder="Production / Quality Engineer Opportunity"
                  className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-4 py-2.5 text-sm text-[#FFF0F4] placeholder:text-[#FFF0F4]/45 focus:outline-none focus:border-[#D9476D]"
                />
              </div>

              <div>
                <label
                  htmlFor="messageText"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[#FFF0F4]/85 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="messageText"
                  rows={3}
                  required
                  minLength={5}
                  maxLength={3000}
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Write your message here..."
                  className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-4 py-2.5 text-sm text-[#FFF0F4] placeholder:text-[#FFF0F4]/45 focus:outline-none focus:border-[#D9476D]"
                />
              </div>
            </div>

            {submitStatus === 'success' && (
              <div className="flex items-center gap-2.5 rounded-xl bg-[#7C0A2A] border border-[#D9476D] px-4 py-3 text-xs font-semibold text-[#FFF0F4]">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-[#D9476D]" />
                <span>{statusMessage}</span>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="flex items-center gap-2.5 rounded-xl bg-[#2B000D] border border-[#D9476D] px-4 py-3 text-xs font-semibold text-[#FFF0F4]">
                <AlertCircle className="w-4 h-4 shrink-0 text-[#D9476D]" />
                <span>{statusMessage}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitStatus === 'submitting'}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#D9476D] text-[#2B000D] font-extrabold text-sm hover:bg-[#FFF0F4] disabled:opacity-60 transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{submitStatus === 'submitting' ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
