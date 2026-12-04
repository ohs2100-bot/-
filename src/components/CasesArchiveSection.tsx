import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import type { CaseCategory, SuccessCase } from '../types/cms';

interface CasesArchiveSectionProps {
  onSelectCategoryConsult: (category: CaseCategory) => void;
}

const CATEGORIES: Array<'전체' | CaseCategory> = [
  '전체',
  '임대차·명도',
  '매매·계약',
  '강제집행·경매',
];

export function CasesArchiveSection({
  onSelectCategoryConsult,
}: CasesArchiveSectionProps) {
  const { data } = useCms();
  const [selectedCategory, setSelectedCategory] = useState<'전체' | CaseCategory>('전체');
  const [keyword, setKeyword] = useState('');
  const [activeCase, setActiveCase] = useState<SuccessCase | null>(null);

  const filteredCases = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return data.cases.filter((item) => {
      const matchesCat = selectedCategory === '전체' || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.resultHighlight.toLowerCase().includes(q) ||
        item.overview.toLowerCase().includes(q) ||
        item.keyIssues.toLowerCase().includes(q) ||
        item.attorneyStrategy.toLowerCase().includes(q) ||
        item.verdictResult.toLowerCase().includes(q)
      );
    });
  }, [data.cases, selectedCategory, keyword]);

  useEffect(() => {
    if (!activeCase) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCase(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeCase]);

  const handleConsultFromModal = (category: CaseCategory) => {
    setActiveCase(null);
    onSelectCategoryConsult(category);
  };

  return (
    <section id="cases" className="py-20 sm:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p
              className="text-[13px] font-semibold tracking-[0.06em] mb-3"
              style={{ color: 'var(--brand-accent)' }}
            >
              승소사례 아카이브
            </p>
            <h2 className="font-heading text-[26px] sm:text-[34px] font-semibold leading-[1.32] text-slate-900 text-balance-kr">
              치밀한 법리와 신속한 집행으로 이끌어낸 결과
            </h2>
          </div>

          {/* Keyword Search */}
          <div className="relative w-full lg:w-80">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="사건명, 쟁점 키워드 검색 (예: 전세, 명도)"
              aria-label="승소사례 키워드 검색"
              className="w-full pl-10 pr-9 py-2.5 text-[14px] bg-slate-50 border border-slate-200 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-slate-400 transition-colors"
            />
            {keyword && (
              <button
                type="button"
                onClick={() => setKeyword('')}
                aria-label="검색어 지우기"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200">
          <div
            role="tablist"
            aria-label="승소사례 분야 필터"
            className="inline-flex flex-wrap items-center gap-1.5"
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-[13px] sm:text-[14px] font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200/70'
                  }`}
                  style={active ? { backgroundColor: 'var(--brand-primary)' } : undefined}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          <p className="text-[13px] text-slate-500 tabular-nums">
            총 <strong className="font-semibold text-slate-900">{filteredCases.length}</strong>건의
            승소사례
          </p>
        </div>

        {/* Cases Grid */}
        {filteredCases.length === 0 ? (
          <div className="py-16 px-6 text-center border border-slate-200 rounded-lg bg-slate-50/70">
            <p className="text-[15px] text-slate-600 mb-4">
              조건에 일치하는 승소사례를 찾지 못했습니다.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('전체');
                setKeyword('');
              }}
              className="px-4 py-2 text-[13px] font-medium text-white rounded-md cursor-pointer"
              style={{ backgroundColor: 'var(--brand-primary)' }}
            >
              필터 및 검색 초기화
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCases.map((item) => (
              <article
                key={item.id}
                className="group bg-white border border-slate-200 rounded-lg p-7 sm:p-8 flex flex-col justify-between hover:border-slate-400 transition-colors duration-150"
              >
                <div>
                  {/* Quiet Unboxed Metadata (Zero-Pill Discipline) */}
                  <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-[13px] text-slate-500 mb-3.5">
                    <span className="font-semibold" style={{ color: 'var(--brand-accent)' }}>
                      {item.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{item.decisionDate}</span>
                    {item.caseNumber && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="truncate max-w-[220px]">{item.caseNumber}</span>
                      </>
                    )}
                  </div>

                  <h3 className="font-heading text-[19px] sm:text-[21px] font-semibold text-slate-900 leading-[1.42] mb-4">
                    <button
                      type="button"
                      onClick={() => setActiveCase(item)}
                      className="text-left hover:underline underline-offset-4 cursor-pointer"
                    >
                      {item.title}
                    </button>
                  </h3>

                  <p className="text-[14px] leading-[1.7] text-slate-600 line-clamp-3 mb-6">
                    {item.overview}
                  </p>
                </div>

                <div className="pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
                  <p
                    className="text-[13px] sm:text-[14px] font-semibold truncate"
                    style={{ color: 'var(--brand-primary)' }}
                  >
                    {item.resultHighlight}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveCase(item)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-slate-700 hover:text-slate-950 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>사건 상세</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Case Detail Modal */}
      {activeCase && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            className="absolute inset-0 bg-slate-950/65 backdrop-blur-xs"
            onClick={() => setActiveCase(null)}
          />
          <div className="relative z-10 w-full max-w-3xl max-h-[88vh] bg-white rounded-lg border border-slate-200 shadow-2xl flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div
              className="px-6 sm:px-8 py-6 text-white flex items-start justify-between gap-4"
              style={{ backgroundColor: 'var(--brand-primary)' }}
            >
              <div>
                <div className="flex items-center flex-wrap gap-2 text-[13px] text-white/75 mb-2">
                  <span style={{ color: 'var(--brand-accent)' }} className="font-semibold">
                    {activeCase.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{activeCase.decisionDate}</span>
                  {activeCase.caseNumber && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{activeCase.caseNumber}</span>
                    </>
                  )}
                </div>
                <h3
                  id="case-modal-title"
                  className="font-heading text-[20px] sm:text-[23px] font-semibold leading-[1.38] text-white"
                >
                  {activeCase.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveCase(null)}
                aria-label="상세 창 닫기"
                className="w-10 h-10 inline-flex items-center justify-center rounded-md text-white/75 hover:text-white hover:bg-white/10 shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Structured Case Body */}
            <div className="px-6 sm:px-8 py-7 overflow-y-auto space-y-7">
              <div className="pb-5 border-b border-slate-200">
                <p className="text-[12px] font-semibold text-slate-500 mb-1.5">핵심 승소 결과</p>
                <p
                  className="font-heading text-[18px] font-semibold"
                  style={{ color: 'var(--brand-primary)' }}
                >
                  {activeCase.resultHighlight}
                </p>
              </div>

              <div>
                <h4
                  className="text-[14px] font-semibold mb-2.5"
                  style={{ color: 'var(--brand-accent)' }}
                >
                  01. 사건 개요
                </h4>
                <p className="text-[15px] leading-[1.78] text-slate-700 whitespace-pre-line">
                  {activeCase.overview}
                </p>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <h4
                  className="text-[14px] font-semibold mb-2.5"
                  style={{ color: 'var(--brand-accent)' }}
                >
                  02. 핵심 쟁점
                </h4>
                <p className="text-[15px] leading-[1.78] text-slate-700 whitespace-pre-line">
                  {activeCase.keyIssues}
                </p>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <h4
                  className="text-[14px] font-semibold mb-2.5"
                  style={{ color: 'var(--brand-accent)' }}
                >
                  03. 변호사의 조력
                </h4>
                <p className="text-[15px] leading-[1.78] text-slate-700 whitespace-pre-line">
                  {activeCase.attorneyStrategy}
                </p>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <h4
                  className="text-[14px] font-semibold mb-2.5"
                  style={{ color: 'var(--brand-accent)' }}
                >
                  04. 판결 결과
                </h4>
                <p className="text-[15px] leading-[1.78] text-slate-900 font-medium whitespace-pre-line">
                  {activeCase.verdictResult}
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 sm:px-8 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <p className="text-[12px] text-slate-500">
                의뢰인 보호를 위해 일부 사실관계 및 금액 표기가 각색되었습니다.
              </p>
              <div className="flex items-center gap-2.5 justify-end">
                <button
                  type="button"
                  onClick={() => setActiveCase(null)}
                  className="px-4 py-2.5 text-[13px] font-medium text-slate-700 border border-slate-300 bg-white rounded-md hover:bg-slate-100 whitespace-nowrap cursor-pointer"
                >
                  닫기
                </button>
                <button
                  type="button"
                  onClick={() => handleConsultFromModal(activeCase.category)}
                  className="px-5 py-2.5 text-[13px] font-semibold text-white rounded-md hover:opacity-90 whitespace-nowrap cursor-pointer"
                  style={{ backgroundColor: 'var(--brand-primary)' }}
                >
                  유사 사건 상담 신청
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
