import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useLang } from '../context/LangContext';
import { GALLERY, SAFE_POOL } from '../data/site';
import SmartImg from '../lib/media';
import Reveal from './Reveal';

export default function Gallery() {
  const { lang, L } = useLang();
  const [index, setIndex] = useState<number | null>(null);
  const open = index !== null;

  const step = useCallback((dir: number) => {
    setIndex((i) => (i === null ? i : (i + dir + GALLERY.length) % GALLERY.length));
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.classList.add('no-scroll');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIndex(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('no-scroll');
      window.removeEventListener('keydown', onKey);
    };
  }, [open, step]);

  return (
    <section id="galeri" className="bg-ivory py-24 lg:py-32">
      <div className="container-x">
        <div className="text-center">
          <Reveal>
            <span className="kicker kicker--center">{lang === 'tr' ? 'Galeri' : 'Gallery'}</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 font-display text-[clamp(2.2rem,5vw,3.5rem)] text-deep">
              Mudanya’dan <span className="italic text-terra">{lang === 'tr' ? 'Kareler' : 'Moments'}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-body">
              {lang === 'tr'
                ? 'Deniz, tabak ve sofralarımızdan anlar. Fotoğraflara dokun ve büyüt.'
                : 'Moments from the sea, the plate and our tables. Tap and enlarge.'}
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:gap-7">
          {GALLERY.map((g, i) => (
            <Reveal
              key={i}
              delay={(i % 3) * 0.08}
              className={g.span ? 'md:col-span-2' : undefined}
            >
              <button
                onClick={() => setIndex(i)}
                className="group relative block w-full overflow-hidden rounded-2xl text-left shadow-chip"
                aria-label={`${lang === 'tr' ? 'Görseli büyüt' : 'Enlarge'}: ${L(g.caption)}`}
              >
                <SmartImg
                  src={g.src[0]}
                  fallbacks={g.src.slice(1)}
                  alt={g.alt}
                  className={`w-full object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-[1.06] ${
                    g.span ? 'aspect-[4/3]' : 'aspect-[3/4] md:aspect-square'
                  }`}
                  width={1100}
                />
                <span className="absolute inset-0 bg-gradient-to-t from-deep/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2 text-left opacity-0 transition-all duration-500 group-hover:opacity-100" style={{ transform: 'translateY(8px)' }}>
                  <span className="text-[13px] font-medium leading-snug text-ivory">{L(g.caption)}</span>
                  <Expand className="h-4 w-4 flex-none text-terra2" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && index !== null && (
          <motion.div
            className="fixed inset-0 z-[1500] flex items-center justify-center bg-deep/94 p-4 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lang === 'tr' ? 'Görsel önizleme' : 'Image preview'}
          >
            <button
              onClick={() => setIndex(null)}
              className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full border border-ivory/20 text-ivory transition-colors hover:border-terra2 hover:text-terra2"
              aria-label={lang === 'tr' ? 'Kapat' : 'Close'}
            >
              <X className="h-6 w-6" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-ivory/20 text-ivory transition-colors hover:border-terra2 hover:text-terra2 sm:left-6"
              aria-label={lang === 'tr' ? 'Önceki görsel' : 'Previous image'}
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-ivory/20 text-ivory transition-colors hover:border-terra2 hover:text-terra2 sm:right-6"
              aria-label={lang === 'tr' ? 'Sonraki görsel' : 'Next image'}
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <motion.figure
              key={index}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.2, 0.65, 0.3, 1] }}
              className="max-h-[82vh] max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="overflow-hidden rounded-2xl shadow-card">
                <SmartImg
                  src={GALLERY[index].src[0]}
                  fallbacks={[...GALLERY[index].src.slice(1), ...SAFE_POOL]}
                  alt={GALLERY[index].alt}
                  className="max-h-[70vh] w-auto rounded-2xl object-contain"
                  width={1800}
                />
              </div>
              <figcaption className="mt-4 text-center">
                <p className="text-[15px] text-ivory">{L(GALLERY[index].caption)}</p>
                <p className="mt-1 text-[12px] tracking-[0.2em] text-ivory/50">
                  {index + 1} / {GALLERY.length}
                </p>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
