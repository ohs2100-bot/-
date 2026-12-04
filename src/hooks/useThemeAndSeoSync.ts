import { useEffect } from 'react';
import { FONT_PRESETS } from '../data/defaultCmsData';
import type { SeoSettings, SiteContentSettings, ThemeSettings } from '../types/cms';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useThemeAndSeoSync(
  theme: ThemeSettings,
  seo: SeoSettings,
  content: SiteContentSettings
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

  // Real-time <head> SEO & OpenGraph & JSON-LD metadata sync
  useEffect(() => {
    document.title = seo.metaTitle || content.brandName;
    upsertMeta('name', 'description', seo.metaDescription);
    upsertMeta('name', 'keywords', seo.metaKeywords);
    upsertMeta('property', 'og:title', seo.metaTitle);
    upsertMeta('property', 'og:description', seo.metaDescription);
    upsertMeta('property', 'og:site_name', content.brandName);
    if (seo.ogImageUrl) {
      upsertMeta('property', 'og:image', seo.ogImageUrl);
      upsertMeta('name', 'twitter:image', seo.ogImageUrl);
    }
    upsertMeta('name', 'twitter:title', seo.metaTitle);
    upsertMeta('name', 'twitter:description', seo.metaDescription);

    // Dynamic canonical link & og:url
    const currentUrl = `${window.location.origin}${window.location.pathname}`;
    upsertMeta('property', 'og:url', currentUrl);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', currentUrl);

    // Sync Schema.org LegalService JSON-LD
    let ldScript = document.getElementById('lawfirm-jsonld') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'lawfirm-jsonld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'LegalService',
      name: content.brandName,
      alternateName: content.brandSubName,
      description: seo.metaDescription,
      telephone: content.officePhone,
      email: content.officeEmail,
      url: currentUrl,
      image: seo.ogImageUrl,
      address: {
        '@type': 'PostalAddress',
        streetAddress: content.officeAddress,
        addressLocality: '서초구',
        addressRegion: '서울특별시',
        addressCountry: 'KR',
      },
      areaServed: 'KR',
    });
  }, [seo, content]);
}
