import { DEFAULT_CMS_DATA } from '../data/defaultCmsData';
import type { CmsDataState } from '../types/cms';

const STORAGE_KEY = 'oh_realestate_law_cms_v1';

/**
 * Data Access Abstraction Layer (Repository Pattern)
 *
 * Currently backed by browser LocalStorage for instant zero-backend persistence.
 * To migrate to Firebase Firestore or Supabase later, implement this interface
 * (e.g., `FirestoreCmsRepository` or `SupabaseCmsRepository`) and swap the
 * exported `cmsRepository` instance without changing any UI component.
 */
export interface CmsRepository {
  load(): CmsDataState;
  save(state: CmsDataState): void;
  reset(): CmsDataState;
  exportJson(state: CmsDataState): string;
  importJson(rawJson: string): CmsDataState;
}

function mergeWithDefaults(parsed: Partial<CmsDataState>): CmsDataState {
  const storedVersion = typeof parsed.version === 'number' ? parsed.version : 1;
  const shouldMigrateFullProfile = storedVersion < 2;
  const shouldMigratePortrait = storedVersion < DEFAULT_CMS_DATA.version;

  const baseContent = {
    ...DEFAULT_CMS_DATA.content,
    ...(parsed.content ?? {}),
    attorneyCredentials: Array.isArray(parsed.content?.attorneyCredentials)
      ? parsed.content.attorneyCredentials
      : DEFAULT_CMS_DATA.content.attorneyCredentials,
  };

  if (shouldMigrateFullProfile) {
    baseContent.attorneyTitle = DEFAULT_CMS_DATA.content.attorneyTitle;
    baseContent.attorneyGreetingTitle = DEFAULT_CMS_DATA.content.attorneyGreetingTitle;
    baseContent.attorneyBio = DEFAULT_CMS_DATA.content.attorneyBio;
    baseContent.attorneyCredentials = [...DEFAULT_CMS_DATA.content.attorneyCredentials];
    baseContent.officeAddress = DEFAULT_CMS_DATA.content.officeAddress;
    baseContent.officeDirections = DEFAULT_CMS_DATA.content.officeDirections;
    baseContent.officePhone = DEFAULT_CMS_DATA.content.officePhone;
    baseContent.officeEmail = DEFAULT_CMS_DATA.content.officeEmail;
    baseContent.officeHours = DEFAULT_CMS_DATA.content.officeHours;
    baseContent.naverMapUrl = DEFAULT_CMS_DATA.content.naverMapUrl;
    baseContent.kakaoMapUrl = DEFAULT_CMS_DATA.content.kakaoMapUrl;
  }

  if (shouldMigratePortrait) {
    baseContent.attorneyPortraitImage = DEFAULT_CMS_DATA.content.attorneyPortraitImage;
  }

  if (storedVersion < 4 && !parsed.content?.formspreeEndpoint) {
    baseContent.formspreeEndpoint = DEFAULT_CMS_DATA.content.formspreeEndpoint;
  }

  if (storedVersion < 6) {
    baseContent.heroSubcopy = baseContent.heroSubcopy.replaceAll('3,000건', '5,000건');
    baseContent.attorneyGreetingTitle = baseContent.attorneyGreetingTitle.replaceAll(
      '3,000건',
      '5,000건'
    );
    baseContent.attorneyBio = baseContent.attorneyBio.replaceAll('3,000건', '5,000건');
  }

  const baseSocial = {
    ...DEFAULT_CMS_DATA.social,
    ...(parsed.social ?? {}),
  };

  if (shouldMigrateFullProfile && baseSocial.naverBlogUrl === 'https://blog.naver.com') {
    baseSocial.naverBlogUrl = DEFAULT_CMS_DATA.social.naverBlogUrl;
  }

  const baseSeo = {
    ...DEFAULT_CMS_DATA.seo,
    ...(parsed.seo ?? {}),
  };

  if (storedVersion < 5) {
    baseSeo.metaTitle = DEFAULT_CMS_DATA.seo.metaTitle;
    baseSeo.metaDescription = DEFAULT_CMS_DATA.seo.metaDescription;
    baseSeo.metaKeywords = DEFAULT_CMS_DATA.seo.metaKeywords;
    baseSeo.canonicalUrl = DEFAULT_CMS_DATA.seo.canonicalUrl;
  }

  if (storedVersion < 7 && !baseSeo.googleSiteVerification) {
    baseSeo.googleSiteVerification = DEFAULT_CMS_DATA.seo.googleSiteVerification;
  }

  return {
    version: DEFAULT_CMS_DATA.version,
    adminPassword:
      typeof parsed.adminPassword === 'string' && parsed.adminPassword.length > 0
        ? parsed.adminPassword
        : DEFAULT_CMS_DATA.adminPassword,
    content: baseContent,
    theme: {
      ...DEFAULT_CMS_DATA.theme,
      ...(parsed.theme ?? {}),
    },
    seo: baseSeo,
    social: baseSocial,
    cases: Array.isArray(parsed.cases) ? parsed.cases : DEFAULT_CMS_DATA.cases,
    columns: Array.isArray(parsed.columns) ? parsed.columns : DEFAULT_CMS_DATA.columns,
    consultations: Array.isArray(parsed.consultations)
      ? parsed.consultations
      : DEFAULT_CMS_DATA.consultations,
  };
}

class LocalStorageCmsRepository implements CmsRepository {
  load(): CmsDataState {
    if (typeof window === 'undefined') {
      return DEFAULT_CMS_DATA;
    }
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return DEFAULT_CMS_DATA;
      }
      const parsed = JSON.parse(raw) as Partial<CmsDataState>;
      return mergeWithDefaults(parsed);
    } catch {
      return DEFAULT_CMS_DATA;
    }
  }

  save(state: CmsDataState): void {
    if (typeof window === 'undefined') {
      return;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error('CMS 데이터 저장에 실패했습니다 (스토리지 용량 확인 필요):', error);
    }
  }

  reset(): CmsDataState {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(STORAGE_KEY);
    }
    return structuredClone(DEFAULT_CMS_DATA);
  }

  exportJson(state: CmsDataState): string {
    return JSON.stringify(state, null, 2);
  }

  importJson(rawJson: string): CmsDataState {
    const parsed = JSON.parse(rawJson) as Partial<CmsDataState>;
    const merged = mergeWithDefaults(parsed);
    this.save(merged);
    return merged;
  }
}

export const cmsRepository: CmsRepository = new LocalStorageCmsRepository();
