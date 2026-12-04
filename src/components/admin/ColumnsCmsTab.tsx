import React, { useState } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import type { ColumnCategory, LegalColumn } from '../../types/cms';

const CATEGORIES: ColumnCategory[] = ['판례 평석', '실무 가이드', '자주 묻는 질문'];

interface ColumnFormState {
  category: ColumnCategory;
  title: string;
  publishedDate: string;
  readTime: string;
  summary: string;
  content: string;
}

function getTodayFormatted(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}.${m}.${day}`;
}

export function ColumnsCmsTab() {
  const { data, addColumn, updateColumn, deleteColumn } = useCms();
  const [filterCat, setFilterCat] = useState<'전체' | ColumnCategory>('전체');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showEditor, setShowEditor] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [toast, setToast] = useState('');

  const [form, setForm] = useState<ColumnFormState>({
    category: '실무 가이드',
    title: '',
    publishedDate: getTodayFormatted(),
    readTime: '4분 읽기',
    summary: '',
    content: '',
  });

  const visibleColumns =
    filterCat === '전체'
      ? data.columns
      : data.columns.filter((c) => c.category === filterCat);

  const showNotice = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const openNew = () => {
    setEditingId(null);
    setForm({
      category: '실무 가이드',
      title: '',
      publishedDate: getTodayFormatted(),
      readTime: '4분 읽기',
      summary: '',
      content: '',
    });
    setShowEditor(true);
  };

  const openEdit = (col: LegalColumn) => {
    setEditingId(col.id);
    setForm({
      category: col.category,
      title: col.title,
      publishedDate: col.publishedDate,
      readTime: col.readTime,
      summary: col.summary,
      content: col.content,
    });
    setShowEditor(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) return;

    const payload = {
      category: form.category,
      title: form.title.trim(),
      publishedDate: form.publishedDate.trim() || getTodayFormatted(),
      readTime: form.readTime.trim() || '3분 읽기',
      summary: form.summary.trim() || form.content.trim().slice(0, 110),
      content: form.content.trim(),
    };

    if (editingId) {
      updateColumn(editingId, payload);
      showNotice('법률 칼럼이 수정되어 게시판에 즉시 반영되었습니다.');
    } else {
      addColumn(payload);
      showNotice('새 법률 칼럼이 발행되어 게시판에 즉시 반영되었습니다.');
    }
    setShowEditor(false);
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    deleteColumn(id);
    setConfirmDeleteId(null);
    showNotice('선택한 법률 칼럼이 삭제되었습니다.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-[20px] font-semibold text-slate-900">법률 칼럼 관리</h2>
          <p className="text-[13px] text-slate-500 mt-0.5">
            판례 평석, 실무 가이드, 자주 묻는 질문 아티클을 작성·수정·삭제합니다.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-[13px] font-semibold text-white rounded-md hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer"
          style={{ backgroundColor: 'var(--brand-primary)' }}
        >
          <Plus className="w-4 h-4" />
          <span>새 법률 칼럼 작성</span>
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

      {showEditor && (
        <form
          onSubmit={handleSave}
          className="bg-white border border-slate-200 rounded-lg p-6 space-y-5"
        >
          <div className="flex items-center justify-between pb-4 border-b border-slate-200">
            <h3 className="text-[16px] font-semibold text-slate-900">
              {editingId ? '법률 칼럼 수정' : '새 법률 칼럼 작성'}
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
                분류 *
              </label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm((f) => ({ ...f, category: e.target.value as ColumnCategory }))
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
                작성일
              </label>
              <input
                type="text"
                value={form.publishedDate}
                onChange={(e) => setForm((f) => ({ ...f, publishedDate: e.target.value }))}
                className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md tabular-nums"
              />
            </div>
            <div>
              <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
                예상 읽기 시간
              </label>
              <input
                type="text"
                value={form.readTime}
                onChange={(e) => setForm((f) => ({ ...f, readTime: e.target.value }))}
                placeholder="예: 4분 읽기"
                className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md"
              />
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
              칼럼 제목 *
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="의뢰인이 직관적으로 이해할 수 있는 명확한 제목을 입력하세요"
              className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md"
            />
          </div>

          <div>
            <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
              요약문 (목록 카드 및 상단 리드문) *
            </label>
            <textarea
              rows={2}
              required
              value={form.summary}
              onChange={(e) => setForm((f) => ({ ...f, summary: e.target.value }))}
              placeholder="칼럼의 핵심 요지를 2~3문장으로 요약해 주세요."
              className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md leading-relaxed"
            />
          </div>

          <div>
            <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
              본문 내용 (빈 줄로 문단 구분) *
            </label>
            <textarea
              rows={9}
              required
              value={form.content}
              onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
              placeholder="본문을 작성해 주세요. 엔터를 두 번 입력하면 문단이 깔끔하게 구분됩니다."
              className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md leading-relaxed"
            />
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
              {editingId ? '칼럼 수정 저장' : '칼럼 발행하기'}
            </button>
          </div>
        </form>
      )}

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
            총 {visibleColumns.length}편
          </span>
        </div>

        {visibleColumns.length === 0 ? (
          <div className="p-10 text-center text-[14px] text-slate-500">
            등록된 법률 칼럼이 없습니다.
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {visibleColumns.map((col) => (
              <div
                key={col.id}
                className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2 text-[12px] text-slate-500">
                    <span className="font-semibold text-slate-800">{col.category}</span>
                    <span>·</span>
                    <span className="tabular-nums">{col.publishedDate}</span>
                    <span>·</span>
                    <span>{col.readTime}</span>
                  </div>
                  <p className="text-[14px] font-semibold text-slate-900 truncate">{col.title}</p>
                  <p className="text-[12px] text-slate-600 line-clamp-1">{col.summary}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => openEdit(col)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-[12px] font-medium text-slate-700 border border-slate-300 bg-white rounded-md hover:bg-slate-100 cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>수정</span>
                  </button>
                  {confirmDeleteId === col.id ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleDelete(col.id)}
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
                      onClick={() => setConfirmDeleteId(col.id)}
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
