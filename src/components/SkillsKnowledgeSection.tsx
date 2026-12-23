import { motion } from 'framer-motion';
import { BookOpenCheck, Cpu, Gauge, Layers, Settings2, Thermometer, Zap } from 'lucide-react';
import { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import type { TechnicalSkill } from '../data/portfolioData';

type FilterTab = 'All' | TechnicalSkill['category'];

const FILTER_TABS: FilterTab[] = [
  'All',
  'Sensors & Testing',
  'Assembly & Process',
  'Embedded & Electronics',
];

function getSkillIcon(id: string) {
  switch (id) {
    case 'temp-sensors':
      return <Thermometer className="w-5 h-5" />;
    case 'thermistors':
      return <Gauge className="w-5 h-5" />;
    case 'sensor-testing':
      return <Settings2 className="w-5 h-5" />;
    case 'arduino':
      return <Cpu className="w-5 h-5" />;
    case 'basic-electronics':
      return <Zap className="w-5 h-5" />;
    default:
      return <Layers className="w-5 h-5" />;
  }
}

export function SkillsKnowledgeSection() {
  const { technicalSkills, relevantKnowledge } = usePortfolio();
  const [selectedTab, setSelectedTab] = useState<FilterTab>('All');

  const visibleSkills =
    selectedTab === 'All'
      ? technicalSkills
      : technicalSkills.filter((skill) => skill.category === selectedTab);

  return (
    <section
      id="skills"
      className="py-20 lg:py-28 bg-[#2B000D] text-[#FFF0F4] border-t border-[#7C0A2A]/55"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-16">
        {/* Technical Skills Header & Interactive Filter */}
        <div className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3">
              <span className="inline-block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#D9476D]">
                04 / Technical Capabilities
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FFF0F4]">
                Technical Skills &amp; Domain Knowledge
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {FILTER_TABS.map((tab) => {
                const active = selectedTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSelectedTab(tab)}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#D9476D] text-[#2B000D] shadow-sm'
                        : 'bg-[#7C0A2A]/35 text-[#FFF0F4] border border-[#7C0A2A] hover:border-[#D9476D]/75'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleSkills.map((skill, idx) => (
              <motion.div
                key={skill.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
                className="rounded-2xl bg-[#7C0A2A]/26 text-[#FFF0F4] p-6 border border-[#7C0A2A] border-t-4 border-t-[#D9476D] shadow-lg flex flex-col justify-between gap-4 hover:-translate-y-1 transition-transform"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-[#D9476D] text-[#2B000D] flex items-center justify-center">
                      {getSkillIcon(skill.id)}
                    </div>
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-[#2B000D] text-[#FFF0F4] border border-[#7C0A2A]">
                      {skill.index}
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold text-white">{skill.name}</h3>
                  <p className="text-sm text-[#FFF0F4]/85 leading-relaxed">
                    {skill.description}
                  </p>
                </div>

                <span className="inline-block w-fit font-mono text-[11px] font-semibold text-[#D9476D]">
                  {skill.category}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Relevant Knowledge Showcase (30% Secondary Ruby Panel) */}
        <div className="rounded-3xl bg-[#7C0A2A] border border-[#D9476D]/35 p-6 sm:p-8 lg:p-10 space-y-6 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#D9476D] text-[#2B000D] flex items-center justify-center">
              <BookOpenCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#FFF0F4]">
                Verified Foundation
              </p>
              <h3 className="text-2xl font-extrabold text-white">Relevant Knowledge</h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {relevantKnowledge.map((item, idx) => (
              <div
                key={item.index}
                className="rounded-2xl bg-[#2B000D] border border-[#D9476D]/25 p-5 flex items-start gap-4"
              >
                <span
                  className={`shrink-0 w-10 h-10 rounded-xl font-mono text-sm font-bold flex items-center justify-center ${
                    idx % 2 === 0
                      ? 'bg-[#D9476D] text-[#2B000D]'
                      : 'bg-[#7C0A2A] text-[#FFF0F4]'
                  }`}
                >
                  {item.index}
                </span>
                <div className="space-y-1">
                  <h4 className="text-base font-bold text-[#FFF0F4]">{item.title}</h4>
                  <p className="text-sm text-[#FFF0F4]/80 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
