import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PRACTICE_AREAS } from '../data/defaultCmsData';
import type { CaseCategory } from '../types/cms';

interface PracticeAreasSectionProps {
  onSelectCategoryConsult: (category: CaseCategory) => void;
}

export function PracticeAreasSection({
  onSelectCategoryConsult,
}: PracticeAreasSectionProps) {
  const [activeId, setActiveId] = useState<CaseCategory>('임대차·명도');

  const activeArea =
    PRACTICE_AREAS.find((area) => area.id === activeId) ?? PRACTICE_AREAS[0];

  return (
    <section
      id="practice"
      className="py-20 sm:py-24 border-b border-slate-200/80"
      style={{ backgroundColor: 'var(--brand-bg)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p
              className="text-[13px] font-semibold tracking-[0.06em] mb-3"
              style={{ color: 'var(--brand-accent)' }}
            >
              주요 업무분야
            </p>
            <h2 className="font-heading text-[26px] sm:text-[34px] font-semibold leading-[1.32] text-slate-900 text-balance-kr">
              부동산 전 영역에 특화된 전문 송무 역량
            </h2>
          </div>

          {/* Interactive Segmented Tab Control */}
          <div
            role="tablist"
            aria-label="주요 업무분야 선택"
            className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg self-start lg:self-auto"
          >
            {PRACTICE_AREAS.map((area) => {
              const isSelected = area.id === activeId;
              return (
                <button
                  key={area.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(area.id)}
                  className={`px-4 py-2.5 text-[13px] sm:text-[14px] font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                  style={isSelected ? { backgroundColor: 'var(--brand-primary)' } : undefined}
                >
                  {area.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 12-column detail panel */}
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Summary Column */}
            <div
              className="lg:col-span-5 p-8 sm:p-10 text-white flex flex-col justify-between"
              style={{ backgroundColor: 'var(--brand-primary)' }}
            >
              <div>
                <p
                  className="font-heading text-[14px] font-medium tabular-nums mb-4"
                  style={{ color: 'var(--brand-accent)' }}
                >
                  분야 {activeArea.index}
                </p>
                <h3 className="font-heading text-[26px] sm:text-[30px] font-semibold leading-[1.3] mb-3">
                  {activeArea.title}
                </h3>
                <p className="text-[15px] font-medium text-white/90 mb-5">
                  {activeArea.subtitle}
                </p>
                <p className="text-[14px] sm:text-[15px] leading-[1.75] text-white/75">
                  {activeArea.description}
                </p>
              </div>

              <div className="pt-8 mt-8 border-t border-white/15">
                <button
                  type="button"
                  onClick={() => onSelectCategoryConsult(activeArea.id)}
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-white hover:opacity-85 transition-opacity cursor-pointer"
                >
                  <span>{activeArea.title} 사전 진단 신청하기</span>
                  <ArrowUpRight
                    className="w-4 h-4 shrink-0"
                    style={{ color: 'var(--brand-accent)' }}
                  />
                </button>
              </div>
            </div>

            {/* Right Detailed Sub-Practice Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 divide-slate-200">
              {activeArea.items.map((item, idx) => (
                <div
                  key={item.name}
                  className={`p-7 sm:p-8 flex flex-col justify-between ${
                    idx % 2 === 1 ? 'sm:border-l border-slate-200' : ''
                  } ${idx >= 2 ? 'sm:border-t border-slate-200' : ''}`}
                >
                  <div>
                    <p
                      className="text-[12px] font-semibold tabular-nums mb-2.5"
                      style={{ color: 'var(--brand-accent)' }}
                    >
                      0{idx + 1}.
                    </p>
                    <h4 className="font-heading text-[17px] font-semibold text-slate-900 mb-2.5">
                      {item.name}
                    </h4>
                    <p className="text-[14px] leading-[1.68] text-slate-600">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
