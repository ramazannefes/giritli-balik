import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, CalendarCheck2, ChevronDown, Waves } from 'lucide-react';
import { useState } from 'react';
import { useLang } from '../context/LangContext';
import { HERO_IMAGES } from '../data/site';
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

// Sağ kolonu dolduran, kenar payı bırakmayan hero videosu.
// Video yüklenemezse görsele düşer.
function HeroVideo() {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <SmartImg
        src={HERO_IMAGES[0]}
        fallbacks={HERO_IMAGES.slice(1)}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
        width={1800}
      />
    );
  }

  return (
    <video
      className="absolute inset-0 h-full w-full object-cover"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={HERO_IMAGES[0] + '&w=1800'}
      onError={() => setFailed(true)}
    >
      <source src="/videos/giritli-hero.mp4" type="video/mp4" />
    </video>
  );
}

export default function Hero({ started }: { started: boolean }) {
  const reduce = useReducedMotion();
  const { lang } = useLang();
  const { scrollY } = useScroll();
  const videoY = useTransform(scrollY, [0, 800], [0, 80]);
  const contentY = useTransform(scrollY, [0, 700], [0, 44]);
  const contentOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section id="anasayfa" className="relative flex min-h-[85svh] flex-col overflow-hidden bg-ivory">
      {/* hafif ortam ışığı */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_540px_at_84%_0%,rgba(23,56,95,0.08),transparent_62%)]"
      />

      {/* navbar okunurluğu için çok ince üst örtü — içeriği boğmaz */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[132px] bg-gradient-to-b from-deep/80 via-deep/40 to-transparent"
      />

      <div className="relative z-10 flex flex-1 flex-col lg:flex-row">
        {/* SOL: editorial tipografi + CTA */}
        <motion.div
          style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
          className="flex flex-col justify-center px-6 pb-16 pt-44 sm:px-10 lg:w-[44%] lg:px-14 lg:pb-20 lg:pt-40 xl:px-20"
        >
          <motion.div
            variants={container}
            initial={reduce ? undefined : 'hidden'}
            animate={started ? 'show' : undefined}
          >
            <motion.p
              variants={item}
              className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.34em] text-navy"
            >
              <span className="h-px w-12 bg-terra" />
              Mudanya • Bursa
            </motion.p>

            <motion.h1
              variants={item}
              className="mt-7 font-display font-semibold leading-[0.98] tracking-[-0.01em] text-deep"
              style={{ fontSize: 'clamp(3.6rem,8vw,6.9rem)' }}
            >
              GİRİTLİ
              <span
                className="mt-2 block italic text-terra"
                style={{ fontSize: 'clamp(1.75rem,3.1vw,2.8rem)', letterSpacing: '0.03em' }}
              >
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
              <button
                onClick={() => document.getElementById('rezervasyon')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn btn--navy px-8 py-4 text-[13px] uppercase tracking-[0.18em]"
              >
                <CalendarCheck2 className="h-4 w-4" />
                {lang === 'tr' ? 'Rezervasyon' : 'Reservation'}
              </button>
            </motion.div>
          </motion.div>

          <motion.a
            href="#hikaye"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#hikaye')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="mt-14 hidden items-center gap-2.5 text-[10px] uppercase tracking-[0.32em] text-sand3 transition-colors hover:text-terra lg:flex"
            initial={{ opacity: 0 }}
            animate={started ? { opacity: 1 } : undefined}
            transition={{ delay: 1.2, duration: 0.8 }}
            aria-label={lang === 'tr' ? 'Aşağı kaydır' : 'Scroll down'}
          >
            {lang === 'tr' ? 'Keşfet' : 'Explore'}
            <ChevronDown className="h-4 w-4 animate-bounce text-terra" />
          </motion.a>
        </motion.div>

        {/* SAĞ: edge-to-edge video */}
        <motion.div
          style={reduce ? undefined : { y: videoY }}
          className="relative h-[50vh] sm:h-[58vh] lg:h-auto lg:flex-1 lg:w-[56%]"
        >
          <HeroVideo />

          {/* video ile sol içerik arasında doğal geçiş */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/3 bg-gradient-to-r from-ivory via-ivory/35 to-transparent lg:block"
          />
          {/* mobil: üst dikiş çizgisi */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-ivory/50 to-transparent lg:hidden"
          />
        </motion.div>
      </div>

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
