import { motion } from 'framer-motion';
import { Cpu, ShieldCheck, Thermometer } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export function HeroSection() {
  const { profile, experiences } = usePortfolio();
  const primaryExperience = experiences[0];
  return (
    <section
      id="home"
      className="relative pt-24 pb-16 lg:pt-30 lg:pb-20 bg-[#2B000D] overflow-hidden"
    >
      {/* Smooth ambient lighting with no box grid pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[440px] h-[440px] rounded-full bg-[#7C0A2A]/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-[380px] h-[380px] rounded-full bg-[#D9476D]/12 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#7C0A2A]/35 border border-[#7C0A2A]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D9476D] ring-4 ring-[#D9476D]/25" />
              <span className="font-mono text-xs font-semibold tracking-[0.16em] uppercase text-[#FFF0F4]">
                {profile.degree} • Class of {profile.graduationYear}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-[#FFF0F4] leading-[1.05]">
                {profile.displayName}
              </h1>
              <div className="flex items-center gap-3">
                <span className="h-1.5 w-20 rounded-full bg-[#7C0A2A]" />
                <span className="h-1.5 w-10 rounded-full bg-[#D9476D]" />
              </div>
              <p className="text-lg sm:text-xl font-semibold text-[#D9476D] pt-1">
                {profile.tagline}
              </p>
            </div>

            <p className="text-base sm:text-lg text-[#FFF0F4]/85 leading-relaxed max-w-2xl">
              {profile.personalStatement}
            </p>

            {/* Verified Summary Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
              <div className="rounded-xl bg-[#7C0A2A]/25 border border-[#7C0A2A] p-4">
                <div className="flex items-center gap-2 text-[#D9476D] mb-1">
                  <Thermometer className="w-4 h-4" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider">
                    Specialization
                  </span>
                </div>
                <p className="text-sm font-bold text-[#FFF0F4]">
                  Temperature Sensors &amp; Thermistors
                </p>
              </div>

              <div className="rounded-xl bg-[#7C0A2A]/25 border border-[#7C0A2A] p-4">
                <div className="flex items-center gap-2 text-[#D9476D] mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider">
                    Internship {primaryExperience?.year || '2026'}
                  </span>
                </div>
                <p className="text-sm font-bold text-[#FFF0F4]">
                  {primaryExperience?.company || 'JR Sensing & Electronics Technologies'}
                </p>
              </div>

              <div className="rounded-xl bg-[#7C0A2A]/25 border border-[#7C0A2A] p-4">
                <div className="flex items-center gap-2 text-[#D9476D] mb-1">
                  <Cpu className="w-4 h-4" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider">
                    Core Focus
                  </span>
                </div>
                <p className="text-sm font-bold text-[#FFF0F4]">
                  Production, Testing &amp; Arduino
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Portrait Showcase Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[410px]">
              {/* Layered 30% ruby and 10% rose architectural frames */}
              <div
                aria-hidden="true"
                className="absolute -top-4 -right-4 w-full h-full rounded-3xl bg-[#7C0A2A]"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -left-4 w-2/3 h-2/3 rounded-3xl bg-[#D9476D]"
              />

              <div className="relative rounded-3xl bg-[#2B000D] p-2.5 shadow-2xl border border-[#7C0A2A]">
                <div className="relative overflow-hidden rounded-2xl bg-[#2B000D] aspect-[4/5]">
                  <img
                    src={profile.profileImage}
                    alt={`Portrait of ${profile.displayName}`}
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#2B000D]/75 via-[#2B000D]/20 to-transparent"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
