import React, { useRef, useState } from 'react';
import { Download, RotateCcw, ShieldCheck, Upload } from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { GENERATED_ASSETS } from '../../data/defaultCmsData';
import { SocialChannelIcon } from '../SocialIcons';
import { ImageFieldEditor } from './ImageFieldEditor';

export function SeoAndSocialTab() {
  const {
    data,
    updateContent,
    updateSeo,
    updateSocial,
    updateAdminPassword,
    exportBackupJson,
    importBackupJson,
    resetAllData,
  } = useCms();

  const { seo, social } = data;
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [securityNotice, setSecurityNotice] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const importInputRef = useRef<HTMLInputElement | null>(null);

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.trim().length < 4) {
      setSecurityNotice('비밀번호는 최소 4자 이상 입력해 주세요.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setSecurityNotice('새 비밀번호와 확인 입력이 일치하지 않습니다.');
      return;
    }
    updateAdminPassword(newPassword);
    setNewPassword('');
    setConfirmPassword('');
    setSecurityNotice('관리자 비밀번호가 안전하게 변경되었습니다.');
  };

  const handleExport = () => {
    const json = exportBackupJson();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `oh-realestate-law-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setSecurityNotice('전체 사이트 설정 및 게시글 JSON 백업 파일이 다운로드되었습니다.');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const ok = importBackupJson(text);
      if (ok) {
        setSecurityNotice('백업 JSON 데이터를 성공적으로 복원했습니다.');
      } else {
        setSecurityNotice('유효하지 않은 백업 파일 형식입니다.');
      }
    } catch {
      setSecurityNotice('백업 파일을 읽는 중 오류가 발생했습니다.');
    } finally {
      if (importInputRef.current) importInputRef.current.value = '';
    }
  };

  const socialFields = [
    {
      key: 'naverBlogUrl' as const,
      label: '네이버 블로그 URL',
      placeholder: 'https://blog.naver.com/your_id',
    },
    {
      key: 'kakaoChannelUrl' as const,
      label: '카카오톡 채널 상담 URL',
      placeholder: 'https://pf.kakao.com/_example',
    },
    {
      key: 'naverTalkTalkUrl' as const,
      label: '네이버 톡톡 문의 URL',
      placeholder: 'https://talk.naver.com/your_id',
    },
    {
      key: 'youtubeUrl' as const,
      label: '유튜브 채널 URL',
      placeholder: 'https://www.youtube.com/@your_channel',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-[20px] font-semibold text-slate-900">
          SEO 검색엔진 최적화 및 SNS 연동
        </h2>
        <p className="text-[13px] text-slate-500 mt-0.5">
          메타 태그와 오픈그래프 정보를 수정하면 브라우저 &lt;head&gt; 영역이 즉시 갱신됩니다.
        </p>
      </div>

      {/* Section 1: SEO Settings + Search Engine Snippet Preview */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-5">
        <h3 className="text-[16px] font-semibold text-slate-900 pb-3 border-b border-slate-200">
          01. 메타 태그 및 검색엔진(SEO) 관리
        </h3>

        {/* Live Search Snippet Preview */}
        <div className="p-4 rounded-md bg-slate-50 border border-slate-200 space-y-1">
          <p className="text-[11px] font-semibold text-slate-500 mb-1.5">
            검색엔진(Google / Naver) 노출 미리보기
          </p>
          <p className="text-[12px] text-slate-600 truncate">
            {seo.canonicalUrl || 'https://lawhs5.netlify.app/'}
          </p>
          <p className="text-[17px] font-medium text-blue-800 leading-snug line-clamp-1">
            {seo.metaTitle || data.content.brandName}
          </p>
          <p className="text-[13px] text-slate-600 leading-relaxed line-clamp-2">
            {seo.metaDescription}
          </p>
        </div>

        <div>
          <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
            대표 도메인 URL (Canonical URL / og:url)
          </label>
          <input
            type="url"
            value={seo.canonicalUrl}
            onChange={(e) => updateSeo({ canonicalUrl: e.target.value })}
            placeholder="https://lawhs5.netlify.app/"
            className="w-full px-3 py-2 text-[13px] font-mono border border-slate-300 rounded-md"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-[12px] font-semibold text-slate-700">
              웹사이트 메타 타이틀 (&lt;title&gt; / og:title)
            </label>
            <span className="text-[11px] text-slate-500 tabular-nums">
              {seo.metaTitle.length}자 (권장 30~60자)
            </span>
          </div>
          <input
            type="text"
            value={seo.metaTitle}
            onChange={(e) => updateSeo({ metaTitle: e.target.value })}
            className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-[12px] font-semibold text-slate-700">
              메타 설명 (&lt;meta name=&quot;description&quot;&gt; / og:description)
            </label>
            <span className="text-[11px] text-slate-500 tabular-nums">
              {seo.metaDescription.length}자 (권장 80~160자)
            </span>
          </div>
          <textarea
            rows={3}
            value={seo.metaDescription}
            onChange={(e) => updateSeo({ metaDescription: e.target.value })}
            className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md leading-relaxed"
          />
        </div>

        <div>
          <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
            핵심 키워드 (쉼표로 구분)
          </label>
          <input
            type="text"
            value={seo.metaKeywords}
            onChange={(e) => updateSeo({ metaKeywords: e.target.value })}
            placeholder="오현석 변호사, 부동산전문변호사, 서초 부동산변호사, 전세보증금반환소송"
            className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md"
          />
        </div>

        {/* Google & Naver Webmaster Verification Tags */}
        <div className="pt-4 border-t border-slate-100 space-y-4">
          <div>
            <p className="text-[13px] font-semibold text-slate-900">
              구글 · 네이버 검색엔진 소유확인 메타 태그
            </p>
            <p className="text-[12px] text-slate-500 mt-0.5">
              구글 서치 콘솔 및 네이버 서치어드바이저에서 발급받은 인증 코드(또는 메타 태그 전체)를
              입력하면 페이지 &lt;head&gt;에 즉시 삽입됩니다.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[12px] font-semibold text-slate-700">
                  Google (google-site-verification)
                </label>
                <span
                  className={`text-[11px] font-medium ${
                    seo.googleSiteVerification.trim() ? 'text-emerald-700' : 'text-slate-400'
                  }`}
                >
                  {seo.googleSiteVerification.trim() ? '헤드 적용 중' : '미입력'}
                </span>
              </div>
              <input
                type="text"
                value={seo.googleSiteVerification}
                onChange={(e) => updateSeo({ googleSiteVerification: e.target.value })}
                placeholder="인증 코드 또는 <meta ...> 태그 붙여넣기"
                className="w-full px-3 py-2 text-[13px] font-mono border border-slate-300 rounded-md"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[12px] font-semibold text-slate-700">
                  Naver (naver-site-verification)
                </label>
                <span
                  className={`text-[11px] font-medium ${
                    seo.naverSiteVerification.trim() ? 'text-emerald-700' : 'text-slate-400'
                  }`}
                >
                  {seo.naverSiteVerification.trim() ? '헤드 적용 중' : '미입력'}
                </span>
              </div>
              <input
                type="text"
                value={seo.naverSiteVerification}
                onChange={(e) => updateSeo({ naverSiteVerification: e.target.value })}
                placeholder="인증 코드 또는 <meta ...> 태그 붙여넣기"
                className="w-full px-3 py-2 text-[13px] font-mono border border-slate-300 rounded-md"
              />
            </div>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100">
          <ImageFieldEditor
            label="오픈그래프(OG) 카카오톡·SNS 공유 대표 이미지"
            description="카카오톡이나 네이버 블로그에 사이트 링크를 공유할 때 표시되는 미리보기 이미지입니다."
            value={seo.ogImageUrl}
            defaultValue={GENERATED_ASSETS.ogDefault}
            aspectClass="aspect-[16/9]"
            onChange={(val) => updateSeo({ ogImageUrl: val })}
          />
        </div>
      </div>

      {/* Section 2: SNS Link Integration */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-5">
        <div className="pb-3 border-b border-slate-200">
          <h3 className="text-[16px] font-semibold text-slate-900">
            02. 소셜 미디어(SNS) 채널 연동
          </h3>
          <p className="text-[12px] text-slate-500 mt-1">
            URL을 입력하면 헤더·푸터·플로팅 퀵 버튼에 아이콘이 자동 활성화되며, 비워두면 화면에서
            자동으로 숨겨집니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {socialFields.map((field) => {
            const val = social[field.key];
            const active = val.trim().length > 0;
            return (
              <div
                key={field.key}
                className="p-4 border border-slate-200 rounded-md space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[13px] font-semibold text-slate-900">
                    <SocialChannelIcon channelKey={field.key} className="w-4 h-4 text-slate-700" />
                    <span>{field.label}</span>
                  </div>
                  <span
                    className={`text-[11px] font-semibold ${
                      active ? 'text-emerald-700' : 'text-slate-400'
                    }`}
                  >
                    {active ? '노출 중' : '비활성화'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="url"
                    value={val}
                    onChange={(e) => updateSocial({ [field.key]: e.target.value })}
                    placeholder={field.placeholder}
                    className="flex-1 px-3 py-2 text-[13px] border border-slate-300 rounded-md"
                  />
                  {active && (
                    <button
                      type="button"
                      onClick={() => updateSocial({ [field.key]: '' })}
                      className="px-2.5 py-2 text-[12px] text-slate-600 border border-slate-200 rounded-md hover:bg-slate-50 whitespace-nowrap cursor-pointer"
                    >
                      해제
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section 2.5: Formspree Consultation Data Collection */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200">
          <div>
            <h3 className="text-[16px] font-semibold text-slate-900">
              03. 외부 상담 데이터 수집 연동 (Formspree)
            </h3>
            <p className="text-[12px] text-slate-500 mt-1">
              방문자가 온라인 상담 신청 폼을 제출하면 아래 Formspree 엔드포인트로 즉시 전송되며,
              동시에 관리자 대시보드에도 기록됩니다.
            </p>
          </div>
          <span
            className={`text-[12px] font-semibold whitespace-nowrap ${
              data.content.formspreeEndpoint.trim() ? 'text-emerald-700' : 'text-slate-400'
            }`}
          >
            {data.content.formspreeEndpoint.trim() ? '연동 활성화' : '로컬 저장 전용'}
          </span>
        </div>

        <div>
          <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
            Formspree 엔드포인트 URL
          </label>
          <input
            type="url"
            value={data.content.formspreeEndpoint}
            onChange={(e) => updateContent({ formspreeEndpoint: e.target.value })}
            placeholder="https://formspree.io/f/xoewalgo"
            className="w-full px-3 py-2 text-[13px] font-mono border border-slate-300 rounded-md"
          />
        </div>
      </div>

      {/* Section 3: Admin Security & JSON Data Portability (Firebase/Supabase Ready) */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-6">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-200">
          <ShieldCheck className="w-4 h-4 text-slate-700" />
          <h3 className="text-[16px] font-semibold text-slate-900">
            04. 관리자 보안 및 데이터 백업 / 초기화
          </h3>
        </div>

        {securityNotice && (
          <p
            role="status"
            className="text-[13px] font-medium text-slate-800 bg-slate-100 border border-slate-200 px-4 py-2.5 rounded-md"
          >
            {securityNotice}
          </p>
        )}

        <form onSubmit={handleChangePassword} className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
          <div>
            <label className="block text-[12px] font-semibold text-slate-700 mb-1">
              새 관리자 비밀번호
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="4자 이상 입력"
              className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-slate-700 mb-1">
              새 비밀번호 확인
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="다시 한 번 입력"
              className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 text-[13px] font-semibold text-white rounded-md hover:opacity-90 cursor-pointer"
            style={{ backgroundColor: 'var(--brand-primary)' }}
          >
            비밀번호 변경
          </button>
        </form>

        <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[12px] font-semibold text-slate-700 border border-slate-300 bg-white rounded-md hover:bg-slate-50 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>JSON 데이터 백업</span>
            </button>

            <input
              ref={importInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportFile}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[12px] font-semibold text-slate-700 border border-slate-300 bg-white rounded-md hover:bg-slate-50 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>JSON 백업 복원</span>
            </button>
          </div>

          {confirmReset ? (
            <div className="flex items-center gap-2">
              <span className="text-[12px] text-red-700 font-medium">
                모든 편집 내용이 초기 샘플로 되돌아갑니다.
              </span>
              <button
                type="button"
                onClick={() => {
                  resetAllData();
                  setConfirmReset(false);
                  setSecurityNotice('초기 샘플 콘텐츠 및 기본 디자인으로 복원되었습니다.');
                }}
                className="px-3 py-1.5 text-[12px] font-semibold bg-red-600 text-white rounded-md hover:bg-red-700 cursor-pointer"
              >
                초기화 실행
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1.5 text-[12px] text-slate-600 border border-slate-300 rounded-md cursor-pointer"
              >
                취소
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[12px] font-medium text-red-700 border border-red-200 bg-white rounded-md hover:bg-red-50 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>초기 샘플 데이터 복원</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
