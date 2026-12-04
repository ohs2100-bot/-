import React, { useEffect, useState } from 'react';
import { Lock, X } from 'lucide-react';
import { useCms } from '../../context/CmsContext';

interface AdminAuthModalProps {
  open: boolean;
  onClose: () => void;
  onAuthenticated: () => void;
}

export function AdminAuthModal({
  open,
  onClose,
  onAuthenticated,
}: AdminAuthModalProps) {
  const { data } = useCms();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) {
      setPassword('');
      setError('');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === data.adminPassword) {
      setError('');
      setPassword('');
      onAuthenticated();
    } else {
      setError('비밀번호가 일치하지 않습니다. 다시 확인해 주세요.');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-auth-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        className="absolute inset-0 bg-slate-950/65 backdrop-blur-xs"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-md bg-white border border-slate-200 rounded-lg shadow-2xl overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Lock className="w-4 h-4 text-slate-700" />
            <h2
              id="admin-auth-title"
              className="font-heading text-[18px] font-semibold text-slate-900"
            >
              통합 관리자 인증
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="창 닫기"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <p className="text-[14px] text-slate-600 leading-relaxed">
            승소사례·칼럼 발행, 상담 신청 관리, 사이트 디자인 및 SEO 설정을 편집하려면 관리자
            비밀번호를 입력해 주세요.
          </p>

          <div>
            <label
              htmlFor="admin-password-input"
              className="block text-[13px] font-semibold text-slate-800 mb-1.5"
            >
              관리자 비밀번호
            </label>
            <input
              id="admin-password-input"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError('');
              }}
              placeholder="비밀번호를 입력하세요"
              autoFocus
              className="w-full px-3.5 py-2.5 text-[14px] border border-slate-300 rounded-md focus:outline-none focus:border-slate-700"
            />
            <p className="mt-2 text-[12px] text-slate-500">
              초기 기본 비밀번호: <code className="font-mono text-slate-800">admin1234</code>{' '}
              (관리자 설정에서 변경 가능)
            </p>
          </div>

          {error && (
            <p
              role="alert"
              className="text-[13px] text-red-700 bg-red-50 border border-red-200 px-3.5 py-2 rounded-md"
            >
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-[13px] font-medium text-slate-700 border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 text-[13px] font-semibold text-white rounded-md hover:opacity-90 cursor-pointer"
              style={{ backgroundColor: 'var(--brand-primary)' }}
            >
              대시보드 진입
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
