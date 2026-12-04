import { useEffect } from 'react';
import { FONT_PRESETS } from '../data/defaultCmsData';
import type {
  SeoSettings,
  SiteContentSettings,
  SocialLinksSettings,
  ThemeSettings,
} from '../types/cms';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function syncOptionalVerificationMeta(name: string, rawValue: string) {
  const value = rawValue.trim();
  const existing = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!value) {
    if (existing && existing.getAttribute('data-static-verification') !== 'true') {
      existing.remove();
    }
    return;
  }
  // Allow admin to paste either the raw token OR the full <meta ... content="..."> tag
  const contentMatch = value.match(/content=["']([^"']+)["']/i);
  const extractedToken = contentMatch ? contentMatch[1].trim() : value;
  upsertMeta('name', name, extractedToken);
}

function toAbsoluteUrl(urlOrPath: string, baseOrigin: string): string {
  const trimmed = urlOrPath.trim();
  if (!trimmed) return '';
  if (/^(https?:|data:)/i.test(trimmed)) return trimmed;
  const cleanOrigin = baseOrigin.replace(/\/+$/, '');
  const cleanPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return `${cleanOrigin}${cleanPath}`;
}

export function useThemeAndSeoSync(
  theme: ThemeSettings,
  seo: SeoSettings,
  content: SiteContentSettings,
  social?: SocialLinksSettings
) {
  // Real-time CSS variable sync for no-code color & typography customization
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--brand-primary', theme.primaryColor);
    root.style.setProperty('--brand-accent', theme.accentColor);
    root.style.setProperty('--brand-bg', theme.backgroundColor);

    const fontPreset =
      FONT_PRESETS.find((f) => f.id === theme.fontPreset) ?? FONT_PRESETS[0];
    root.style.setProperty('--font-heading', fontPreset.headingFont);
    root.style.setProperty('--font-body', fontPreset.bodyFont);
  }, [theme]);

  // Real-time <head> SEO, OpenGraph, Google/Naver verification, and JSON-LD sync
  useEffect(() => {
    const canonicalHref =
      seo.canonicalUrl.trim() || 'https://lawhs5.netlify.app/';
    const canonicalOrigin = (() => {
      try {
        return new URL(canonicalHref).origin;
      } catch {
        return 'https://lawhs5.netlify.app';
      }
    })();

    const resolvedTitle = seo.metaTitle.trim() || content.brandName;
    const resolvedOgImage = toAbsoluteUrl(seo.ogImageUrl, canonicalOrigin);
    const resolvedPortrait = toAbsoluteUrl(
      content.attorneyPortraitImage,
      canonicalOrigin
    );

    document.documentElement.lang = 'ko';
    document.title = resolvedTitle;

    upsertMeta('name', 'description', seo.metaDescription);
    upsertMeta('name', 'keywords', seo.metaKeywords);
    upsertMeta('name', 'robots', 'index, follow');

    // Google & Naver Search Console verification tags
    syncOptionalVerificationMeta(
      'google-site-verification',
      seo.googleSiteVerification || ''
    );
    syncOptionalVerificationMeta(
      'naver-site-verification',
      seo.naverSiteVerification || ''
    );

    // OpenGraph & Twitter Card tags
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:locale', 'ko_KR');
    upsertMeta('property', 'og:site_name', content.brandName);
    upsertMeta('property', 'og:url', canonicalHref);
    upsertMeta('property', 'og:title', resolvedTitle);
    upsertMeta('property', 'og:description', seo.metaDescription);
    if (resolvedOgImage) {
      upsertMeta('property', 'og:image', resolvedOgImage);
      upsertMeta('name', 'twitter:image', resolvedOgImage);
    }
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', resolvedTitle);
    upsertMeta('name', 'twitter:description', seo.metaDescription);

    // Canonical Link
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalHref);

    // SameAs links for structured data
    const sameAsLinks = [
      social?.naverBlogUrl,
      social?.kakaoChannelUrl,
      social?.youtubeUrl,
    ]
      .map((u) => (u || '').trim())
      .filter((u) => /^https?:\/\//i.test(u));

    // Sync Schema.org LegalService & Attorney JSON-LD (@graph)
    let ldScript = document.getElementById('lawfirm-jsonld') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'lawfirm-jsonld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }

    const baseId = canonicalHref.replace(/\/+$/, '');
    ldScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'LegalService',
          '@id': `${baseId}/#legalservice`,
          name: content.brandName,
          alternateName: content.brandSubName,
          url: canonicalHref,
          image: resolvedOgImage || undefined,
          description: seo.metaDescription,
          telephone: content.officePhone,
          email: content.officeEmail,
          address: {
            '@type': 'PostalAddress',
            streetAddress: content.officeAddress,
            addressLocality: '서초구',
            addressRegion: '서울특별시',
            addressCountry: 'KR',
          },
          areaServed: {
            '@type': 'Country',
            name: '대한민국',
          },
          serviceType: [
            '부동산 소송',
            '임대차·명도',
            '전세보증금 반환',
            '경매·배당이의',
          ],
          founder: {
            '@id': `${baseId}/#attorney`,
          },
          ...(sameAsLinks.length > 0 ? { sameAs: sameAsLinks } : {}),
        },
        {
          '@type': 'Attorney',
          '@id': `${baseId}/#attorney`,
          name: content.attorneyName,
          jobTitle: content.attorneyTitle,
          url: `${baseId}/#attorney`,
          image: resolvedPortrait || undefined,
          telephone: content.officePhone,
          email: content.officeEmail,
          address: {
            '@type': 'PostalAddress',
            streetAddress: content.officeAddress,
            addressLocality: '서초구',
            addressRegion: '서울특별시',
            addressCountry: 'KR',
          },
          knowsAbout: [
            '부동산 소송',
            '임대차·명도',
            '전세보증금 반환',
            '경매·배당이의',
            '매매계약 해제',
            '강제집행',
          ],
          worksFor: {
            '@id': `${baseId}/#legalservice`,
          },
          ...(sameAsLinks.length > 0 ? { sameAs: sameAsLinks } : {}),
        },
      ],
    });
  }, [seo, content, social]);
}
