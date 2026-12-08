import { siteConfig } from '@/lib/siteConfig';

export default function AnnouncementBar() {
  return (
    <div className="dark-surface px-4 py-2 text-center" style={{ background: 'var(--sw-purple)', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
      <p className="text-[11px] sm:text-xs font-bold tracking-wide" style={{ color: 'var(--sw-lime)' }}>
        {siteConfig.announcement}
      </p>
    </div>
  );
}
