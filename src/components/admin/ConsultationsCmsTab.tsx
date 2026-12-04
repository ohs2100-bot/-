import { useMemo, useState } from 'react';
import { CheckCircle2, Clock, Search, Trash2, X } from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import type { ConsultationRequest, ConsultationStatus } from '../../types/cms';

function formatTimestamp(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${y}.${m}.${day} ${hh}:${mm}`;
}

export function ConsultationsCmsTab() {
  const { data, updateConsultationStatus, deleteConsultation } = useCms();
  const [statusFilter, setStatusFilter] = useState<'전체' | ConsultationStatus>('전체');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.consultations.filter((item) => {
      if (statusFilter !== '전체' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.clientName.toLowerCase().includes(q) ||
        item.phone.includes(q) ||
        item.caseType.toLowerCase().includes(q) ||
        item.details.toLowerCase().includes(q)
      );
    });
  }, [data.consultations, statusFilter, query]);

  const selectedItem: ConsultationRequest | null =
    data.consultations.find((c) => c.id === selectedId) ?? null;

  const pendingCount = data.consultations.filter((c) => c.status === '상담 대기').length;

  const toggleStatus = (item: ConsultationRequest) => {
    const next: ConsultationStatus =
      item.status === '상담 대기' ? '상담 완료' : '상담 대기';
    updateConsultationStatus(item.id, next);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-[20px] font-semibold text-slate-900">상담 신청 내역 관리</h2>
          <p className="text-[13px] text-slate-500 mt-0.5 tabular-nums">
            웹사이트를 통해 접수된 온라인 사전 진단 내역입니다 (대기 {pendingCount}건 / 전체{' '}
            {data.consultations.length}건).
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="성함, 연락처, 내용 검색"
            className="w-full pl-9 pr-3 py-2 text-[13px] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-slate-600"
          />
        </div>
      </div>

      {/* Filter Bar + Table */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-1.5">
            {(['전체', '상담 대기', '상담 완료'] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 text-[12px] font-medium rounded-md cursor-pointer ${
                  statusFilter === status
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
          <span className="text-[12px] text-slate-500 tabular-nums">
            표시 {filtered.length}건
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="p-10 text-center text-[14px] text-slate-500">
            해당 조건의 상담 신청 내역이 없습니다.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[12px] font-semibold text-slate-600">
                  <th className="py-3 px-4 whitespace-nowrap">접수일시</th>
                  <th className="py-3 px-4 whitespace-nowrap">상태</th>
                  <th className="py-3 px-4 whitespace-nowrap">성함</th>
                  <th className="py-3 px-4 whitespace-nowrap">연락처</th>
                  <th className="py-3 px-4 whitespace-nowrap">사건유형 / 소가</th>
                  <th className="py-3 px-4">문의 요약</th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">관리</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-[13px]">
                {filtered.map((item) => (
                  <tr
                    key={item.id}
                    className={`hover:bg-slate-50/90 transition-colors ${
                      selectedId === item.id ? 'bg-slate-50' : ''
                    }`}
                  >
                    <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap tabular-nums">
                      {formatTimestamp(item.createdAt)}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1.5 text-[12px] font-semibold ${
                          item.status === '상담 대기'
                            ? 'text-amber-700'
                            : 'text-emerald-700'
                        }`}
                      >
                        {item.status === '상담 대기' ? (
                          <Clock className="w-3.5 h-3.5 shrink-0" />
                        ) : (
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        )}
                        <span>{item.status}</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-900 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        className="hover:underline cursor-pointer"
                      >
                        {item.clientName}
                      </button>
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 whitespace-nowrap tabular-nums">
                      {item.phone}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="text-slate-900 font-medium">{item.caseType}</span>
                      <span className="text-slate-400 mx-1.5">/</span>
                      <span className="text-slate-600">{item.disputeAmount}</span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 max-w-xs">
                      <button
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        className="text-left line-clamp-1 hover:text-slate-900 cursor-pointer"
                      >
                        {item.details}
                      </button>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => toggleStatus(item)}
                          className="px-2.5 py-1 text-[12px] font-medium border border-slate-300 bg-white text-slate-700 rounded hover:bg-slate-100 cursor-pointer"
                        >
                          {item.status === '상담 대기' ? '완료 처리' : '대기로 변경'}
                        </button>
                        {confirmDeleteId === item.id ? (
                          <button
                            type="button"
                            onClick={() => {
                              deleteConsultation(item.id);
                              setConfirmDeleteId(null);
                              if (selectedId === item.id) setSelectedId(null);
                            }}
                            className="px-2.5 py-1 text-[12px] font-semibold bg-red-600 text-white rounded hover:bg-red-700 cursor-pointer"
                          >
                            확인
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(item.id)}
                            aria-label="상담 내역 삭제"
                            className="p-1.5 text-slate-400 hover:text-red-600 rounded hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Selected Consultation Inspector */}
      {selectedItem && (
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <p className="text-[12px] text-slate-500 tabular-nums mb-1">
                접수일시: {formatTimestamp(selectedItem.createdAt)} · {selectedItem.caseType} ·{' '}
                {selectedItem.disputeAmount}
              </p>
              <h3 className="text-[17px] font-semibold text-slate-900">
                {selectedItem.clientName} 의뢰인 ({selectedItem.phone})
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="p-1.5 text-slate-500 hover:text-slate-900 rounded cursor-pointer"
              aria-label="상세 닫기"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="text-[14px] leading-[1.8] text-slate-700 whitespace-pre-line bg-slate-50 p-4 rounded-md border border-slate-200">
            {selectedItem.details}
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-[13px] font-medium text-slate-600">
              현재 상태:{' '}
              <strong
                className={
                  selectedItem.status === '상담 대기' ? 'text-amber-700' : 'text-emerald-700'
                }
              >
                {selectedItem.status}
              </strong>
            </span>
            <button
              type="button"
              onClick={() => toggleStatus(selectedItem)}
              className="px-4 py-2 text-[13px] font-semibold text-white rounded-md hover:opacity-90 cursor-pointer"
              style={{ backgroundColor: 'var(--brand-primary)' }}
            >
              {selectedItem.status === '상담 대기'
                ? '상담 완료 상태로 전환'
                : '상담 대기 상태로 되돌리기'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
