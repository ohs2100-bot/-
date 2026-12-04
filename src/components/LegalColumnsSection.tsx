import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, Share2, X } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import type { ColumnCategory, LegalColumn } from '../types/cms';

interface LegalColumnsSectionProps {
  onNavigateConsult: () => void;
}

const COLUMN_CATEGORIES: Array<'전체' | ColumnCategory> = [
  '전체',
  '판례 평석',
  '실무 가이드',
  '자주 묻는 질문',
];

export function LegalColumnsSection({ onNavigateConsult }: LegalColumnsSectionProps) {
  const { data } = useCms();
  const [selectedCategory, setSelectedCategory] = useState<'전체' | ColumnCategory>('전체');
  const [activeColumn, setActiveColumn] = useState<LegalColumn | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredColumns = useMemo(() => {
    if (selectedCategory === '전체') return data.columns;
    return data.columns.filter((col) => col.category === selectedCategory);
  }, [data.columns, selectedCategory]);

  useEffect(() => {
    if (!activeColumn) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveColumn(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeColumn]);

  const handleCopyArticleLink = async (col: LegalColumn) => {
    const shareText = `[${data.content.brandName}] ${col.title}\n${window.location.href}`;
    try {
      await navigator.clipboard.writeText(shareText);
      setCopiedId(col.id);
      setTimeout(() => setCopiedId(null), 2200);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section
      id="columns"
      className="py-20 sm:py-24 border-b border-slate-200/80"
      style={{ backgroundColor: 'var(--brand-bg)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p
              className="text-[13px] font-semibold tracking-[0.06em] mb-3"
              style={{ color: 'var(--brand-accent)' }}
            >
              법률 칼럼 · 실무 인사이트
            </p>
            <h2 className="font-heading text-[26px] sm:text-[34px] font-semibold leading-[1.32] text-slate-900 text-balance-kr">
              최신 부동산 판례와 분쟁 예방 실무 가이드
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="법률 칼럼 분류 필터"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg self-start lg:self-auto"
          >
            {COLUMN_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 text-[13px] font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                  style={active ? { backgroundColor: 'var(--brand-primary)' } : undefined}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {filteredColumns.length === 0 ? (
          <div className="py-14 px-6 text-center bg-white border border-slate-200 rounded-lg">
            <p className="text-[15px] text-slate-600">등록된 법률 칼럼이 없습니다.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredColumns.map((col) => (
              <article
                key={col.id}
                className="group bg-white border border-slate-200 rounded-lg p-7 flex flex-col justify-between hover:border-slate-400 transition-colors duration-150"
              >
                <div>
                  {/* Quiet Unboxed Metadata */}
                  <div className="flex items-center gap-2 text-[12px] text-slate-500 mb-3.5">
                    <span className="font-semibold" style={{ color: 'var(--brand-accent)' }}>
                      {col.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{col.publishedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span>{col.readTime}</span>
                  </div>

                  <h3 className="font-heading text-[18px] sm:text-[19px] font-semibold text-slate-900 leading-[1.45] mb-3.5">
                    <button
                      type="button"
                      onClick={() => setActiveColumn(col)}
                      className="text-left hover:underline underline-offset-4 cursor-pointer"
                    >
                      {col.title}
                    </button>
                  </h3>

                  <p className="text-[14px] leading-[1.7] text-slate-600 line-clamp-3 mb-6">
                    {col.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[12px] text-slate-500">
                    {data.content.attorneyName} 변호사 집필
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveColumn(col)}
                    className="inline-flex items-center gap-1 text-[13px] font-semibold text-slate-800 hover:text-slate-950 whitespace-nowrap cursor-pointer"
                  >
                    <span>전문 읽기</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Article Reader Modal */}
      {activeColumn && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="column-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            className="absolute inset-0 bg-slate-950/65 backdrop-blur-xs"
            onClick={() => setActiveColumn(null)}
          />
          <div className="relative z-10 w-full max-w-3xl max-h-[88vh] bg-white rounded-lg border border-slate-200 shadow-2xl flex flex-col overflow-hidden">
            {/* Header */}
            <div className="px-6 sm:px-9 py-6 border-b border-slate-200 flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-[13px] text-slate-500 mb-2">
                  <span className="font-semibold" style={{ color: 'var(--brand-accent)' }}>
                    {activeColumn.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{activeColumn.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeColumn.readTime}</span>
                </div>
                <h3
                  id="column-modal-title"
                  className="font-heading text-[21px] sm:text-[25px] font-semibold text-slate-900 leading-[1.38]"
                >
                  {activeColumn.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveColumn(null)}
                aria-label="칼럼 닫기"
                className="w-10 h-10 inline-flex items-center justify-center rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body Prose */}
            <div className="px-6 sm:px-9 py-8 overflow-y-auto">
              <p className="text-[15px] sm:text-[16px] font-medium leading-[1.75] text-slate-800 pb-6 mb-6 border-b border-slate-200">
                {activeColumn.summary}
              </p>

              <div className="space-y-5 text-[15px] sm:text-[16px] leading-[1.85] text-slate-700 max-w-[68ch]">
                {activeColumn.content.split(/\n\n+/).map((paragraph, index) => (
                  <p key={index} className="whitespace-pre-line">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 sm:px-9 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => handleCopyArticleLink(activeColumn)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium text-slate-700 border border-slate-300 bg-white rounded-md hover:bg-slate-100 cursor-pointer"
              >
                {copiedId === activeColumn.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>제목 및 링크가 복사되었습니다</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span>칼럼 공유 복사</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveColumn(null)}
                  className="px-4 py-2 text-[13px] font-medium text-slate-700 border border-slate-300 bg-white rounded-md hover:bg-slate-100 cursor-pointer"
                >
                  닫기
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveColumn(null);
                    onNavigateConsult();
                  }}
                  className="px-5 py-2 text-[13px] font-semibold text-white rounded-md hover:opacity-90 cursor-pointer"
                  style={{ backgroundColor: 'var(--brand-primary)' }}
                >
                  관련 사안 상담 신청
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
