import React, { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { ResilientImage } from './ResilientImage';

interface AttorneyAndLocationSectionProps {
  preselectedCaseType?: string;
}

const CASE_TYPES = [
  '임대차·명도',
  '매매·계약',
  '강제집행·경매',
  '기타 부동산 분쟁',
];

const DISPUTE_AMOUNTS = [
  '1억 원 미만',
  '1억 ~ 5억 원',
  '5억 ~ 10억 원',
  '10억 원 이상',
  '미정 / 산정 필요',
];

function formatKoreanPhone(value: string): string {
  const digits = value.replace(/[^0-9]/g, '').slice(0, 11);
  if (digits.length < 4) return digits;
  if (digits.startsWith('02')) {
    if (digits.length < 6) return `${digits.slice(0, 2)}-${digits.slice(2)}`;
    if (digits.length < 10)
      return `${digits.slice(0, 2)}-${digits.slice(2, 5)}-${digits.slice(5)}`;
    return `${digits.slice(0, 2)}-${digits.slice(2, 6)}-${digits.slice(6, 10)}`;
  }
  if (digits.length < 8) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  if (digits.length < 11)
    return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7, 11)}`;
}

export function AttorneyAndLocationSection({
  preselectedCaseType,
}: AttorneyAndLocationSectionProps) {
  const { data, submitConsultation } = useCms();
  const { content } = data;

  const [caseType, setCaseType] = useState(preselectedCaseType || CASE_TYPES[0]);
  const [disputeAmount, setDisputeAmount] = useState(DISPUTE_AMOUNTS[1]);
  const [clientName, setClientName] = useState('');
  const [phone, setPhone] = useState('');
  const [details, setDetails] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [addressCopied, setAddressCopied] = useState(false);

  useEffect(() => {
    if (preselectedCaseType) {
      setCaseType(preselectedCaseType);
    }
  }, [preselectedCaseType]);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(content.officeAddress);
      setAddressCopied(true);
      setTimeout(() => setAddressCopied(false), 2200);
    } catch {
      setAddressCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorMsg('');

    const trimmedName = clientName.trim();
    const digitsPhone = phone.replace(/[^0-9]/g, '');
    const trimmedDetails = details.trim();

    if (!trimmedName) {
      setErrorMsg('의뢰인 성함을 입력해 주세요.');
      return;
    }
    if (digitsPhone.length < 9 || digitsPhone.length > 11) {
      setErrorMsg('연락 가능한 전화번호를 정확히 입력해 주세요.');
      return;
    }
    if (trimmedDetails.length < 8) {
      setErrorMsg('사건 내용을 최소 8자 이상 간략히 기재해 주세요.');
      return;
    }
    if (!agreed) {
      setErrorMsg('상담 접수를 위해 개인정보 수집 및 이용에 동의해 주세요.');
      return;
    }

    const formattedPhone = formatKoreanPhone(digitsPhone);
    const endpoint =
      content.formspreeEndpoint.trim() || 'https://formspree.io/f/xoewalgo';

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append(
        '_subject',
        `[${content.brandName}] 새 온라인 상담 접수 - ${trimmedName} (${caseType})`
      );
      formData.append('사건유형', caseType);
      formData.append('예상분쟁금액', disputeAmount);
      formData.append('성함', trimmedName);
      formData.append('연락처', formattedPhone);
      formData.append('사건내용', trimmedDetails);
      formData.append(
        '접수페이지',
        typeof window !== 'undefined' ? window.location.href : ''
      );
      formData.append(
        '접수일시',
        new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' })
      );

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });

      if (!response.ok) {
        const errorData = (await response.json().catch(() => null)) as {
          errors?: Array<{ message?: string }>;
          error?: string;
        } | null;
        const serverDetail = errorData?.errors?.[0]?.message || errorData?.error;
        throw new Error(
          serverDetail ||
            '상담 접수 서버 전송에 실패했습니다. 잠시 후 다시 시도해 주세요.'
        );
      }

      submitConsultation({
        caseType,
        disputeAmount,
        clientName: trimmedName,
        phone: formattedPhone,
        details: trimmedDetails,
      });

      setSubmittedSuccess(true);
      setClientName('');
      setPhone('');
      setDetails('');
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? `${err.message} (긴급 문의: ${content.officePhone})`
          : `전송 중 일시적인 오류가 발생했습니다. 직통 전화(${content.officePhone})로 문의해 주세요.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Attorney Introduction Section */}
      <section id="attorney" className="py-20 sm:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Portrait Column */}
            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[440px] sm:min-h-[520px] rounded-lg overflow-hidden border border-slate-200 bg-slate-900">
                <ResilientImage
                  src={content.attorneyPortraitImage}
                  alt={`${content.attorneyName} 변호사 프로필 사진`}
                  className="w-full h-full object-cover object-top"
                  fallbackLabel={`${content.attorneyName} 변호사`}
                />
                <div className="absolute inset-x-0 bottom-0 pt-20 pb-6 px-6 bg-gradient-to-t from-black/85 via-black/45 to-transparent text-white">
                  <p
                    className="text-[12px] font-medium mb-1"
                    style={{ color: 'var(--brand-accent)' }}
                  >
                    {content.attorneyTitle}
                  </p>
                  <p className="font-heading text-[22px] font-semibold tracking-tight">
                    {content.attorneyName} 변호사
                  </p>
                </div>
              </div>
            </div>

            {/* Bio & Credentials Column */}
            <div className="lg:col-span-7 flex flex-col justify-between py-1">
              <div>
                <p
                  className="text-[13px] font-semibold tracking-[0.06em] mb-3"
                  style={{ color: 'var(--brand-accent)' }}
                >
                  대표변호사 소개
                </p>
                <h2 className="font-heading text-[25px] sm:text-[32px] font-semibold leading-[1.35] text-slate-900 whitespace-pre-line text-balance-kr mb-6">
                  {content.attorneyGreetingTitle}
                </h2>
                <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.8] text-slate-600 mb-9">
                  {content.attorneyBio.split(/\n\n+/).map((p, idx) => (
                    <p key={idx} className="whitespace-pre-line">
                      {p}
                    </p>
                  ))}
                </div>
              </div>

              <div className="pt-7 border-t border-slate-200">
                <h3 className="text-[14px] font-semibold text-slate-900 mb-4">
                  주요 학력 및 약력
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-[14px] text-slate-700">
                  {content.attorneyCredentials.map((cred, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 leading-[1.6]">
                      <span
                        className="mt-2 w-1.5 h-1.5 shrink-0"
                        style={{ backgroundColor: 'var(--brand-accent)' }}
                        aria-hidden="true"
                      />
                      <span>{cred}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Office Location & Online Consultation Form Section */}
      <section
        id="consult"
        className="py-20 sm:py-24"
        style={{ backgroundColor: 'var(--brand-bg)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Seocho-gu Law Town Office & Directions */}
            <div id="location" className="lg:col-span-5 space-y-6">
              <div>
                <p
                  className="text-[13px] font-semibold tracking-[0.06em] mb-3"
                  style={{ color: 'var(--brand-accent)' }}
                >
                  오시는 길 · 서초구 법조타운 사무소
                </p>
                <h2 className="font-heading text-[26px] sm:text-[30px] font-semibold leading-[1.32] text-slate-900 mb-3">
                  비밀이 보장되는 1:1 단독 상담실
                </h2>
                <p className="text-[14px] sm:text-[15px] leading-[1.7] text-slate-600">
                  서울중앙지방법원 및 서울고등법원 인근 서초 법조타운 중심에 위치하여, 긴급한
                  보전처분 접수와 대면 법률 진단을 신속하게 진행합니다.
                </p>
              </div>

              <div className="rounded-lg overflow-hidden border border-slate-200 aspect-[4/3] bg-slate-100">
                <ResilientImage
                  src={content.officeInteriorImage}
                  alt="서초구 부동산분쟁센터 1:1 단독 상담실 내부"
                  className="w-full h-full object-cover"
                  fallbackLabel="서초 법조타운 사무소 상담실"
                />
              </div>

              <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 mt-1 shrink-0"
                    style={{ color: 'var(--brand-accent)' }}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-semibold text-slate-500 mb-0.5">사무소 주소</p>
                    <p className="text-[14px] font-medium text-slate-900 leading-relaxed">
                      {content.officeAddress}
                    </p>
                    <p className="text-[13px] text-slate-600 mt-1 leading-relaxed">
                      {content.officeDirections}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleCopyAddress}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium text-slate-700 border border-slate-200 rounded-md hover:bg-slate-50 cursor-pointer"
                      >
                        {addressCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span>주소 복사 완료</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>주소 복사</span>
                          </>
                        )}
                      </button>
                      {content.naverMapUrl && (
                        <a
                          href={content.naverMapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-[12px] font-medium text-slate-700 border border-slate-200 rounded-md hover:bg-slate-50"
                        >
                          <span>네이버 지도</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {content.kakaoMapUrl && (
                        <a
                          href={content.kakaoMapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-[12px] font-medium text-slate-700 border border-slate-200 rounded-md hover:bg-slate-50"
                        >
                          <span>카카오맵</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-2.5">
                    <Phone
                      className="w-4 h-4 mt-0.5 shrink-0"
                      style={{ color: 'var(--brand-accent)' }}
                    />
                    <div>
                      <p className="text-[12px] text-slate-500">직통 전화</p>
                      <a
                        href={`tel:${content.officePhone.replace(/[^0-9]/g, '')}`}
                        className="text-[14px] font-semibold text-slate-900 tabular-nums hover:underline"
                      >
                        {content.officePhone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Mail
                      className="w-4 h-4 mt-0.5 shrink-0"
                      style={{ color: 'var(--brand-accent)' }}
                    />
                    <div className="min-w-0">
                      <p className="text-[12px] text-slate-500">이메일</p>
                      <a
                        href={`mailto:${content.officeEmail}`}
                        className="text-[13px] font-medium text-slate-900 break-all hover:underline"
                      >
                        {content.officeEmail}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-start gap-2.5">
                  <Clock
                    className="w-4 h-4 mt-0.5 shrink-0"
                    style={{ color: 'var(--brand-accent)' }}
                  />
                  <div>
                    <p className="text-[12px] text-slate-500">상담 가능 시간</p>
                    <p className="text-[13px] text-slate-700">{content.officeHours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Consultation Request Form */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-slate-200 rounded-lg p-7 sm:p-10">
                <div className="mb-8">
                  <p
                    className="text-[13px] font-semibold tracking-[0.06em] mb-2"
                    style={{ color: 'var(--brand-accent)' }}
                  >
                    온라인 사전 진단 신청
                  </p>
                  <h3 className="font-heading text-[24px] sm:text-[28px] font-semibold text-slate-900 leading-[1.35] mb-2">
                    전문변호사 직접 검토 및 회신
                  </h3>
                  <p className="text-[14px] text-slate-600 leading-relaxed">
                    접수하신 모든 내용은 변호사법상 비밀유지의무에 따라 철저히 보호됩니다. 사건
                    개요를 남겨주시면 확인 후 신속히 연락드립니다.
                  </p>
                </div>

                {submittedSuccess ? (
                  <div className="py-10 px-6 text-center border border-slate-200 rounded-lg bg-slate-50">
                    <CheckCircle2
                      className="w-11 h-11 mx-auto mb-4"
                      style={{ color: 'var(--brand-accent)' }}
                    />
                    <h4 className="font-heading text-[20px] font-semibold text-slate-900 mb-2">
                      사전 진단 상담 신청이 정상 접수되었습니다.
                    </h4>
                    <p className="text-[14px] text-slate-600 leading-relaxed max-w-md mx-auto mb-6">
                      담당 변호사가 기재하신 사건 내용을 검토한 뒤 입력하신 연락처로 순차 안내해
                      드리겠습니다. 긴급한 보전처분 사안은 직통 전화({content.officePhone})로
                      문의해 주세요.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmittedSuccess(false)}
                      className="px-5 py-2.5 text-[14px] font-semibold text-white rounded-md hover:opacity-90 cursor-pointer"
                      style={{ backgroundColor: 'var(--brand-primary)' }}
                    >
                      추가 상담 접수하기
                    </button>
                  </div>
                ) : (
                  <form
                    action={content.formspreeEndpoint.trim() || 'https://formspree.io/f/xoewalgo'}
                    method="POST"
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-6"
                  >
                    <input type="hidden" name="사건유형" value={caseType} />
                    <input
                      type="text"
                      name="_gotcha"
                      tabIndex={-1}
                      autoComplete="off"
                      className="hidden"
                      aria-hidden="true"
                    />

                    {/* Case Type Selector */}
                    <div>
                      <label className="block text-[13px] font-semibold text-slate-800 mb-2">
                        사건 유형 <span className="text-red-600">*</span>
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {CASE_TYPES.map((type) => {
                          const selected = caseType === type;
                          return (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setCaseType(type)}
                              className={`py-2.5 px-3 text-[13px] font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                                selected
                                  ? 'text-white border-transparent'
                                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                              }`}
                              style={
                                selected
                                  ? { backgroundColor: 'var(--brand-primary)' }
                                  : undefined
                              }
                            >
                              {type}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Dispute Amount */}
                    <div>
                      <label
                        htmlFor="consult-amount"
                        className="block text-[13px] font-semibold text-slate-800 mb-2"
                      >
                        예상 분쟁 금액 (소가)
                      </label>
                      <select
                        id="consult-amount"
                        name="예상분쟁금액"
                        value={disputeAmount}
                        onChange={(e) => setDisputeAmount(e.target.value)}
                        className="w-full px-3.5 py-3 text-[14px] bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:border-slate-600"
                      >
                        {DISPUTE_AMOUNTS.map((amt) => (
                          <option key={amt} value={amt}>
                            {amt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Client Name & Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="consult-name"
                          className="block text-[13px] font-semibold text-slate-800 mb-2"
                        >
                          성함 <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="consult-name"
                          name="성함"
                          type="text"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="예: 홍길동"
                          required
                          className="w-full px-3.5 py-3 text-[14px] bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-600"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="consult-phone"
                          className="block text-[13px] font-semibold text-slate-800 mb-2"
                        >
                          연락처 <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="consult-phone"
                          name="연락처"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(formatKoreanPhone(e.target.value))}
                          placeholder="010-0000-0000"
                          required
                          className="w-full px-3.5 py-3 text-[14px] bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400 tabular-nums focus:outline-none focus:border-slate-600"
                        />
                      </div>
                    </div>

                    {/* Details */}
                    <div>
                      <label
                        htmlFor="consult-details"
                        className="block text-[13px] font-semibold text-slate-800 mb-2"
                      >
                        사건 개요 및 문의 내용 <span className="text-red-600">*</span>
                      </label>
                      <textarea
                        id="consult-details"
                        name="사건내용"
                        rows={5}
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        placeholder="계약 일자, 상대방과의 분쟁 경위, 현재 진행 상황(내용증명 발송 여부 등)을 간략히 기재해 주시면 보다 정확한 사전 진단이 가능합니다."
                        required
                        className="w-full px-3.5 py-3 text-[14px] bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400 leading-relaxed focus:outline-none focus:border-slate-600 resize-y"
                      />
                    </div>

                    {/* Privacy Consent */}
                    <label className="flex items-start gap-2.5 text-[13px] text-slate-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="mt-0.5 w-4 h-4 rounded border-slate-300 accent-slate-900 shrink-0"
                      />
                      <span>
                        법률 상담 회신 및 사건 사전 검토 목적의 개인정보(성함, 연락처, 사건
                        내용) 수집·이용에 동의합니다.
                      </span>
                    </label>

                    {errorMsg && (
                      <p
                        role="alert"
                        className="text-[13px] font-medium text-red-700 bg-red-50 border border-red-200 px-4 py-2.5 rounded-md"
                      >
                        {errorMsg}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 px-6 text-[15px] font-semibold text-white rounded-md transition-opacity duration-150 hover:opacity-90 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                      style={{ backgroundColor: 'var(--brand-primary)' }}
                    >
                      {isSubmitting ? '상담 내용 전송 중...' : '무료 사전 진단 및 상담 신청하기'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
