type IconProps = {
  className?: string;
};

export function AppleMark({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M11.2 8.6c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.6-1.3-.1-2.5.8-3.1.8-.7 0-1.7-.7-2.8-.7-1.4 0-2.8.9-3.5 2.2-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.2 2.7 2.1 1.1 0 1.5-.7 2.8-.7s1.6.7 2.8.7c1.2 0 1.9-1 2.6-2 .8-1.2 1.2-2.3 1.2-2.4-.1 0-2.3-.9-2.3-3.8zm-2.1-6.1c.6-.7 1-1.7.9-2.7-1 0-2.1.6-2.8 1.4-.6.7-1.1 1.7-.9 2.6 1.1.1 2.2-.5 2.8-1.3z"
      />
    </svg>
  );
}

export function SearchMark({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="7" cy="7" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10.2 10.2L13.4 13.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function DriveIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="driveFace" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f4f4f2" />
          <stop offset="1" stopColor="#c8c8c4" />
        </linearGradient>
        <linearGradient id="driveSide" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#b8b8b4" />
          <stop offset="1" stopColor="#8e8e8a" />
        </linearGradient>
      </defs>
      <path fill="url(#driveSide)" d="M8 22h48l-4 26H12z" />
      <rect x="8" y="14" width="48" height="16" rx="2" fill="url(#driveFace)" />
      <rect x="12" y="18" width="18" height="6" rx="1" fill="#6d6d6a" opacity="0.35" />
      <circle cx="48" cy="22" r="2.2" fill="#4a4a48" />
      <circle cx="48" cy="22" r="0.8" fill="#d8d8d4" />
    </svg>
  );
}

export function NotesIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <rect x="12" y="8" width="40" height="48" rx="3" fill="#f6e27a" />
      <rect x="12" y="8" width="40" height="12" fill="#e8c84a" />
      <path d="M20 28h24M20 36h24M20 44h16" stroke="#7a6a28" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function MailIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <rect x="8" y="16" width="48" height="32" rx="3" fill="#f2f2f0" stroke="#3a3a38" strokeWidth="1.5" />
      <path d="M8 20l24 16 24-16" fill="none" stroke="#3a3a38" strokeWidth="1.5" />
    </svg>
  );
}

export function FinderIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="finderFace" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#c9e4f7" />
          <stop offset="1" stopColor="#5a9fd4" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="26" fill="url(#finderFace)" />
      <path d="M18 28c4-10 24-10 28 0" fill="#1a1a18" />
      <path d="M20 38c4 8 20 8 24 0" fill="none" stroke="#1a1a18" strokeWidth="2.4" />
      <circle cx="24" cy="30" r="2.2" fill="#f7f7f5" />
      <circle cx="40" cy="30" r="2.2" fill="#f7f7f5" />
    </svg>
  );
}

export function SiteIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <rect x="8" y="12" width="48" height="40" rx="3" fill="#f7f7f5" stroke="#222" strokeWidth="1.6" />
      <rect x="8" y="12" width="48" height="10" fill="#d8d8d4" stroke="#222" strokeWidth="1.6" />
      <circle cx="14" cy="17" r="1.6" fill="#c45c4a" />
      <circle cx="19" cy="17" r="1.6" fill="#d4b24a" />
      <circle cx="24" cy="17" r="1.6" fill="#6aa36a" />
      <path d="M16 32h20M16 38h14" stroke="#222" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
