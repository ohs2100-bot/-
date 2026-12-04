import { Lock, MessageSquareText, Phone } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { BrandMark } from './BrandMark';
import { getActiveSocialChannels, SocialChannelIcon } from './SocialIcons';

interface FooterAndQuickBarProps {
  onOpenAdmin: () => void;
  onNavigateConsult: () => void;
}

export function FooterAndQuickBar({
  onOpenAdmin,
  onNavigateConsult,
}: FooterAndQuickBarProps) {
  const { data } = useCms();
  const { content, social } = data;
  const activeSocials = getActiveSocialChannels(social);
  const cleanPhone = content.officePhone.replace(/[^0-9]/g, '');
  const kakaoChannel = activeSocials.find((s) => s.key === 'kakaoChannelUrl');

  return (
    <>
      {/* Quiet Authoritative Footer (extra bottom padding on mobile for 56px quick bar) */}
      <footer
        className="text-white/80 pt-16 pb-24 md:pb-14 border-t border-white/10"
        style={{ backgroundColor: 'var(--brand-primary)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/12">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-2.5 text-white">
                <BrandMark
                  className="w-7 h-7 shrink-0"
                  strokeColor="#FFFFFF"
                  accentColor="var(--brand-accent)"
                />
                <div>
                  <p className="font-heading text-[17px] font-semibold leading-tight">
                    {content.brandName}
                  </p>
                  <p className="text-[11px] tracking-[0.14em] text-white/55 mt-0.5">
                    {content.brandSubName}
                  </p>
                </div>
              </div>

              <p className="text-[13px] leading-[1.75] text-white/65 max-w-md">
                {content.barRegInfo}
                <br />
                사업자등록번호: {content.businessRegNumber}
              </p>

              {activeSocials.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {activeSocials.map((ch) => (
                    <a
                      key={ch.key}
                      href={ch.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium text-white/85 border border-white/15 rounded-md hover:bg-white/10 transition-colors"
                    >
                      <SocialChannelIcon channelKey={ch.key} className="w-3.5 h-3.5" />
                      <span>{ch.label}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-4 space-y-2.5 text-[13px] leading-relaxed text-white/70">
              <p className="text-white font-semibold text-[14px] mb-2">서초 법조타운 사무소</p>
              <p>{content.officeAddress}</p>
              <p className="tabular-nums">
                대표전화: {content.officePhone} · 이메일: {content.officeEmail}
              </p>
              <p>{content.officeHours}</p>
            </div>

            <div className="lg:col-span-3 flex flex-col justify-between gap-6">
              <nav aria-label="푸터 메뉴" className="flex flex-wrap lg:flex-col gap-x-5 gap-y-2 text-[13px]">
                <a href="#attorney" className="hover:text-white transition-colors">
                  변호사 소개
                </a>
                <a href="#practice" className="hover:text-white transition-colors">
                  주요 업무분야
                </a>
                <a href="#cases" className="hover:text-white transition-colors">
                  승소사례 아카이브
                </a>
                <a href="#columns" className="hover:text-white transition-colors">
                  법률 칼럼
                </a>
                <a href="#consult" className="hover:text-white transition-colors">
                  온라인 사전 진단
                </a>
              </nav>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-white/55">
            <p>
              © {new Date().getFullYear()} {content.brandName}. All rights reserved. 본 사이트의
              내용은 법률 정보 제공 목적이며 구체적 사안에 따라 결과가 달라질 수 있습니다.
            </p>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-white/15 text-white/75 hover:text-white hover:border-white/35 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>관리자 모드</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Desktop Floating Quick Dock (auto-displays configured SNS channels + Consult) */}
      <div
        aria-label="빠른 상담 및 SNS 바로가기"
        className="hidden md:flex fixed right-5 bottom-6 z-30 flex-col items-end gap-2"
      >
        {activeSocials.map((ch) => (
          <a
            key={ch.key}
            href={ch.url}
            target="_blank"
            rel="noopener noreferrer"
            title={ch.label}
            aria-label={ch.label}
            className="group flex items-center gap-2 h-11 px-3.5 rounded-md border border-slate-200/90 bg-white text-slate-800 shadow-sm hover:shadow-md transition-all duration-150"
          >
            <span
              className="w-6 h-6 rounded flex items-center justify-center shrink-0"
              style={{ backgroundColor: ch.bgColor, color: ch.textColor }}
            >
              <SocialChannelIcon channelKey={ch.key} className="w-3.5 h-3.5" />
            </span>
            <span className="text-[12px] font-semibold whitespace-nowrap">{ch.shortLabel}</span>
          </a>
        ))}

        <button
          type="button"
          onClick={onNavigateConsult}
          className="flex items-center gap-2 h-11 px-4 rounded-md text-white shadow-md hover:opacity-92 transition-opacity cursor-pointer"
          style={{ backgroundColor: 'var(--brand-primary)' }}
        >
          <MessageSquareText
            className="w-4 h-4 shrink-0"
            style={{ color: 'var(--brand-accent)' }}
          />
          <span className="text-[13px] font-semibold whitespace-nowrap">사전 진단</span>
        </button>
      </div>

      {/* Mobile Sticky Bottom Quick Consultation Bar (56px height — well within 15% mobile cap) */}
      <div
        aria-label="모바일 빠른 상담 바"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 h-14 bg-white border-t border-slate-200 grid shadow-[0_-4px_16px_rgba(15,23,42,0.08)]"
        style={{
          gridTemplateColumns: kakaoChannel ? '1fr 1fr 1fr' : '1fr 1fr',
        }}
      >
        <a
          href={`tel:${cleanPhone}`}
          className="flex items-center justify-center gap-1.5 text-[13px] font-semibold text-slate-900 border-r border-slate-200 active:bg-slate-50"
        >
          <Phone className="w-4 h-4" style={{ color: 'var(--brand-accent)' }} />
          <span>직통 전화</span>
        </a>

        {kakaoChannel && (
          <a
            href={kakaoChannel.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 text-[13px] font-semibold text-slate-900 border-r border-slate-200 active:bg-slate-50"
          >
            <SocialChannelIcon channelKey="kakaoChannelUrl" className="w-4 h-4 text-amber-500" />
            <span>카톡 상담</span>
          </a>
        )}

        <button
          type="button"
          onClick={onNavigateConsult}
          className="flex items-center justify-center gap-1.5 text-[13px] font-semibold text-white cursor-pointer"
          style={{ backgroundColor: 'var(--brand-primary)' }}
        >
          <MessageSquareText className="w-4 h-4" style={{ color: 'var(--brand-accent)' }} />
          <span>온라인 문의</span>
        </button>
      </div>
    </>
  );
}
