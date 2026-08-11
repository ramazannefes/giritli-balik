import { SITE } from '../data/site';

export default function Logo({
  tone = 'light',
  compact = false,
}: {
  tone?: 'light' | 'dark';
  compact?: boolean;
}) {
  return (
    <span className="flex items-center gap-3">
      <span className="grid h-12 w-12 flex-none place-items-center overflow-hidden rounded-2xl bg-white p-1 shadow-chip ring-1 ring-deep/5 sm:h-[52px] sm:w-[52px]">
        <img
          src="/images/logo/new_logo.png"
          alt={`${SITE.name} logosu`}
          className="h-full w-full object-contain"
          loading="eager"
          decoding="async"
        />
      </span>
      {!compact && (
        <span className="leading-none">
          <strong
            className={`block font-display text-[21px] font-semibold tracking-[0.04em] ${
              tone === 'light' ? 'text-deep' : 'text-ivory'
            }`}
          >
            GİRİTLİ
          </strong>
          <span
            className={`mt-1 block text-[10px] font-semibold uppercase tracking-[0.32em] ${
              tone === 'light' ? 'text-terra' : 'text-terra2'
            }`}
          >
            Balık Restaurant
          </span>
        </span>
      )}
    </span>
  );
}
