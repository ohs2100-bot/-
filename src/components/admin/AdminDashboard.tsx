import { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  FileText,
  Globe,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Palette,
  Scale,
  X,
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { BrandMark } from '../BrandMark';
import { getActiveSocialChannels } from '../SocialIcons';
import { CasesCmsTab } from './CasesCmsTab';
import { ColumnsCmsTab } from './ColumnsCmsTab';
import { ConsultationsCmsTab } from './ConsultationsCmsTab';
import { ContentEditorTab, DesignThemeTab } from './ContentAndDesignTabs';
import { SeoAndSocialTab } from './SeoAndSocialTab';

type AdminTabId =
  | 'overview'
  | 'consultations'
  | 'cases'
  | 'columns'
  | 'content'
  | 'design'
  | 'seo';

interface AdminDashboardProps {
  onClose: () => void;
  onLogout: () => void;
}

const NAV_ITEMS: Array<{
  id: AdminTabId;
  label: string;
  icon: typeof LayoutDashboard;
}> = [
  { id: 'overview', label: '대시보드 개요', icon: LayoutDashboard },
  { id: 'consultations', label: '상담 신청 관리', icon: Inbox },
  { id: 'cases', label: '승소사례 관리', icon: Scale },
  { id: 'columns', label: '법률 칼럼 관리', icon: BookOpen },
  { id: 'content', label: '콘텐츠·이미지 편집', icon: FileText },
  { id: 'design', label: '테마·색상·폰트', icon: Palette },
  { id: 'seo', label: 'SEO 및 SNS 연동', icon: Globe },
];

export function AdminDashboard({ onClose, onLogout }: AdminDashboardProps) {
  const { data } = useCms();
  const [activeTab, setActiveTab] = useState<AdminTabId>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const pendingConsults = data.consultations.filter((c) => c.status === '상담 대기').length;
  const activeSocialCount = getActiveSocialChannels(data.social).length;
  const currentTabLabel =
    NAV_ITEMS.find((item) => item.id === activeTab)?.label ?? '대시보드 개요';

  const selectTab = (id: AdminTabId) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-50 text-slate-900 flex flex-col lg:flex-row overflow-hidden">
      {/* Desktop Left Sidebar (256px) */}
      <aside className="hidden lg:flex w-64 shrink-0 bg-white border-r border-slate-200 flex-col justify-between">
        <div>
          <div className="h-16 px-5 border-b border-slate-200 flex items-center gap-2.5">
            <BrandMark
              className="w-6 h-6 shrink-0"
              strokeColor="var(--brand-primary)"
              accentColor="var(--brand-accent)"
            />
            <div className="min-w-0">
              <p className="text-[14px] font-semibold text-slate-900 truncate">
                통합 관리자 CMS
              </p>
              <p className="text-[11px] text-slate-500 truncate">{data.content.brandName}</p>
            </div>
          </div>

          <nav aria-label="관리자 메뉴" className="p-3 space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectTab(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-md text-[13px] font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
                  }`}
                  style={isActive ? { backgroundColor: 'var(--brand-primary)' } : undefined}
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.id === 'consultations' && pendingConsults > 0 && (
                    <span
                      className={`text-[11px] font-semibold tabular-nums ${
                        isActive ? 'text-white/90' : 'text-amber-700'
                      }`}
                    >
                      {pendingConsults}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-3 border-t border-slate-200 space-y-1.5">
          <button
            type="button"
            onClick={onClose}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 text-[13px] font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200/80 rounded-md cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>방문자 화면 보기</span>
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-[12px] font-medium text-slate-500 hover:text-red-700 hover:bg-red-50 rounded-md cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>관리자 로그아웃</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 w-64 max-w-[82vw] bg-white h-full flex flex-col justify-between shadow-xl">
            <div>
              <div className="h-14 px-4 border-b border-slate-200 flex items-center justify-between">
                <span className="text-[14px] font-semibold text-slate-900">통합 관리자 CMS</span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-slate-500 cursor-pointer"
                  aria-label="메뉴 닫기"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="p-3 space-y-1">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectTab(item.id)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-md text-[13px] font-medium cursor-pointer ${
                        isActive ? 'text-white' : 'text-slate-700 hover:bg-slate-100'
                      }`}
                      style={isActive ? { backgroundColor: 'var(--brand-primary)' } : undefined}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{item.label}</span>
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>
            <div className="p-3 border-t border-slate-200 space-y-2">
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 text-[13px] font-semibold bg-slate-100 rounded-md cursor-pointer"
              >
                방문자 화면 보기
              </button>
              <button
                type="button"
                onClick={onLogout}
                className="w-full py-2 text-[12px] text-slate-500 hover:text-red-700 cursor-pointer"
              >
                로그아웃
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Breadcrumb Bar */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="관리자 메뉴 열기"
              className="lg:hidden w-10 h-10 inline-flex items-center justify-center rounded-md text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-[13px] text-slate-500 truncate">
              <span className="hidden sm:inline">관리자 콘솔</span>
              <span className="hidden sm:inline" aria-hidden="true">
                /
              </span>
              <span className="font-semibold text-slate-900 truncate">{currentTabLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[12px] sm:text-[13px] font-semibold text-white rounded-md hover:opacity-90 whitespace-nowrap cursor-pointer"
              style={{ backgroundColor: 'var(--brand-primary)' }}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>실제 화면 확인</span>
            </button>
          </div>
        </header>

        {/* Scrollable Viewport */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-5xl mx-auto">
            {activeTab === 'overview' && (
              <div className="space-y-7">
                <div>
                  <h1 className="text-[22px] font-semibold text-slate-900">운영 현황 요약</h1>
                  <p className="text-[13px] text-slate-500 mt-0.5">
                    모든 변경 사항은 브라우저 LocalStorage에 즉시 저장되며, 추후 Firebase 또는
                    Supabase 데이터 계층으로 바로 전환할 수 있습니다.
                  </p>
                </div>

                {/* 4 Clean Single-Elevation Stat Blocks */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <button
                    type="button"
                    onClick={() => selectTab('consultations')}
                    className="bg-white border border-slate-200 rounded-lg p-5 text-left hover:border-slate-400 transition-colors cursor-pointer"
                  >
                    <p className="text-[12px] text-slate-500 mb-2">상담 대기 건수</p>
                    <p className="text-[28px] font-semibold text-slate-900 tabular-nums leading-none">
                      {pendingConsults}
                      <span className="text-[13px] font-normal text-slate-500 ml-1">
                        / {data.consultations.length}건
                      </span>
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => selectTab('cases')}
                    className="bg-white border border-slate-200 rounded-lg p-5 text-left hover:border-slate-400 transition-colors cursor-pointer"
                  >
                    <p className="text-[12px] text-slate-500 mb-2">발행된 승소사례</p>
                    <p className="text-[28px] font-semibold text-slate-900 tabular-nums leading-none">
                      {data.cases.length}
                      <span className="text-[13px] font-normal text-slate-500 ml-1">건</span>
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => selectTab('columns')}
                    className="bg-white border border-slate-200 rounded-lg p-5 text-left hover:border-slate-400 transition-colors cursor-pointer"
                  >
                    <p className="text-[12px] text-slate-500 mb-2">법률 칼럼 아티클</p>
                    <p className="text-[28px] font-semibold text-slate-900 tabular-nums leading-none">
                      {data.columns.length}
                      <span className="text-[13px] font-normal text-slate-500 ml-1">편</span>
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => selectTab('seo')}
                    className="bg-white border border-slate-200 rounded-lg p-5 text-left hover:border-slate-400 transition-colors cursor-pointer"
                  >
                    <p className="text-[12px] text-slate-500 mb-2">연동된 SNS 채널</p>
                    <p className="text-[28px] font-semibold text-slate-900 tabular-nums leading-none">
                      {activeSocialCount}
                      <span className="text-[13px] font-normal text-slate-500 ml-1">/ 4개</span>
                    </p>
                  </button>
                </div>

                {/* Recent Consultations Quick Panel */}
                <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                  <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                    <h2 className="text-[15px] font-semibold text-slate-900">
                      최근 접수된 온라인 상담
                    </h2>
                    <button
                      type="button"
                      onClick={() => selectTab('consultations')}
                      className="text-[12px] font-semibold text-slate-600 hover:text-slate-950 cursor-pointer"
                    >
                      전체 보기 →
                    </button>
                  </div>
                  {data.consultations.length === 0 ? (
                    <div className="p-8 text-center text-[13px] text-slate-500">
                      접수된 상담 내역이 없습니다.
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-200">
                      {data.consultations.slice(0, 5).map((req) => (
                        <div
                          key={req.id}
                          className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13px]"
                        >
                          <div className="min-w-0">
                            <span className="font-semibold text-slate-900 mr-2">
                              {req.clientName}
                            </span>
                            <span className="text-slate-500 mr-2">{req.caseType}</span>
                            <span className="text-slate-400 tabular-nums">{req.phone}</span>
                            <p className="text-[12px] text-slate-600 truncate mt-0.5">
                              {req.details}
                            </p>
                          </div>
                          <span
                            className={`text-[12px] font-semibold whitespace-nowrap shrink-0 ${
                              req.status === '상담 대기'
                                ? 'text-amber-700'
                                : 'text-emerald-700'
                            }`}
                          >
                            {req.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Quick Admin Actions */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <button
                    type="button"
                    onClick={() => selectTab('content')}
                    className="p-5 bg-white border border-slate-200 rounded-lg text-left hover:border-slate-400 transition-colors cursor-pointer"
                  >
                    <p className="text-[14px] font-semibold text-slate-900 mb-1">
                      메인 문구 · 사진 교체
                    </p>
                    <p className="text-[12px] text-slate-500 leading-relaxed">
                      히어로 헤드라인, 변호사 프로필 사진, 서초 사무소 연락처를 즉시 수정합니다.
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => selectTab('design')}
                    className="p-5 bg-white border border-slate-200 rounded-lg text-left hover:border-slate-400 transition-colors cursor-pointer"
                  >
                    <p className="text-[14px] font-semibold text-slate-900 mb-1">
                      브랜드 색상 · 폰트 변경
                    </p>
                    <p className="text-[12px] text-slate-500 leading-relaxed">
                      딥 네이비&골드, 차콜&에메랄드 등 프리셋과 명조/고딕 서체를 원클릭 변경합니다.
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => selectTab('seo')}
                    className="p-5 bg-white border border-slate-200 rounded-lg text-left hover:border-slate-400 transition-colors cursor-pointer"
                  >
                    <p className="text-[14px] font-semibold text-slate-900 mb-1">
                      SEO 메타 · SNS 링크 관리
                    </p>
                    <p className="text-[12px] text-slate-500 leading-relaxed">
                      검색 노출 타이틀/설명, OG 이미지, 블로그·카톡·톡톡 링크를 관리합니다.
                    </p>
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'consultations' && <ConsultationsCmsTab />}
            {activeTab === 'cases' && <CasesCmsTab />}
            {activeTab === 'columns' && <ColumnsCmsTab />}
            {activeTab === 'content' && <ContentEditorTab />}
            {activeTab === 'design' && <DesignThemeTab />}
            {activeTab === 'seo' && <SeoAndSocialTab />}
          </div>
        </main>
      </div>
    </div>
  );
}
