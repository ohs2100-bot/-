import React, { useState } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import type { CaseCategory, SuccessCase } from '../../types/cms';

const CATEGORIES: CaseCategory[] = ['임대차·명도', '매매·계약', '강제집행·경매'];

interface CaseFormState {
  category: CaseCategory;
  title: string;
  resultHighlight: string;
  caseNumber: string;
  decisionDate: string;
  overview: string;
  keyIssues: string;
  attorneyStrategy: string;
  verdictResult: string;
}

const EMPTY_FORM: CaseFormState = {
  category: '임대차·명도',
  title: '',
  resultHighlight: '',
  caseNumber: '',
  decisionDate: new Date().toISOString().slice(0, 7).replace('-', '.'),
  overview: '',
  keyIssues: '',
  attorneyStrategy: '',
  verdictResult: '',
};

export function CasesCmsTab() {
  const { data, addCase, updateCase, deleteCase } = useCms();
  const [filterCat, setFilterCat] = useState<'전체' | CaseCategory>('전체');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showEditor, setShowEditor] = useState(false);
  const [form, setForm] = useState<CaseFormState>(EMPTY_FORM);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [toast, setToast] = useState('');

  const visibleCases =
    filterCat === '전체'
      ? data.cases
      : data.cases.filter((c) => c.category === filterCat);

  const showNotice = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const openNew = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      decisionDate: new Date().toISOString().slice(0, 7).replace('-', '.'),
    });
    setShowEditor(true);
  };

  const openEdit = (item: SuccessCase) => {
    setEditingId(item.id);
    setForm({
      category: item.category,
      title: item.title,
      resultHighlight: item.resultHighlight,
      caseNumber: item.caseNumber || '',
      decisionDate: item.decisionDate,
      overview: item.overview,
      keyIssues: item.keyIssues,
      attorneyStrategy: item.attorneyStrategy,
      verdictResult: item.verdictResult,
    });
    setShowEditor(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.overview.trim()) return;

    const payload = {
      category: form.category,
      title: form.title.trim(),
      resultHighlight: form.resultHighlight.trim() || '승소 판결 및 청구 인용',
      caseNumber: form.caseNumber.trim() || undefined,
      decisionDate: form.decisionDate.trim() || '2026.03',
      overview: form.overview.trim(),
      keyIssues: form.keyIssues.trim(),
      attorneyStrategy: form.attorneyStrategy.trim(),
      verdictResult: form.verdictResult.trim(),
    };

    if (editingId) {
      updateCase(editingId, payload);
      showNotice('승소사례가 수정되어 메인 화면에 즉시 반영되었습니다.');
    } else {
      addCase(payload);
      showNotice('새 승소사례가 발행되어 메인 화면에 즉시 반영되었습니다.');
    }
    setShowEditor(false);
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    deleteCase(id);
    setConfirmDeleteId(null);
    showNotice('선택한 승소사례가 삭제되었습니다.');
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-[20px] font-semibold text-slate-900">승소사례 관리</h2>
          <p className="text-[13px] text-slate-500 mt-0.5">
            등록·수정한 승소사례는 방문자 페이지 아카이브에 실시간 반영됩니다.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-[13px] font-semibold text-white rounded-md hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer"
          style={{ backgroundColor: 'var(--brand-primary)' }}
        >
          <Plus className="w-4 h-4" />
          <span>새 승소사례 발행</span>
        </button>
      </div>

      {toast && (
        <div
          role="status"
          className="px-4 py-2.5 text-[13px] font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-md"
        >
          {toast}
        </div>
      )}

      {/* Editor Panel */}
      {showEditor && (
        <form
          onSubmit={handleSave}
          className="bg-white border border-slate-200 rounded-lg p-6 space-y-5"
        >
          <div className="flex items-center justify-between pb-4 border-b border-slate-200">
            <h3 className="text-[16px] font-semibold text-slate-900">
              {editingId ? '승소사례 수정' : '새 승소사례 작성'}
            </h3>
            <button
              type="button"
              onClick={() => setShowEditor(false)}
              className="p-1.5 text-slate-500 hover:text-slate-900 rounded cursor-pointer"
              aria-label="에디터 닫기"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
                분쟁 분야 *
              </label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm((f) => ({ ...f, category: e.target.value as CaseCategory }))
                }
                className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md bg-white"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
                판결 시기 (예: 2026.03)
              </label>
              <input
                type="text"
                value={form.decisionDate}
                onChange={(e) => setForm((f) => ({ ...f, decisionDate: e.target.value }))}
                className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md tabular-nums"
              />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
                사건번호 (선택)
              </label>
              <input
                type="text"
                value={form.caseNumber}
                onChange={(e) => setForm((f) => ({ ...f, caseNumber: e.target.value }))}
                placeholder="예: 서울중앙지방법원 2026가합 제000호"
                className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
                사건명 (제목) *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                placeholder="예: 서초구 아파트 전세보증금 전액 반환 및 지연이자 인용"
                className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
                핵심 승소 결과 요약 (한 줄) *
              </label>
              <input
                type="text"
                required
                value={form.resultHighlight}
                onChange={(e) => setForm((f) => ({ ...f, resultHighlight: e.target.value }))}
                placeholder="예: 보증금 8.5억 전액 회수 · 지연이자 인용"
                className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
                01. 사건 개요 *
              </label>
              <textarea
                rows={4}
                required
                value={form.overview}
                onChange={(e) => setForm((f) => ({ ...f, overview: e.target.value }))}
                placeholder="의뢰인이 직면했던 분쟁 상황과 배경을 작성하세요."
                className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md leading-relaxed"
              />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
                02. 핵심 쟁점 *
              </label>
              <textarea
                rows={4}
                required
                value={form.keyIssues}
                onChange={(e) => setForm((f) => ({ ...f, keyIssues: e.target.value }))}
                placeholder="재판 및 협상 과정에서 다뤄진 핵심 법리적 쟁점을 작성하세요."
                className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md leading-relaxed"
              />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
                03. 변호사의 조력 *
              </label>
              <textarea
                rows={4}
                required
                value={form.attorneyStrategy}
                onChange={(e) => setForm((f) => ({ ...f, attorneyStrategy: e.target.value }))}
                placeholder="보전처분, 증거 수집, 법리 주장 등 실제 수행 내역을 작성하세요."
                className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md leading-relaxed"
              />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
                04. 판결 결과 *
              </label>
              <textarea
                rows={4}
                required
                value={form.verdictResult}
                onChange={(e) => setForm((f) => ({ ...f, verdictResult: e.target.value }))}
                placeholder="최종 선고 결과 및 실제 강제집행·회수 성과를 작성하세요."
                className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md leading-relaxed"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setShowEditor(false)}
              className="px-4 py-2 text-[13px] font-medium text-slate-700 border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-[13px] font-semibold text-white rounded-md hover:opacity-90 cursor-pointer"
              style={{ backgroundColor: 'var(--brand-primary)' }}
            >
              {editingId ? '수정 내용 저장' : '승소사례 발행하기'}
            </button>
          </div>
        </form>
      )}

      {/* Filter & Table */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            {(['전체', ...CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilterCat(cat)}
                className={`px-3 py-1.5 text-[12px] font-medium rounded-md cursor-pointer ${
                  filterCat === cat
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="text-[12px] text-slate-500 tabular-nums">
            총 {visibleCases.length}건
          </span>
        </div>

        {visibleCases.length === 0 ? (
          <div className="p-10 text-center text-[14px] text-slate-500">
            등록된 승소사례가 없습니다. 상단의 [새 승소사례 발행] 버튼으로 추가해 보세요.
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {visibleCases.map((item) => (
              <div
                key={item.id}
                className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2 text-[12px] text-slate-500">
                    <span className="font-semibold text-slate-800">{item.category}</span>
                    <span>·</span>
                    <span className="tabular-nums">{item.decisionDate}</span>
                    {item.caseNumber && (
                      <>
                        <span>·</span>
                        <span className="truncate">{item.caseNumber}</span>
                      </>
                    )}
                  </div>
                  <p className="text-[14px] font-semibold text-slate-900 truncate">
                    {item.title}
                  </p>
                  <p className="text-[12px] text-slate-600">{item.resultHighlight}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => openEdit(item)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-[12px] font-medium text-slate-700 border border-slate-300 bg-white rounded-md hover:bg-slate-100 cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>수정</span>
                  </button>
                  {confirmDeleteId === item.id ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        className="px-2.5 py-1.5 text-[12px] font-semibold text-white bg-red-600 rounded-md hover:bg-red-700 cursor-pointer"
                      >
                        삭제 확인
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="px-2.5 py-1.5 text-[12px] text-slate-600 border border-slate-300 rounded-md cursor-pointer"
                      >
                        취소
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(item.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-[12px] font-medium text-red-700 border border-red-200 bg-white rounded-md hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>삭제</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
