import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#internship', label: 'Internship' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const { profile } = usePortfolio();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#2B000D]/92 backdrop-blur-md border-b border-[#7C0A2A]/55">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-18 flex items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-3 group focus:outline-none">
          <span className="relative w-10 h-10 rounded-lg bg-[#7C0A2A] text-[#FFF0F4] font-mono font-bold text-sm flex items-center justify-center shadow-sm group-hover:bg-[#D9476D] group-hover:text-[#2B000D] transition-colors">
            {profile.monogram}
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#D9476D] border-2 border-[#2B000D]" />
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-extrabold tracking-[0.14em] text-[#FFF0F4] uppercase">
              {profile.name}
            </span>
            <span className="block font-mono text-[11px] text-[#FFF0F4]/75">
              B.E. Mechanical • {profile.graduationYear}
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-[#FFF0F4]/85">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#FFF0F4] transition-colors py-1 border-b-2 border-transparent hover:border-[#D9476D]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden w-10 h-10 rounded-lg border border-[#7C0A2A] bg-[#7C0A2A]/35 flex items-center justify-center text-[#FFF0F4] cursor-pointer"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Top scroll progress indicator */}
      <div className="h-[2px] w-full bg-[#7C0A2A]/35">
        <div
          className="h-full bg-gradient-to-r from-[#7C0A2A] to-[#D9476D] transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-[#2B000D] border-b border-[#7C0A2A]/60 px-6 py-4">
          <div className="flex flex-col space-y-2.5 text-sm font-semibold text-[#FFF0F4]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-2 border-b border-[#7C0A2A]/40 hover:text-[#D9476D]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
