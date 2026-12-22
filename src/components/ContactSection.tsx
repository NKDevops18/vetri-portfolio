import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderRole, setSenderRole] = useState('');
  const [messageText, setMessageText] = useState('');

  const copyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  const handleComposeMailto = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      senderRole.trim()
        ? `Portfolio Inquiry — ${senderRole.trim()}`
        : 'Opportunity Inquiry via S. Vetrivel Portfolio'
    );
    const body = encodeURIComponent(
      `Hello Vetrivel,\n\n${messageText.trim() || 'I reviewed your Mechanical Engineering portfolio and would like to connect.'}\n\nRegards,\n${senderName.trim() || 'Recruiter / Hiring Team'}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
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
              Connect With {PROFILE.displayName}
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
                  href={PROFILE.phoneHref}
                  className="block text-2xl font-extrabold text-white hover:text-[#D9476D] transition-colors"
                >
                  {PROFILE.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D9476D] text-[#2B000D] text-xs font-bold hover:bg-[#FFF0F4] transition-colors"
                >
                  Call Now
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => copyValue('phone', PROFILE.phoneDisplay)}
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
                  href={PROFILE.emailHref}
                  className="block text-base sm:text-lg font-extrabold text-white hover:text-[#D9476D] transition-colors break-all"
                >
                  {PROFILE.email}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.emailHref}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D9476D] text-[#2B000D] text-xs font-bold hover:bg-[#FFF0F4] transition-colors"
                >
                  Send Email
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => copyValue('email', PROFILE.email)}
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

            {/* LinkedIn Card (30% Ruby) */}
            <div className="rounded-2xl bg-[#7C0A2A] text-[#FFF0F4] p-6 flex flex-col justify-between gap-5 shadow-lg border border-[#D9476D]/30">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#FFF0F4]">
                    LinkedIn Profile
                  </span>
                  <Linkedin className="w-5 h-5 text-[#FFF0F4]" />
                </div>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-base font-bold text-white underline underline-offset-4 break-all hover:text-[#FFF0F4]/80 transition-colors"
                >
                  {PROFILE.linkedinHandle}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D9476D] text-[#2B000D] text-xs font-bold hover:bg-[#FFF0F4] transition-colors"
                >
                  Open LinkedIn
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => copyValue('linkedin', PROFILE.linkedinUrl)}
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

            {/* GitHub Card (30% Ruby) */}
            <div className="rounded-2xl bg-[#7C0A2A] text-[#FFF0F4] p-6 flex flex-col justify-between gap-5 shadow-lg border border-[#D9476D]/30">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#FFF0F4]">
                    GitHub Profile
                  </span>
                  <Github className="w-5 h-5 text-[#FFF0F4]" />
                </div>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-base font-bold text-white underline underline-offset-4 break-all hover:text-[#FFF0F4]/80 transition-colors"
                >
                  {PROFILE.githubHandle}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D9476D] text-[#2B000D] text-xs font-bold hover:bg-[#FFF0F4] transition-colors"
                >
                  Open GitHub
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => copyValue('github', PROFILE.githubUrl)}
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

          {/* Direct Email Composer */}
          <form
            onSubmit={handleComposeMailto}
            className="lg:col-span-5 rounded-3xl bg-[#7C0A2A]/25 border border-[#7C0A2A] p-6 sm:p-8 space-y-4"
          >
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D9476D]">
                Quick Outreach
              </p>
              <h3 className="text-xl font-extrabold text-white">Draft an Email to Vetrivel</h3>
            </div>

            <div className="space-y-3">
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
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Hiring Manager / Recruiter"
                  className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-4 py-2.5 text-sm text-[#FFF0F4] placeholder:text-[#FFF0F4]/45 focus:outline-none focus:border-[#D9476D]"
                />
              </div>

              <div>
                <label
                  htmlFor="senderRole"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[#FFF0F4]/85 mb-1.5"
                >
                  Role / Topic
                </label>
                <input
                  id="senderRole"
                  type="text"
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
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Write a brief note to open directly in your email client..."
                  className="w-full rounded-xl bg-[#2B000D] border border-[#7C0A2A] px-4 py-2.5 text-sm text-[#FFF0F4] placeholder:text-[#FFF0F4]/45 focus:outline-none focus:border-[#D9476D]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#D9476D] text-[#2B000D] font-extrabold text-sm hover:bg-[#FFF0F4] transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Open Email App</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
