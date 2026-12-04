import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { BrandMark } from './BrandMark';
import { getActiveSocialChannels, SocialChannelIcon } from './SocialIcons';

interface NavbarProps {
  onNavigateConsult: () => void;
}

const NAV_LINKS = [
  { href: '#attorney', label: '변호사 소개' },
  { href: '#practice', label: '주요 업무분야' },
  { href: '#cases', label: '승소사례' },
  { href: '#columns', label: '법률 칼럼' },
];

export function Navbar({ onNavigateConsult }: NavbarProps) {
  const { data } = useCms();
  const { content, social } = data;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeSocials = getActiveSocialChannels(social);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleConsultClick = () => {
    setMobileOpen(false);
    onNavigateConsult();
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 text-slate-900'
            : 'bg-transparent border-b border-white/10 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Clean single-line Brand Wordmark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
            style={{ outlineColor: 'var(--brand-accent)' }}
          >
            <BrandMark
              className="w-7 h-7 shrink-0"
              strokeColor={scrolled ? 'var(--brand-primary)' : '#FFFFFF'}
              accentColor="var(--brand-accent)"
            />
            <span className="font-heading text-[15px] sm:text-[17px] font-semibold tracking-tight whitespace-nowrap shrink-0">
              {content.brandName}
            </span>
          </a>

          {/* Zone 2: 4 clean single-line text links */}
          <nav
            aria-label="주요 메뉴"
            className="hidden lg:flex items-center gap-8 text-[14px] font-medium"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 hover:after:w-full after:transition-all after:duration-200 ${
                  scrolled
                    ? 'text-slate-700 hover:text-slate-950 after:bg-[var(--brand-accent)]'
                    : 'text-white/85 hover:text-white after:bg-[var(--brand-accent)]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Active SNS quick icons (xl+) + Primary Action CTA */}
          <div className="flex items-center gap-3 shrink-0">
            {activeSocials.length > 0 && (
              <div className="hidden xl:flex items-center gap-1.5 mr-1">
                {activeSocials.map((ch) => (
                  <a
                    key={ch.key}
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={ch.label}
                    aria-label={ch.label}
                    className={`w-8 h-8 flex items-center justify-center rounded-md transition-colors duration-150 ${
                      scrolled
                        ? 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                        : 'text-white/75 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <SocialChannelIcon channelKey={ch.key} className="w-4 h-4" />
                  </a>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={handleConsultClick}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-semibold tracking-tight text-white rounded-md transition-opacity duration-150 hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer"
              style={{ backgroundColor: 'var(--brand-accent)' }}
            >
              실시간 상담 예약
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="메뉴 열기"
              aria-expanded={mobileOpen}
              className={`lg:hidden w-11 h-11 inline-flex items-center justify-center rounded-md transition-colors cursor-pointer ${
                scrolled
                  ? 'text-slate-800 hover:bg-slate-100'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-200 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
        />
        <aside
          className={`absolute top-0 right-0 h-full w-[min(86vw,340px)] bg-white text-slate-900 flex flex-col justify-between shadow-2xl transition-transform duration-200 ease-out ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="h-[72px] px-5 flex items-center justify-between border-b border-slate-200">
              <div className="flex items-center gap-2 min-w-0">
                <BrandMark
                  className="w-6 h-6 shrink-0"
                  strokeColor="var(--brand-primary)"
                  accentColor="var(--brand-accent)"
                />
                <span className="font-heading text-sm font-semibold truncate">
                  {content.brandName}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="메뉴 닫기"
                className="w-11 h-11 inline-flex items-center justify-center text-slate-600 hover:text-slate-900 rounded-md cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="p-5 flex flex-col divide-y divide-slate-100">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="py-4 text-base font-medium text-slate-800 hover:text-slate-950 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#location"
                onClick={handleLinkClick}
                className="py-4 text-base font-medium text-slate-800 hover:text-slate-950 transition-colors"
              >
                오시는 길
              </a>
            </nav>
          </div>

          <div className="p-5 border-t border-slate-200 space-y-3 bg-slate-50">
            <button
              type="button"
              onClick={handleConsultClick}
              className="w-full py-3 px-4 rounded-md text-sm font-semibold text-white cursor-pointer"
              style={{ backgroundColor: 'var(--brand-primary)' }}
            >
              실시간 상담 예약
            </button>
            <a
              href={`tel:${content.officePhone.replace(/[^0-9]/g, '')}`}
              className="w-full py-3 px-4 rounded-md text-sm font-semibold border border-slate-300 bg-white text-slate-800 flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              직통 전화 {content.officePhone}
            </a>

            {activeSocials.length > 0 && (
              <div className="pt-2 flex flex-wrap gap-2">
                {activeSocials.map((ch) => (
                  <a
                    key={ch.key}
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[44%] py-2 px-3 rounded-md border border-slate-200 bg-white text-xs font-medium text-slate-700 flex items-center justify-center gap-1.5 hover:bg-slate-100"
                  >
                    <SocialChannelIcon channelKey={ch.key} className="w-3.5 h-3.5" />
                    <span className="whitespace-nowrap">{ch.shortLabel}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
