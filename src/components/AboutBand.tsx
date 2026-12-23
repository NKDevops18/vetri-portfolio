import { motion } from 'framer-motion';
import { Target, UserCheck } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export function AboutBand() {
  const { profile } = usePortfolio();
  return (
    <section
      id="about"
      className="relative py-20 lg:py-24 bg-[#7C0A2A] text-[#FFF0F4] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Personal Statement */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 flex flex-col justify-center space-y-4"
          >
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#FFF0F4] font-semibold">
              <UserCheck className="w-4 h-4" />
              <span>01 / Personal Statement</span>
            </div>
            <div className="h-1 w-16 rounded-full bg-[#D9476D]" />
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight text-white">
              Hands-On Engineering Discipline Built on the Production Floor.
            </h2>
            <p className="text-base sm:text-lg text-[#FFF0F4]/95 leading-relaxed">
              {profile.personalStatement}
            </p>
          </motion.div>

          {/* Career Objective Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="h-full rounded-2xl bg-[#2B000D] border-t-4 border-[#D9476D] p-7 sm:p-8 shadow-xl flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#D9476D] font-semibold">
                  <Target className="w-4 h-4" />
                  <span>02 / Career Objective</span>
                </div>
                <p className="text-base sm:text-lg text-[#FFF0F4]/90 leading-relaxed">
                  {profile.careerObjective}
                </p>
              </div>

              <div className="pt-4 border-t border-[#7C0A2A]/70">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D9476D] mb-3">
                  Target Operational Roles
                </p>
                <div className="flex flex-wrap gap-2">
                  {profile.targetAreas.map((area) => (
                    <span
                      key={area}
                      className="px-3 py-1.5 rounded-lg bg-[#7C0A2A]/55 border border-[#D9476D]/35 text-xs font-semibold text-[#FFF0F4]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
