import { RESOLUTION_STEPS } from '../data/defaultCmsData';

export function ProcessSection() {
  return (
    <section className="py-20 sm:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p
            className="text-[13px] font-semibold tracking-[0.06em] mb-3"
            style={{ color: 'var(--brand-accent)' }}
          >
            4단계 사건 해결 프로세스
          </p>
          <h2 className="font-heading text-[26px] sm:text-[34px] font-semibold leading-[1.32] text-slate-900 text-balance-kr mb-4">
            초기 보전처분부터 강제집행 회수까지,
            <br className="hidden sm:inline" /> 빈틈없는 원스톱 소송 체계
          </h2>
          <p className="text-[15px] sm:text-[16px] leading-[1.7] text-slate-600">
            부동산 소송은 판결문을 받는 시점이 끝이 아닙니다. 상대방의 재산 처분을 막는 첫 단계부터
            실제 금전과 점유를 회수하는 마지막 순간까지 단계별로 정밀하게 대응합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {RESOLUTION_STEPS.map((item, idx) => (
            <div
              key={item.step}
              className="pt-6 border-t border-slate-200 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span
                    className="font-heading text-[28px] font-semibold leading-none tabular-nums"
                    style={{ color: 'var(--brand-accent)' }}
                  >
                    {item.step}
                  </span>
                  <span className="text-[12px] text-slate-400 tabular-nums">
                    STEP {idx + 1} / 4
                  </span>
                </div>
                <h3 className="font-heading text-[18px] font-semibold text-slate-900 leading-[1.4] mb-3">
                  {item.title}
                </h3>
                <p className="text-[14px] sm:text-[15px] leading-[1.7] text-slate-600">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
