import { ArrowRight, Phone } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onNavigateConsult: () => void;
}

const PROOF_METRICS = [
  { label: '대한변호사협회 공식 등록', value: '부동산전문변호사' },
  { label: '전담 수행 원칙', value: '대표변호사 직접 변론' },
  { label: '사건 해결 범위', value: '보전처분·본안·집행 완결' },
  { label: '사무소 위치', value: '서울 서초 법조타운 직영' },
];

export function HeroSection({ onNavigateConsult }: HeroSectionProps) {
  const { data } = useCms();
  const { content } = data;

  const cleanPhone = content.officePhone.replace(/[^0-9]/g, '');

  return (
    <section id="top" className="relative text-white overflow-hidden">
      {/* Full-bleed background media + measured contrast scrim */}
      <div className="absolute inset-0 z-0">
        <ResilientImage
          src={content.heroBannerImage}
          alt="서울 서초·강남 부동산 스카이라인 및 로펌 배경"
          className="w-full h-full object-cover object-center"
          fallbackLabel={content.brandName}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, color-mix(in srgb, var(--brand-primary) 94%, transparent) 0%, color-mix(in srgb, var(--brand-primary) 82%, transparent) 52%, color-mix(in srgb, var(--brand-primary) 62%, transparent) 100%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/25" />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 sm:pt-40 sm:pb-24 lg:pt-44 lg:pb-28">
        <div className="max-w-3xl">
          {/* Clean unboxed editorial credential line (no pill box, no pulsing dot) */}
          <div className="flex items-center gap-3 mb-6">
            <span
              className="block w-8 h-[1.5px] shrink-0"
              style={{ backgroundColor: 'var(--brand-accent)' }}
              aria-hidden="true"
            />
            <p
              className="text-[13px] sm:text-[14px] font-medium tracking-[0.04em]"
              style={{ color: 'var(--brand-accent)' }}
            >
              {content.heroBadge}
            </p>
          </div>

          <h1 className="font-heading text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[1.24] tracking-[-0.02em] text-white text-balance-kr whitespace-pre-line mb-7">
            {content.heroHeadline}
          </h1>

          <p className="text-[15px] sm:text-[17px] leading-[1.75] text-white/85 tracking-[0.01em] max-w-2xl mb-10">
            {content.heroSubcopy}
          </p>

          {/* Primary + Secondary CTA Pair */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <button
              type="button"
              onClick={onNavigateConsult}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-[15px] font-semibold text-white rounded-md transition-opacity duration-150 hover:opacity-90 whitespace-nowrap cursor-pointer"
              style={{ backgroundColor: 'var(--brand-accent)' }}
            >
              <span>온라인 사전 진단 신청</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            <a
              href={`tel:${cleanPhone}`}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-[15px] font-medium text-white rounded-md border border-white/30 bg-white/5 hover:bg-white/12 transition-colors duration-150 whitespace-nowrap tabular-nums"
            >
              <Phone className="w-4 h-4 shrink-0" style={{ color: 'var(--brand-accent)' }} />
              <span>직통 전화 상담 {content.officePhone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Full-width 4-Column Proof & Authority Strip below Hero Split */}
      <div className="relative z-10 border-t border-white/15 bg-black/25 backdrop-blur-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/15">
            {PROOF_METRICS.map((item) => (
              <div key={item.label} className="py-5 sm:py-6 lg:px-6 first:lg:pl-0 last:lg:pr-0">
                <p className="text-[12px] text-white/65 tracking-wide mb-1">{item.label}</p>
                <p className="font-heading text-[15px] sm:text-[16px] font-medium text-white">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
