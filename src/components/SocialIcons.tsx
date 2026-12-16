import { SocialPlatform } from '../types/site';

export function HeaderMailIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#233357" />
      <path
        d="M6.5 8.2h11a.8.8 0 0 1 .8.8v6a.8.8 0 0 1-.8.8h-11a.8.8 0 0 1-.8-.8V9a.8.8 0 0 1 .8-.8zm0 1.4 5.5 3.6 5.5-3.6"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeaderSocialCircle({
  platform,
  className = 'w-5 h-5',
}: {
  platform: SocialPlatform;
  className?: string;
}) {
  if (platform === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="12" fill="#FFFFFF" />
        <path
          d="M13.3 18.5v-5.7h1.9l.3-2.2h-2.2V9.2c0-.6.2-1.1 1.1-1.1h1.2V6.1c-.2 0-.9-.1-1.7-.1-1.7 0-2.9 1-2.9 3v1.6H9.1v2.2H11v5.7h2.3z"
          fill="#6B533E"
        />
      </svg>
    );
  }
  if (platform === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="12" fill="#FFFFFF" />
        <rect
          x="7"
          y="7"
          width="10"
          height="10"
          rx="2.8"
          fill="none"
          stroke="#6B533E"
          strokeWidth="1.7"
        />
        <circle cx="12" cy="12" r="2.4" fill="none" stroke="#6B533E" strokeWidth="1.6" />
        <circle cx="14.9" cy="9.1" r="0.75" fill="#6B533E" />
      </svg>
    );
  }
  if (platform === 'tiktok') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="12" fill="#FFFFFF" />
        <path
          d="M13.9 6.5h1.9c.2 1.2 1 2.1 2.2 2.4v1.8c-.9 0-1.7-.3-2.3-.7v4.1c0 2-1.6 3.5-3.6 3.5s-3.5-1.5-3.5-3.5 1.5-3.5 3.5-3.5c.2 0 .4 0 .6.1v1.9c-.2-.1-.4-.1-.6-.1-.9 0-1.6.7-1.6 1.6s.7 1.6 1.6 1.6 1.8-.6 1.8-1.8V6.5z"
          fill="#6B533E"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#FFFFFF" />
      <rect x="6.2" y="8.2" width="11.6" height="7.6" rx="2.1" fill="#6B533E" />
      <polygon points="10.7,10.3 14.3,12 10.7,13.7" fill="#FFFFFF" />
    </svg>
  );
}

export function SocialOutlineEmblem({
  platform,
  className = 'w-32 h-32',
}: {
  platform: SocialPlatform;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <circle cx="60" cy="60" r="56" fill="rgba(21, 27, 51, 0.14)" stroke="#FFFFFF" strokeWidth="2.1" />
      {platform === 'facebook' && (
        <path
          d="M65.5 96V63.5h11l1.7-12.5H65.5v-8c0-3.6 1-6.1 6.2-6.1h6.6V25.7c-1.1-.2-5.1-.5-9.7-.5-9.6 0-16.1 5.8-16.1 16.5V51H41.8v12.5h10.7V96h13z"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
      )}
      {platform === 'instagram' && (
        <g fill="none" stroke="#FFFFFF" strokeWidth="2.1">
          <rect x="33" y="33" width="54" height="54" rx="15" />
          <circle cx="60" cy="60" r="13.5" />
          <circle cx="75.5" cy="44.5" r="2.8" fill="#FFFFFF" stroke="none" />
        </g>
      )}
      {platform === 'tiktok' && (
        <path
          d="M64 31h10c.9 7 5.8 11.7 12.5 12.8v9.8c-4.7-.2-9-1.7-12.5-4.3v20.2c0 10.6-8.4 18.8-19 18.8s-18.8-8.2-18.8-18.8 8.3-18.7 18.8-18.7c1.2 0 2.4.1 3.5.4v10.2c-1.1-.4-2.3-.7-3.5-.7-4.8 0-8.6 3.9-8.6 8.8s3.8 8.8 8.6 8.8c5.2 0 9-3.6 9-9.7V31z"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
      )}
      {platform === 'youtube' && (
        <g fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinejoin="round">
          <rect x="27" y="38" width="66" height="44" rx="13" />
          <polygon points="53,49 73,60 53,71" />
        </g>
      )}
    </svg>
  );
}

export function InstagramTileBadge({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <rect x="3" y="3" width="30" height="30" rx="8.5" fill="none" stroke="#FFFFFF" strokeWidth="2.8" />
      <circle cx="18" cy="18" r="7" fill="none" stroke="#FFFFFF" strokeWidth="2.6" />
      <circle cx="26.2" cy="9.8" r="1.9" fill="#FFFFFF" />
    </svg>
  );
}
