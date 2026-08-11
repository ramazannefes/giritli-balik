import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, UtensilsCrossed, X, ZoomIn } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useLang } from '../context/LangContext';
import { MENU, SITE, menuImage, type MenuItem } from '../data/site';
import { useNavbarHide } from '../hooks/useScrollState';
import SmartImg from '../lib/media';
import Reveal from './Reveal';

function Price({ item }: { item: MenuItem }) {
  const { lang } = useLang();
  return (
    <div>
      <p className="font-display text-[clamp(1.7rem,3vw,2.1rem)] font-medium text-terra">{item.price}</p>
      {item.note && (
        <p className="mt-1.5 text-[12px] uppercase tracking-[0.14em] text-sand3">
          {lang === 'tr' ? item.note.tr : item.note.en}
        </p>
      )}
    </div>
  );
}

function ItemRow({
  item,
  catId,
  index,
  featured,
  onOpen,
}: {
  item: MenuItem;
  catId: string;
  index: number;
  featured?: boolean;
  onOpen: () => void;
}) {
  const { lang, L } = useLang();
  const reverse = index % 2 === 1;

  return (
    <Reveal delay={featured ? 0 : (index % 2) * 0.05}>
      <article className="group grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <button
          onClick={onOpen}
          className={`relative block w-full overflow-hidden rounded-2xl text-left shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-terra ${
            reverse ? 'lg:order-2' : ''
          }`}
          aria-label={`${L(item.name)} — ${item.price} (${lang === 'tr' ? 'büyüt' : 'enlarge'})`}
        >
          <SmartImg
            src={menuImage(catId, index)}
            fallbacks={menuImage(catId, index + 1) === menuImage(catId, index) ? [] : [menuImage(catId, index + 1)]}
            alt={L(item.name)}
            className={`w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05] ${
              featured ? 'aspect-[16/10] lg:aspect-[21/11]' : 'aspect-[4/3] lg:aspect-[16/11]'
            }`}
            width={1400}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep/40 via-transparent to-transparent" />
          <span className="absolute left-5 top-5 font-display text-[15px] italic text-ivory/90">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-ivory/25 bg-deep/30 text-ivory opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:opacity-100">
            <ZoomIn className="h-4 w-4" />
          </span>
          <span className="absolute bottom-5 left-5 rounded-full bg-white/92 px-4 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-deep opacity-0 backdrop-blur transition-all duration-500 group-hover:opacity-100">
            {lang === 'tr' ? 'Büyütmek için tıkla' : 'Click to enlarge'}
          </span>
        </button>

        <div className={`${reverse ? 'lg:order-1' : ''}`}>
          {item.badge && (
            <span className="mb-4 inline-flex items-center rounded-full bg-terra-soft px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-terra">
              {L(item.badge)}
            </span>
          )}
          <h3
            className={`font-display font-semibold leading-tight text-deep transition-colors duration-300 group-hover:text-terra ${
              featured ? 'text-[clamp(2rem,4.4vw,3.2rem)]' : 'text-[clamp(1.7rem,3.4vw,2.5rem)]'
            }`}
          >
            {L(item.name)}
          </h3>
          <p className="mt-4 max-w-lg text-[14.5px] leading-[1.85] text-body">{L(item.desc)}</p>
          <div className="mt-6">
            <Price item={item} />
          </div>
          {featured && (
            <p className="mt-6 flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-sand3">
              <UtensilsCrossed className="h-3.5 w-3.5 text-terra" />
              {lang === 'tr' ? 'Tadım ve paylaşım için tasarlandı' : 'Designed for tasting and sharing'}
            </p>
          )}
        </div>
      </article>
    </Reveal>
  );
}

function MenuLightbox({
  catId,
  catLabel,
  items,
  index,
  onNavigate,
  onClose,
}: {
  catId: string;
  catLabel: string;
  items: MenuItem[];
  index: number;
  onNavigate: (i: number) => void;
  onClose: () => void;
}) {
  const { lang, L } = useLang();
  const [dir, setDir] = useState(1);
  const item = items[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setDir(1);
        onNavigate(index + 1);
      }
      if (e.key === 'ArrowLeft') {
        setDir(-1);
        onNavigate(index - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, onClose, onNavigate]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[1500] flex items-center justify-center overflow-y-auto bg-deep/94 p-4 backdrop-blur-xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${L(item.name)} — ${item.price}`}
    >
      <button
        onClick={onClose}
        className="absolute right-5 top-5 z-20 grid h-12 w-12 place-items-center rounded-full border border-ivory/20 text-ivory transition-colors hover:border-terra2 hover:text-terra2"
        aria-label={lang === 'tr' ? 'Kapat' : 'Close'}
      >
        <X className="h-6 w-6" />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          setDir(-1);
          onNavigate(index - 1);
        }}
        className="absolute left-3 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-ivory/20 bg-deep/40 text-ivory transition-colors hover:border-terra2 hover:text-terra2 lg:left-6 lg:h-14 lg:w-14"
        aria-label={lang === 'tr' ? 'Önceki ürün' : 'Previous item'}
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          setDir(1);
          onNavigate(index + 1);
        }}
        className="absolute right-3 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-ivory/20 bg-deep/40 text-ivory transition-colors hover:border-terra2 hover:text-terra2 lg:right-6 lg:h-14 lg:w-14"
        aria-label={lang === 'tr' ? 'Sonraki ürün' : 'Next item'}
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      <div className="relative z-10 my-auto w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={index}
            initial={{ opacity: 0, x: dir * 56, scale: 0.985 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: dir * -56, scale: 0.985 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="grid overflow-hidden rounded-3xl bg-ivory shadow-card lg:grid-cols-[1.15fr_1fr]"
          >
            <div className="relative min-h-[260px] overflow-hidden lg:min-h-[440px]">
              <SmartImg
                src={menuImage(catId, index)}
                fallbacks={menuImage(catId, index + 1) === menuImage(catId, index) ? [] : [menuImage(catId, index + 1)]}
                alt={L(item.name)}
                className="absolute inset-0 h-full w-full object-cover"
                width={1800}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep/30 to-transparent" />
              <span className="absolute bottom-4 left-5 rounded-full bg-white/92 px-4 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-deep shadow-chip backdrop-blur">
                {catLabel}
              </span>
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
              {item.badge && (
                <span className="mb-4 inline-flex w-fit items-center rounded-full bg-terra-soft px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-terra">
                  {L(item.badge)}
                </span>
              )}
              <h3 className="font-display text-[clamp(2rem,4.2vw,3rem)] font-semibold leading-tight text-deep">
                {L(item.name)}
              </h3>
              <p className="mt-4 text-[14.5px] leading-[1.9] text-body">{L(item.desc)}</p>
              <div className="mt-7">
                <Price item={item} />
              </div>
              <p className="mt-9 border-t border-deep/10 pt-4 text-[11px] uppercase tracking-[0.24em] text-sand3">
                {index + 1} / {items.length}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function MenuSection() {
  const { lang, L } = useLang();
  const { hidden: navHidden } = useNavbarHide();
  const [cat, setCat] = useState(MENU[0].id);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const active = MENU.find((c) => c.id === cat) ?? MENU[0];

  const scrollRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLButtonElement>(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(false);

  const updateEdges = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setShowLeft(el.scrollLeft > 4);
    setShowRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateEdges();
    const el = scrollRef.current;
    if (!el) return;
    const ro = new ResizeObserver(updateEdges);
    ro.observe(el);
    el.addEventListener('scroll', updateEdges, { passive: true });
    window.addEventListener('resize', updateEdges);
    return () => {
      ro.disconnect();
      el.removeEventListener('scroll', updateEdges);
      window.removeEventListener('resize', updateEdges);
    };
  }, [updateEdges]);

  // Desktop: fare tekerleğini yatay kaydırmaya çevir
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // pinç/zoom'u bozma
      if (el.scrollWidth <= el.clientWidth + 4) return; // taşma yoksa sayfa normal kayar
      if (Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return; // trackpad yatay kaydırma native çalışır
      const atStart = el.scrollLeft <= 0 && e.deltaY < 0;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 && e.deltaY > 0;
      if (atStart || atEnd) return; // sınırda sayfa normal kaymaya devam etsin
      e.preventDefault();
      const factor = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
      el.scrollLeft += e.deltaY * factor;
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  // Aktif kategori seçildiğinde görünür alana kaydır
  useEffect(() => {
    const el = scrollRef.current;
    const btn = activeRef.current;
    if (!el || !btn) return;
    const target = btn.offsetLeft - el.clientWidth / 2 + btn.clientWidth / 2;
    el.scrollTo({ left: Math.max(0, target), behavior: 'smooth' });
  }, [cat]);

  useEffect(() => {
    setOpenIndex(null);
  }, [cat]);

  return (
    <section id="menu" className="relative bg-ivory2 py-28 lg:py-40">
      <div className="container-x">
        <div className="text-center">
          <Reveal>
            <span className="kicker kicker--center">{lang === 'tr' ? 'Menümüz' : 'Our Menu'}</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-display text-[clamp(2.3rem,5.4vw,3.6rem)] text-deep">
              Denizden Gelen <span className="italic text-terra">{lang === 'tr' ? 'Katalog' : 'Catalogue'}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-[1.9] text-body">
              {lang === 'tr'
                ? 'Günlük taze balık, zeytinyağlılar ve Girit mirası mezeler. Fotoğraflara dokunarak tabakları yakından inceleyebilirsiniz.'
                : 'Daily-fresh fish, olive-oil classics and Giritli meze. Tap any photograph to explore the plate in detail.'}
            </p>
          </Reveal>
        </div>
      </div>

      {/* sticky kategori navigasyonu — yatay kaydırılabilir */}
      <div
        className={`sticky z-40 border-b border-deep/8 bg-ivory2/95 backdrop-blur transition-all duration-300 ${
          navHidden ? 'top-0' : 'top-[98px]'
        }`}
        role="tablist"
        aria-orientation="horizontal"
        aria-label={lang === 'tr' ? 'Menü kategorileri' : 'Menu categories'}
      >
        <div className="relative mx-auto max-w-[1240px]">
          <div
            ref={scrollRef}
            className="flex w-full flex-nowrap gap-2 overflow-x-auto overflow-y-hidden py-4 pl-[clamp(1.25rem,5vw,5rem)] pr-[clamp(3rem,7vw,5rem)] no-scrollbar [overscroll-behavior-x:contain]"
          >
            {MENU.map((c) => {
              const isActive = c.id === cat;
              return (
                <button
                  key={c.id}
                  ref={isActive ? activeRef : undefined}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setCat(c.id)}
                  className={`relative flex-none whitespace-nowrap shrink-0 rounded-full px-5 py-2.5 text-[12.5px] font-semibold uppercase tracking-[0.12em] transition-colors duration-300 ${
                    isActive
                      ? 'text-ivory'
                      : 'border border-deep/15 bg-white/60 text-deep/70 hover:border-terra/50 hover:text-terra'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="cat-active-pill"
                      className="absolute inset-0 rounded-full bg-deep shadow-navy"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{L(c.label)}</span>
                  <span className={`relative z-10 ml-2 text-[10px] ${isActive ? 'text-terra2' : 'text-sand3'}`}>
                    {String(c.items.length).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>

          {showLeft && (
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-ivory2 to-transparent sm:w-16"
            />
          )}
          {showRight && (
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-ivory2 to-transparent sm:w-16"
            />
          )}
        </div>
      </div>

      <div className="container-x pt-12">
        {active.note && (
          <Reveal>
            <p className="mx-auto mb-14 max-w-2xl border-l-2 border-terra/40 pl-5 text-[13.5px] italic leading-relaxed text-sand3">
              {lang === 'tr' ? active.note.tr : active.note.en}
            </p>
          </Reveal>
        )}

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.45, ease: [0.2, 0.65, 0.3, 1] }}
            className="space-y-24 lg:space-y-28"
          >
            {active.items.map((it, i) => (
              <ItemRow
                key={`${active.id}-${it.name.tr}`}
                item={it}
                catId={active.id}
                index={i}
                featured={i === 0}
                onOpen={() => setOpenIndex(i)}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        <Reveal delay={0.15}>
          <div className="mt-24 border-t border-deep/10 pt-8 text-center">
            <p className="text-[13px] leading-relaxed text-sand3">
              {lang === 'tr'
                ? '* Fiyatlarımıza KDV dahildir. Fotoğraflara tıklayarak ürünleri büyütebilirsiniz. Güncel fiyatlar ve özel gün menüleri için'
                : '* Prices include KDV. Click photographs to enlarge. For updated prices and special menus, please call'}
              {' '}
              <a href={`tel:${SITE.phoneTel}`} className="font-semibold text-terra underline underline-offset-4 transition-colors hover:text-terra2">
                {SITE.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <MenuLightbox
            catId={active.id}
            catLabel={L(active.label)}
            items={active.items}
            index={openIndex}
            onNavigate={(i) => setOpenIndex((i + active.items.length) % active.items.length)}
            onClose={() => setOpenIndex(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
