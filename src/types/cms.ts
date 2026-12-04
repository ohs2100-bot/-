export type CaseCategory = '임대차·명도' | '매매·계약' | '강제집행·경매';

export type ColumnCategory = '판례 평석' | '실무 가이드' | '자주 묻는 질문';

export type ConsultationStatus = '상담 대기' | '상담 완료';

export type FontPresetId =
  | 'serif-sans'
  | 'classic-serif'
  | 'modern-sans'
  | 'editorial-batang';

export interface SuccessCase {
  id: string;
  category: CaseCategory;
  title: string;
  resultHighlight: string;
  caseNumber?: string;
  decisionDate: string;
  overview: string;
  keyIssues: string;
  attorneyStrategy: string;
  verdictResult: string;
  createdAt: string;
}

export interface LegalColumn {
  id: string;
  category: ColumnCategory;
  title: string;
  summary: string;
  content: string;
  publishedDate: string;
  readTime: string;
  createdAt: string;
}

export interface ConsultationRequest {
  id: string;
  caseType: string;
  disputeAmount: string;
  clientName: string;
  phone: string;
  details: string;
  status: ConsultationStatus;
  createdAt: string;
}

export interface ThemeSettings {
  presetId: string;
  primaryColor: string;
  accentColor: string;
  backgroundColor: string;
  fontPreset: FontPresetId;
}

export interface SiteContentSettings {
  brandName: string;
  brandSubName: string;
  heroBadge: string;
  heroHeadline: string;
  heroSubcopy: string;
  heroBannerImage: string;
  attorneyName: string;
  attorneyTitle: string;
  attorneyGreetingTitle: string;
  attorneyBio: string;
  attorneyCredentials: string[];
  attorneyPortraitImage: string;
  officeAddress: string;
  officeDirections: string;
  officePhone: string;
  officeEmail: string;
  officeHours: string;
  officeInteriorImage: string;
  businessRegNumber: string;
  barRegInfo: string;
  naverMapUrl: string;
  kakaoMapUrl: string;
  formspreeEndpoint: string;
}

export interface SeoSettings {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  ogImageUrl: string;
  canonicalUrl: string;
  googleSiteVerification: string;
  naverSiteVerification: string;
}

export interface SocialLinksSettings {
  naverBlogUrl: string;
  kakaoChannelUrl: string;
  naverTalkTalkUrl: string;
  youtubeUrl: string;
}

export interface CmsDataState {
  version: number;
  adminPassword: string;
  content: SiteContentSettings;
  theme: ThemeSettings;
  seo: SeoSettings;
  social: SocialLinksSettings;
  cases: SuccessCase[];
  columns: LegalColumn[];
  consultations: ConsultationRequest[];
}

export interface ThemePreset {
  id: string;
  name: string;
  description: string;
  primaryColor: string;
  accentColor: string;
  backgroundColor: string;
}

export interface FontPreset {
  id: FontPresetId;
  name: string;
  description: string;
  headingFont: string;
  bodyFont: string;
}
