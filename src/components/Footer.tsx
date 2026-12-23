import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export function Footer() {
  const { profile } = usePortfolio();
  return (
    <footer className="bg-[#21000A] text-[#FFF0F4] border-t border-[#7C0A2A]/60 py-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="text-sm font-bold text-[#FFF0F4]">
            {profile.name} — {profile.degree} ({profile.graduationYear})
          </p>
          <p className="font-mono text-xs text-[#FFF0F4]/70 mt-0.5">{profile.college}</p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={profile.phoneHref}
            aria-label="Call S. Vetrivel"
            className="w-9 h-9 rounded-lg bg-[#7C0A2A]/55 hover:bg-[#D9476D] hover:text-[#2B000D] text-[#FFF0F4] flex items-center justify-center transition-colors"
          >
            <Phone className="w-4 h-4" />
          </a>
          <a
            href={profile.emailHref}
            aria-label="Email S. Vetrivel"
            className="w-9 h-9 rounded-lg bg-[#7C0A2A]/55 hover:bg-[#D9476D] hover:text-[#2B000D] text-[#FFF0F4] flex items-center justify-center transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="w-9 h-9 rounded-lg bg-[#7C0A2A]/55 hover:bg-[#D9476D] hover:text-[#2B000D] text-[#FFF0F4] flex items-center justify-center transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="w-9 h-9 rounded-lg bg-[#7C0A2A]/55 hover:bg-[#D9476D] hover:text-[#2B000D] text-[#FFF0F4] flex items-center justify-center transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
