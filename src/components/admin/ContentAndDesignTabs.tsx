import { Check, RotateCcw } from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import {
  DEFAULT_CMS_DATA,
  FONT_PRESETS,
  GENERATED_ASSETS,
  THEME_PRESETS,
} from '../../data/defaultCmsData';
import type { FontPresetId } from '../../types/cms';
import { ImageFieldEditor } from './ImageFieldEditor';

export function ContentEditorTab() {
  const { data, updateContent } = useCms();
  const { content } = data;

  const credentialsText = content.attorneyCredentials.join('\n');

  const handleCredentialsChange = (val: string) => {
    const lines = val.split('\n');
    updateContent({ attorneyCredentials: lines });
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-semibold text-slate-900">
            콘텐츠 및 이미지 실시간 편집
          </h2>
          <p className="text-[13px] text-slate-500 mt-0.5">
            아래 항목을 수정하면 별도 저장 버튼 없이 메인 웹사이트에 즉시 저장·반영됩니다.
          </p>
        </div>
        <span className="text-[12px] font-medium text-emerald-700 whitespace-nowrap">
          자동 저장 활성화됨
        </span>
      </div>

      {/* Section 1: Hero Content & Banner */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-5">
        <h3 className="text-[16px] font-semibold text-slate-900 pb-3 border-b border-slate-200">
          01. 히어로(메인 상단) 텍스트 및 배너 이미지
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
              브랜드명 (상단 로고 및 푸터)
            </label>
            <input
              type="text"
              value={content.brandName}
              onChange={(e) => updateContent({ brandName: e.target.value })}
              className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
              영문 서브 브랜드명
            </label>
            <input
              type="text"
              value={content.brandSubName}
              onChange={(e) => updateContent({ brandSubName: e.target.value })}
              className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md"
            />
          </div>
        </div>

        <div>
          <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
            상단 전문 인증 문구 (배지 텍스트)
          </label>
          <input
            type="text"
            value={content.heroBadge}
            onChange={(e) => updateContent({ heroBadge: e.target.value })}
            className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md"
          />
        </div>

        <div>
          <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
            히어로 핵심 헤드라인 (엔터로 줄바꿈 가능)
          </label>
          <textarea
            rows={3}
            value={content.heroHeadline}
            onChange={(e) => updateContent({ heroHeadline: e.target.value })}
            className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md leading-relaxed"
          />
        </div>

        <div>
          <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
            히어로 서브 카피
          </label>
          <textarea
            rows={3}
            value={content.heroSubcopy}
            onChange={(e) => updateContent({ heroSubcopy: e.target.value })}
            className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md leading-relaxed"
          />
        </div>

        <div className="pt-2 border-t border-slate-100">
          <ImageFieldEditor
            label="히어로 배경 배너 이미지"
            description="가로 비율(16:9)의 건축·도심 또는 사무실 이미지를 권장합니다."
            value={content.heroBannerImage}
            defaultValue={GENERATED_ASSETS.heroBanner}
            aspectClass="aspect-[16/9]"
            onChange={(val) => updateContent({ heroBannerImage: val })}
          />
        </div>
      </div>

      {/* Section 2: Attorney Profile */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-5">
        <h3 className="text-[16px] font-semibold text-slate-900 pb-3 border-b border-slate-200">
          02. 대표변호사 소개 및 프로필 사진
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
              변호사 성함
            </label>
            <input
              type="text"
              value={content.attorneyName}
              onChange={(e) => updateContent({ attorneyName: e.target.value })}
              className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
              직함 및 전문분야 표기
            </label>
            <input
              type="text"
              value={content.attorneyTitle}
              onChange={(e) => updateContent({ attorneyTitle: e.target.value })}
              className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md"
            />
          </div>
        </div>

        <div>
          <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
            인사말 헤드라인
          </label>
          <textarea
            rows={2}
            value={content.attorneyGreetingTitle}
            onChange={(e) => updateContent({ attorneyGreetingTitle: e.target.value })}
            className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md"
          />
        </div>

        <div>
          <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
            변호사 소개 본문 (빈 줄로 문단 구분)
          </label>
          <textarea
            rows={5}
            value={content.attorneyBio}
            onChange={(e) => updateContent({ attorneyBio: e.target.value })}
            className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md leading-relaxed"
          />
        </div>

        <div>
          <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
            주요 학력 및 약력 (한 줄에 한 항목씩 입력)
          </label>
          <textarea
            rows={6}
            value={credentialsText}
            onChange={(e) => handleCredentialsChange(e.target.value)}
            className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md leading-relaxed"
          />
        </div>

        <div className="pt-2 border-t border-slate-100">
          <ImageFieldEditor
            label="대표변호사 프로필 사진"
            description="세로 비율(3:4)의 인물 사진을 권장합니다."
            value={content.attorneyPortraitImage}
            defaultValue={GENERATED_ASSETS.attorneyPortrait}
            aspectClass="aspect-[3/4] max-w-[200px]"
            onChange={(val) => updateContent({ attorneyPortraitImage: val })}
          />
        </div>
      </div>

      {/* Section 3: Office Info */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-5">
        <h3 className="text-[16px] font-semibold text-slate-900 pb-3 border-b border-slate-200">
          03. 사무소 연락처 · 위치 · 상담실 이미지
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
              대표 전화번호
            </label>
            <input
              type="text"
              value={content.officePhone}
              onChange={(e) => updateContent({ officePhone: e.target.value })}
              className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md tabular-nums"
            />
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
              대표 이메일
            </label>
            <input
              type="email"
              value={content.officeEmail}
              onChange={(e) => updateContent({ officeEmail: e.target.value })}
              className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md"
            />
          </div>
        </div>

        <div>
          <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
            사무소 주소
          </label>
          <input
            type="text"
            value={content.officeAddress}
            onChange={(e) => updateContent({ officeAddress: e.target.value })}
            className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md"
          />
        </div>

        <div>
          <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
            지하철·주차 오시는 길 안내
          </label>
          <input
            type="text"
            value={content.officeDirections}
            onChange={(e) => updateContent({ officeDirections: e.target.value })}
            className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
              상담 가능 시간
            </label>
            <input
              type="text"
              value={content.officeHours}
              onChange={(e) => updateContent({ officeHours: e.target.value })}
              className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md"
            />
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">
              광고책임변호사 및 소속 표기
            </label>
            <input
              type="text"
              value={content.barRegInfo}
              onChange={(e) => updateContent({ barRegInfo: e.target.value })}
              className="w-full px-3 py-2 text-[13px] border border-slate-300 rounded-md"
            />
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100">
          <ImageFieldEditor
            label="서초 사무소 상담실 이미지"
            description="가로 비율(4:3)의 회의실·상담실 내부 사진을 권장합니다."
            value={content.officeInteriorImage}
            defaultValue={GENERATED_ASSETS.officeInterior}
            aspectClass="aspect-[4/3]"
            onChange={(val) => updateContent({ officeInteriorImage: val })}
          />
        </div>
      </div>
    </div>
  );
}

export function DesignThemeTab() {
  const { data, updateTheme } = useCms();
  const { theme } = data;

  const applyPreset = (preset: (typeof THEME_PRESETS)[number]) => {
    updateTheme({
      presetId: preset.id,
      primaryColor: preset.primaryColor,
      accentColor: preset.accentColor,
      backgroundColor: preset.backgroundColor,
    });
  };

  const resetDefaultTheme = () => {
    updateTheme(DEFAULT_CMS_DATA.theme);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-[20px] font-semibold text-slate-900">
            테마 · 색상 · 폰트 디자인 설정
          </h2>
          <p className="text-[13px] text-slate-500 mt-0.5">
            클릭 한 번으로 브랜드 컬러 팔레트와 서체 조합을 사이트 전체에 실시간 적용합니다.
          </p>
        </div>
        <button
          type="button"
          onClick={resetDefaultTheme}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[12px] font-medium text-slate-700 border border-slate-300 bg-white rounded-md hover:bg-slate-50 whitespace-nowrap self-start sm:self-auto cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>기본 테마로 복원</span>
        </button>
      </div>

      {/* Live Preview Banner */}
      <div
        className="rounded-lg overflow-hidden border border-slate-200"
        style={{ backgroundColor: theme.backgroundColor }}
      >
        <div
          className="p-6 sm:p-8 text-white"
          style={{ backgroundColor: theme.primaryColor }}
        >
          <p
            className="text-[12px] font-semibold tracking-wider mb-2"
            style={{ color: theme.accentColor }}
          >
            실시간 테마 미리보기
          </p>
          <h3 className="font-heading text-[22px] sm:text-[26px] font-semibold leading-snug mb-2">
            {data.content.brandName}
          </h3>
          <p className="text-[13px] text-white/80 max-w-xl mb-5">
            선택하신 메인 컬러, 포인트 컬러, 서체 조합이 헤더·히어로·버튼·푸터 전반에 즉시
            반영됩니다.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="px-4 py-2 text-[12px] font-semibold text-white rounded-md"
              style={{ backgroundColor: theme.accentColor }}
            >
              포인트 CTA 버튼 미리보기
            </span>
            <span className="px-4 py-2 text-[12px] font-medium text-white border border-white/30 rounded-md">
              서브 버튼 미리보기
            </span>
          </div>
        </div>
        <div className="px-6 py-4 flex items-center justify-between text-[12px] text-slate-600">
          <span>배경 캔버스 색상 미리보기 ({theme.backgroundColor})</span>
          <span className="font-mono uppercase tabular-nums">
            {theme.primaryColor} / {theme.accentColor}
          </span>
        </div>
      </div>

      {/* Preset Themes */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <h3 className="text-[16px] font-semibold text-slate-900">
          01. 원클릭 로펌 프리셋 테마
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {THEME_PRESETS.map((preset) => {
            const isSelected =
              theme.primaryColor.toLowerCase() === preset.primaryColor.toLowerCase() &&
              theme.accentColor.toLowerCase() === preset.accentColor.toLowerCase();
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset)}
                className={`p-4 rounded-lg border text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50'
                    : 'border-slate-200 bg-white hover:border-slate-400'
                }`}
              >
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-5 h-5 rounded border border-black/10"
                      style={{ backgroundColor: preset.primaryColor }}
                    />
                    <span
                      className="w-5 h-5 rounded border border-black/10"
                      style={{ backgroundColor: preset.accentColor }}
                    />
                    <span
                      className="w-5 h-5 rounded border border-black/10"
                      style={{ backgroundColor: preset.backgroundColor }}
                    />
                  </div>
                  {isSelected && (
                    <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-slate-900">
                      <Check className="w-3.5 h-3.5" />
                      적용됨
                    </span>
                  )}
                </div>
                <p className="text-[14px] font-semibold text-slate-900">{preset.name}</p>
                <p className="text-[12px] text-slate-500 mt-0.5">{preset.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Custom Color Pickers */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <h3 className="text-[16px] font-semibold text-slate-900">
          02. 색상 직접 지정 (컬러 피커)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[
            {
              key: 'primaryColor' as const,
              label: '메인 컬러 (Primary)',
              desc: '히어로, 주요 버튼, 푸터 배경',
              val: theme.primaryColor,
            },
            {
              key: 'accentColor' as const,
              label: '포인트 컬러 (Accent)',
              desc: '강조 CTA, 심볼, 섹션 라벨',
              val: theme.accentColor,
            },
            {
              key: 'backgroundColor' as const,
              label: '보조 배경색 (Canvas)',
              desc: '교차 섹션 배경 톤',
              val: theme.backgroundColor,
            },
          ].map((item) => (
            <div
              key={item.key}
              className="p-4 border border-slate-200 rounded-md space-y-2.5"
            >
              <div>
                <p className="text-[13px] font-semibold text-slate-900">{item.label}</p>
                <p className="text-[12px] text-slate-500">{item.desc}</p>
              </div>
              <div className="flex items-center gap-2.5">
                <input
                  type="color"
                  aria-label={item.label}
                  value={item.val}
                  onChange={(e) =>
                    updateTheme({ presetId: 'custom', [item.key]: e.target.value })
                  }
                  className="w-10 h-10 p-0.5 rounded border border-slate-300 cursor-pointer bg-white"
                />
                <input
                  type="text"
                  value={item.val}
                  onChange={(e) =>
                    updateTheme({ presetId: 'custom', [item.key]: e.target.value })
                  }
                  className="flex-1 px-2.5 py-2 text-[13px] font-mono uppercase border border-slate-300 rounded-md"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Typography / Font Combination */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <h3 className="text-[16px] font-semibold text-slate-900">
          03. 제목 / 본문 폰트 스타일 조합
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {FONT_PRESETS.map((fp) => {
            const selected = theme.fontPreset === fp.id;
            return (
              <button
                key={fp.id}
                type="button"
                onClick={() => updateTheme({ fontPreset: fp.id as FontPresetId })}
                className={`p-4 rounded-lg border text-left transition-colors cursor-pointer ${
                  selected
                    ? 'border-slate-900 bg-slate-50'
                    : 'border-slate-200 bg-white hover:border-slate-400'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[14px] font-semibold text-slate-900">{fp.name}</span>
                  {selected && <Check className="w-4 h-4 text-slate-900 shrink-0" />}
                </div>
                <p className="text-[12px] text-slate-500 mb-3">{fp.description}</p>
                <div className="pt-2.5 border-t border-slate-200/80 space-y-1">
                  <p
                    className="text-[16px] font-semibold text-slate-900"
                    style={{ fontFamily: fp.headingFont }}
                  >
                    가나다라 · 부동산 분쟁의 해답
                  </p>
                  <p
                    className="text-[12px] text-slate-600"
                    style={{ fontFamily: fp.bodyFont }}
                  >
                    보전처분부터 강제집행 회수까지 직접 수행합니다.
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
