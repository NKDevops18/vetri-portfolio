import { AnimatePresence, motion } from 'framer-motion';
import { Building2, CheckCircle2, ChevronRight, Wrench } from 'lucide-react';
import { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

export function InternshipSection() {
  const { experiences } = usePortfolio();
  const activeExp = experiences[0];
  const stages = activeExp?.processStages || [];
  const [activeStageId, setActiveStageId] = useState(stages[0]?.id || 'assembly-prep');
  const activeStage =
    stages.find((stage) => stage.id === activeStageId) ?? stages[0];

  return (
    <section id="internship" className="py-20 lg:py-28 bg-[#2B000D] text-[#FFF0F4]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="inline-block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#D9476D]">
              03 / Internship Experience
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FFF0F4]">
              Production &amp; Sensor Testing Exposure
            </h2>
          </div>

          <div className="inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-[#7C0A2A]/35 border border-[#7C0A2A]">
            <div className="w-10 h-10 rounded-lg bg-[#D9476D] text-[#2B000D] flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-extrabold text-[#FFF0F4]">{activeExp.company}</p>
              <p className="font-mono text-xs text-[#D9476D] font-semibold">
                {activeExp.role} • {activeExp.year}
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Process Pipeline Explorer */}
        <div className="rounded-3xl bg-[#7C0A2A]/20 border border-[#7C0A2A] shadow-lg overflow-hidden">
          <div className="bg-[#7C0A2A] px-6 py-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-[#FFF0F4]">
              <Wrench className="w-4 h-4 text-[#FFF0F4]" />
              <span className="font-mono text-xs uppercase tracking-[0.16em] font-semibold">
                Interactive Process Stage Explorer — {activeExp.company}
              </span>
            </div>
            <span className="px-2.5 py-1 rounded-md bg-[#D9476D] text-[#2B000D] font-mono text-[11px] font-bold">
              {stages.length} PRODUCTION STAGES
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Stage Selector Tabs */}
            <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#7C0A2A]/70 p-4 sm:p-6 space-y-2.5 bg-[#2B000D]/55">
              {stages.map((stage) => {
                const isActive = stage.id === activeStage?.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveStageId(stage.id)}
                    className={`w-full text-left px-4 py-3.5 rounded-xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                      isActive
                        ? 'bg-[#7C0A2A] border-[#D9476D] text-white shadow-md'
                        : 'bg-[#2B000D] border-[#7C0A2A]/70 text-[#FFF0F4] hover:border-[#D9476D]/70'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`shrink-0 w-8 h-8 rounded-lg font-mono text-xs font-bold flex items-center justify-center ${
                          isActive
                            ? 'bg-[#D9476D] text-[#2B000D]'
                            : 'bg-[#7C0A2A]/50 text-[#FFF0F4]'
                        }`}
                      >
                        {stage.step}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-bold truncate">{stage.title}</p>
                        <p
                          className={`font-mono text-[11px] ${
                            isActive ? 'text-[#FFF0F4]/90' : 'text-[#FFF0F4]/65'
                          }`}
                        >
                          {stage.phase}
                        </p>
                      </div>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-[#D9476D]' : 'text-[#FFF0F4]/70'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Stage Detail Pane */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
              {activeStage && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-5"
                >
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-[#D9476D] text-[#2B000D] font-mono text-xs font-bold">
                      Stage {activeStage.step}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#7C0A2A] text-[#FFF0F4] font-mono text-xs font-bold">
                      {activeStage.phase}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#FFF0F4]">
                    {activeStage.title}
                  </h3>

                  <p className="text-base text-[#FFF0F4]/85 leading-relaxed">
                    {activeStage.summary}
                  </p>

                  <ul className="space-y-3 pt-2">
                    {activeStage.details.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm sm:text-base text-[#FFF0F4]/95"
                      >
                        <CheckCircle2 className="w-5 h-5 shrink-0 text-[#D9476D] mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
              )}
            </div>
          </div>
        </div>

        {/* Complete Verbatim Internship Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {activeExp.highlights.map((bullet, idx) => (
            <div
              key={bullet}
              className="rounded-2xl bg-[#7C0A2A]/22 border border-[#7C0A2A] p-5 flex items-start gap-3.5 hover:border-[#D9476D]/75 transition-colors"
            >
              <span className="shrink-0 w-7 h-7 rounded-md bg-[#D9476D] text-[#2B000D] font-mono text-xs font-bold flex items-center justify-center">
                0{idx + 1}
              </span>
              <p className="text-sm text-[#FFF0F4]/90 leading-relaxed">{bullet}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
