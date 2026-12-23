import { GraduationCap, Languages, Sparkles } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export function EducationStrengthsSection() {
  const { profile, education, additionalSkills } = usePortfolio();
  const primaryEdu = education[0] || {
    degree: profile.degree,
    institution: profile.college,
    graduationYear: profile.graduationYear,
  };
  return (
    <section
      id="education"
      className="py-20 lg:py-28 bg-[#2B000D] text-[#FFF0F4] border-t border-[#7C0A2A]/55"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
        <div className="space-y-3">
          <span className="inline-block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#D9476D]">
            05 / Academic Background &amp; Strengths
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FFF0F4]">
            Education, Soft Skills &amp; Languages
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Classic Academic Credential Card */}
          <div className="lg:col-span-5 rounded-3xl bg-[#7C0A2A]/25 border border-[#7C0A2A] p-7 sm:p-9 shadow-sm flex flex-col justify-between gap-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#7C0A2A] to-[#D9476D]" />

            <div className="space-y-5 pt-2">
              <div className="w-12 h-12 rounded-2xl bg-[#D9476D] text-[#2B000D] flex items-center justify-center">
                <GraduationCap className="w-6 h-6" />
              </div>

              <div className="space-y-2">
                <span className="inline-block px-3 py-1 rounded-full bg-[#D9476D] text-[#2B000D] font-mono text-xs font-bold">
                  Graduation Year: {primaryEdu.graduationYear}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white pt-1">
                  {primaryEdu.degree}
                </h3>
                <p className="text-base sm:text-lg font-semibold text-[#FFF0F4]/85">
                  {primaryEdu.institution}
                </p>
              </div>
            </div>

            {/* Languages Box */}
            <div className="rounded-2xl bg-[#2B000D] border border-[#7C0A2A] p-5 space-y-3">
              <div className="flex items-center gap-2 text-[#D9476D]">
                <Languages className="w-4 h-4" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider">
                  Languages Known
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {profile.languages.map((lang) => (
                  <span
                    key={lang}
                    className="px-4 py-2 rounded-xl bg-[#7C0A2A]/45 border border-[#D9476D]/30 text-sm font-bold text-[#FFF0F4]"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Additional Skills Grid */}
          <div className="lg:col-span-7 rounded-3xl bg-[#7C0A2A]/25 border border-[#7C0A2A] p-7 sm:p-9 shadow-sm space-y-6">
            <div className="flex items-center justify-between gap-4 border-b border-[#7C0A2A]/70 pb-4">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 text-[#D9476D]" />
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                  Additional Skills &amp; Work Ethic
                </h3>
              </div>
              <span className="font-mono text-xs font-semibold text-[#D9476D]">
                {additionalSkills.length} CORE TRAITS
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {additionalSkills.map((skill, idx) => (
                <div
                  key={skill.title}
                  className={`rounded-2xl border border-[#7C0A2A] p-5 bg-[#2B000D]/85 hover:border-[#D9476D]/70 transition-all ${
                    idx === additionalSkills.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#D9476D]" />
                    <h4 className="text-base font-extrabold text-[#FFF0F4]">{skill.title}</h4>
                  </div>
                  <p className="text-sm text-[#FFF0F4]/80 leading-relaxed">{skill.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
