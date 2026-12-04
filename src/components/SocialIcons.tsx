import type { SocialLinksSettings } from '../types/cms';

export interface ActiveSocialChannel {
  key: keyof SocialLinksSettings;
  label: string;
  shortLabel: string;
  url: string;
  bgColor: string;
  textColor: string;
}

export function getActiveSocialChannels(social: SocialLinksSettings): ActiveSocialChannel[] {
  const list: ActiveSocialChannel[] = [];
  if (social.kakaoChannelUrl.trim()) {
    list.push({
      key: 'kakaoChannelUrl',
      label: '카카오톡 채널 상담',
      shortLabel: '카톡',
      url: social.kakaoChannelUrl.trim(),
      bgColor: '#FEE500',
      textColor: '#191919',
    });
  }
  if (social.naverTalkTalkUrl.trim()) {
    list.push({
      key: 'naverTalkTalkUrl',
      label: '네이버 톡톡 문의',
      shortLabel: '톡톡',
      url: social.naverTalkTalkUrl.trim(),
      bgColor: '#03C75A',
      textColor: '#FFFFFF',
    });
  }
  if (social.naverBlogUrl.trim()) {
    list.push({
      key: 'naverBlogUrl',
      label: '네이버 법률 블로그',
      shortLabel: '블로그',
      url: social.naverBlogUrl.trim(),
      bgColor: '#03C75A',
      textColor: '#FFFFFF',
    });
  }
  if (social.youtubeUrl.trim()) {
    list.push({
      key: 'youtubeUrl',
      label: '유튜브 법률 채널',
      shortLabel: '유튜브',
      url: social.youtubeUrl.trim(),
      bgColor: '#DC2626',
      textColor: '#FFFFFF',
    });
  }
  return list;
}

export function SocialChannelIcon({
  channelKey,
  className = 'w-4 h-4',
}: {
  channelKey: keyof SocialLinksSettings;
  className?: string;
}) {
  switch (channelKey) {
    case 'kakaoChannelUrl':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 3C6.48 3 2 6.58 2 11c0 2.83 1.85 5.31 4.65 6.72l-1.1 4.02c-.08.28.24.51.49.35l4.75-3.15c.39.04.8.06 1.21.06 5.52 0 10-3.58 10-8s-4.48-8-10-8Z" />
        </svg>
      );
    case 'naverTalkTalkUrl':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-6.5L8 21.5V18H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm4 6v2h8v-2H8Zm0-3v2h5V7H8Z" />
        </svg>
      );
    case 'naverBlogUrl':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M5 4h4.2l5.6 8.3V4H19v16h-4.2L9.2 11.7V20H5V4Z" />
        </svg>
      );
    case 'youtubeUrl':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8ZM10 15.1V8.9l5.2 3.1-5.2 3.1Z" />
        </svg>
      );
  }
}
