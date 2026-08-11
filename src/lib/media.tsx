import { useState } from 'react';

const cache = new Map<string, boolean>();

async function headOk(src: string): Promise<boolean> {
  const hit = cache.get(src);
  if (hit !== undefined) return hit;
  try {
    const r = await fetch(src, { method: 'HEAD' });
    const ct = r.headers.get('content-type') || '';
    const ok = r.ok && ct.startsWith('image/');
    cache.set(src, ok);
    return ok;
  } catch {
    cache.set(src, false);
    return false;
  }
}

export async function resolveMedia(candidates: string[], fallback: string): Promise<string> {
  for (const c of candidates) {
    if (await headOk(c)) return c;
  }
  return fallback;
}

// SRC'yi deneyen, başarısız olursa sıradaki adaya düşen güvenli görsel bileşeni.
type SmartImgProps = {
  src: string;
  fallbacks?: string[];
  alt?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  width?: number;
  sizes?: string;
  onClick?: () => void;
};

export default function SmartImg({
  src,
  fallbacks = [],
  alt = '',
  className,
  loading = 'lazy',
  width,
  sizes,
  onClick,
}: SmartImgProps) {
  const [idx, setIdx] = useState(0);
  const chain = [src, ...fallbacks];
  const cur = chain[Math.min(idx, chain.length - 1)];
  const query = width ? `&w=${width}` : '';

  return (
    <img
      src={cur + query}
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
      sizes={sizes}
      onClick={onClick}
      onError={() => setIdx((i) => i + 1)}
    />
  );
}
