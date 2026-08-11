import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, CalendarCheck2, ChevronDown, MapPin, Waves } from 'lucide-react';
import { useRef } from 'react';
import { useLang } from '../context/LangContext';
import { HERO_IMAGES, SITE } from '../data/site';
import { useOpenStatus } from '../hooks/useOpenStatus';
import SmartImg from '../lib/media';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.2, 0.65, 0.3, 1] as const } },
};

const TICKER = [
  'Marmara’nın Balığı',
  'Ege’nin Tazeliği',
  'Girit’in Zarafeti',
  'Mudanya’nın Sofrası',
  'Denize Karşı',
  '1924 Giritli Zeytinyağı',
];

export default function Hero({ started }: { started: boolean }) {
  const reduce = useReducedMotion();
  const { lang, L } = useLang();
  const { open } = useOpenStatus();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const textY = useTransform(scrollY, [0, 800], [0, 60]);
  const imgY = useTransform(scrollY, [0, 800], [0, 90]);
  const fade = useTransform(scrollY, [0, 620], [1, 0]);

  const openLabel = lang === 'tr' ? 'Bugün açık' : 'Open today';
  const closeLabel = lang === 'tr' ? 'Bugün kapalı' : 'Closed today';
  const hoursLabel = `${SITE.hours.open} – ${SITE.hours.close}`;

  return (
    <section id="anasayfa" className="relative overflow-hidden bg-ivory">
      {/* yumuşak ortam ışıkları */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_520px_at_82%_0%,rgba(23,56,95,0.06),transparent_60%),radial-gradient(760px_520px_at_-6%_88%,rgba(188,106,65,0.05),transparent_58%)]"
      />

      <div className="container-x relative z-10 pb-24 pt-40 lg:min-h-[100svh] lg:pb-28 lg:pt-44">
        <div className="grid items-center gap-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-20">
          {/* SOL: editorial tipografi */}
          <motion.div style={reduce ? undefined : { y: textY, opacity: fade }}>
            <motion.div variants={container} initial={reduce ? undefined : 'hidden'} animate={started ? 'show' : undefined}>
              <motion.div variants={item} className="inline-flex items-center gap-2.5 rounded-full border border-deep/12 bg-white/60 px-4 py-2 text-[11.5px] font-semibold uppercase tracking-[0.22em] text-deep shadow-chip">
                <MapPin className="h-3.5 w-3.5 text-terra" strokeWidth={2} />
                Mudanya · Bursa
                <span className="text-sand3">/</span>
                <Waves className="h-3.5 w-3.5 text-navy" strokeWidth={2} />
                Marmara Denizi
              </motion.div>

              <motion.h1
                variants={item}
                className="mt-8 font-display font-semibold leading-[0.98] tracking-[-0.01em] text-deep"
                style={{ fontSize: 'clamp(3.4rem, 8vw, 7rem)' }}
              >
                GİRİTLİ
                <span className="mt-1 block italic text-terra" style={{ fontSize: 'clamp(2.2rem, 5vw, 4.4rem)' }}>
                  Balık Restaurant
                </span>
              </motion.h1>

              <motion.p variants={item} className="mt-8 max-w-md text-[15.5px] leading-[1.9] text-body">
                {lang === 'tr'
                  ? 'Mudanya kıyısında, Girit mirası ve Ege tazeliğinin buluştuğu butik bir deniz sofrası. Günlük taze balık, zeytinyağlılar ve denize karşı zarif bir akşam.'
                  : 'A boutique seaside table in Mudanya where Giritli heritage meets Aegean freshness. Daily-caught fish, olive-oil classics and an elegant evening by the sea.'}
              </motion.p>

              <motion.div variants={item} className="mt-11 flex flex-wrap items-center gap-4">
                <a href="#menu" className="btn btn--terra px-8 py-4 text-[13px] uppercase tracking-[0.18em]">
                  {lang === 'tr' ? 'Menüyü Keşfet' : 'Explore the Menu'}
                  <ArrowRight className="h-4 w-4" />
                </a>
                <button onClick={() => document.getElementById('rezervasyon')?.scrollIntoView({ behavior: 'smooth' })} className="btn btn--navy px-7 py-4 text-[13px] uppercase tracking-[0.18em]">
                  <CalendarCheck2 className="h-4 w-4" />
                  {lang === 'tr' ? 'Rezervasyon' : 'Reservation'}
                </button>
              </motion.div>

              {/* editorial hairline stats */}
              <motion.div variants={item} className="mt-14 flex max-w-xl flex-wrap items-center gap-x-10 gap-y-6">
                {[
                  { v: '1924', l: lang === 'tr' ? 'Giritli Mirası' : 'Giritli Heritage' },
                  { v: '%100', l: lang === 'tr' ? 'Günlük Taze' : 'Daily Fresh' },
                  { v: '02:00', l: lang === 'tr' ? 'Geceye Kadar Açık' : 'Open Till Late' },
                ].map((s, i) => (
                  <div key={s.v} className={i > 0 ? 'border-l border-deep/12 pl-10' : undefined}>
                    <p className="font-display text-[30px] font-medium leading-none text-navy">{s.v}</p>
                    <p className="mt-2 text-[10.5px] uppercase tracking-[0.22em] text-sand3">{s.l}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>

          {/* SAĞ: çerçeveli deniz görseli */}
          <motion.div
            ref={ref}
            style={reduce ? undefined : { y: imgY }}
            initial={reduce ? undefined : { opacity: 0, scale: 1.04, y: 40 }}
            animate={started ? { opacity: 1, scale: 1, y: 0 } : undefined}
            transition={{ duration: 1.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="group relative overflow-hidden rounded-[28px] shadow-card ring-1 ring-deep/5">
              <SmartImg
                src={HERO_IMAGES[0]}
                fallbacks={HERO_IMAGES.slice(1)}
                alt={lang === 'tr' ? 'Mudanya kıyısında deniz' : 'The sea at Mudanya'}
                className="aspect-[4/5] w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-[1.04]"
                loading="eager"
                width={1200}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep/45 via-transparent to-deep/5" />

              {/* üst bilgi çipi */}
              <div className="absolute left-5 top-5 flex items-center gap-2.5 rounded-full bg-white/92 px-4 py-2 shadow-chip backdrop-blur">
                <span className={`h-2 w-2 flex-none rounded-full ${open ? 'bg-[#5fbf6a]' : 'bg-[#e2725b]'} animate-pulse`} />
                <span className="text-[11.5px] font-semibold text-deep">
                  {open ? openLabel : closeLabel}
                  <span className="ml-2 font-normal text-sand3">· {hoursLabel}</span>
                </span>
              </div>

              {/* alt bilgi çipi */}
              <div className="absolute bottom-5 right-5 rounded-full bg-white/92 px-4 py-2 shadow-chip backdrop-blur">
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-terra">
                  {lang === 'tr' ? 'Denize Karşı' : 'By the Sea'}
                </span>
              </div>
            </div>

            {/* yüzen dekoratif dalga */}
            <div aria-hidden className="pointer-events-none absolute -bottom-6 -left-6 -z-10 hidden opacity-40 lg:block">
              <svg width="120" height="80" viewBox="0 0 120 80" fill="none">
                <path d="M2 62 C 20 44, 34 44, 52 58 C 70 72, 84 72, 118 46" stroke="#17385f" strokeWidth="2" strokeLinecap="round" />
                <path d="M2 40 C 20 22, 34 22, 52 36 C 70 50, 84 50, 118 24" stroke="#bc6a41" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>

      {/* scroll hint */}
      <motion.a
        href="#hikaye"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector('#hikaye')?.scrollIntoView({ behavior: 'smooth' });
        }}
        className="absolute bottom-24 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2.5 text-[10px] uppercase tracking-[0.32em] text-sand3 transition-colors hover:text-terra lg:flex"
        initial={{ opacity: 0 }}
        animate={started ? { opacity: 1 } : undefined}
        transition={{ delay: 1.4, duration: 0.8 }}
        aria-label={lang === 'tr' ? 'Aşağı kaydır' : 'Scroll down'}
      >
        {lang === 'tr' ? 'Keşfet' : 'Explore'}
        <ChevronDown className="h-4 w-4 animate-bounce text-terra" />
      </motion.a>

      {/* editorial ticker şeridi */}
      <div className="relative z-10 border-y border-deep/10 bg-deep py-4 text-ivory">
        <div className="flex overflow-hidden whitespace-nowrap">
          <div className="flex shrink-0 animate-wave-glide items-center gap-10 pr-10">
            {[...TICKER, ...TICKER].map((t, i) => (
              <span key={i} className="flex items-center gap-10 text-[12.5px] font-medium uppercase tracking-[0.3em] text-ivory/80">
                {t}
                <Waves className="h-3.5 w-3.5 text-terra2" strokeWidth={2} />
              </span>
            ))}
          </div>
          <div aria-hidden className="flex shrink-0 animate-wave-glide items-center gap-10 pr-10">
            {[...TICKER, ...TICKER].map((t, i) => (
              <span key={i} className="flex items-center gap-10 text-[12.5px] font-medium uppercase tracking-[0.3em] text-ivory/80">
                {t}
                <Waves className="h-3.5 w-3.5 text-terra2" strokeWidth={2} />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
