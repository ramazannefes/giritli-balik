import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { GlassWater, Leaf, Sparkles, Waves } from 'lucide-react';
import { useRef } from 'react';
import { useLang } from '../context/LangContext';
import { EXPERIENCE_IMAGES } from '../data/site';
import SmartImg from '../lib/media';
import Reveal from './Reveal';

const FEATURES = [
  {
    icon: Waves,
    title: { tr: 'Denize Karşı', en: 'By the Sea' },
    text: { tr: 'Mudanya kıyısında, denizin ferahlığıyla başlayan bir akşam.', en: 'An evening that begins with the freshness of the Mudanya coast.' },
  },
  {
    icon: Leaf,
    title: { tr: 'Zeytinyağlılar & Mezeler', en: 'Olive Oil & Meze' },
    text: { tr: '1924 Giritli zeytinyağıyla hazırlanan zeytinyağlılar ve mezeler.', en: 'Olive-oil classics and meze prepared with 1924 Giritli oil.' },
  },
  {
    icon: GlassWater,
    title: { tr: 'Rakı & Şarap Kültürü', en: 'Rakı & Wine Culture' },
    text: { tr: 'Anadolu rakısından şarap eşleşmeli tadım menülerine uzanan seçki.', en: 'From Anatolian rakı to wine-paired tasting menus.' },
  },
  {
    icon: Sparkles,
    title: { tr: 'Sıfır Atık Kokteyl Bar', en: 'Zero-Waste Cocktail Bar' },
    text: { tr: 'Yerel ürünlerle, mevsimsellik ve sürdürülebilirlik odağında imza kokteyller.', en: 'Signature cocktails built on locality, seasonality and near-zero waste.' },
  },
];

export default function Experience() {
  const reduce = useReducedMotion();
  const { lang, L } = useLang();
  const bandRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: bandRef, offset: ['start end', 'end start'] });
  const bandY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);

  return (
    <section id="deneyim" className="bg-ivory">
      {/* sinematik parallax bant */}
      <div ref={bandRef} className="relative flex min-h-[56vh] items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-[-14%]" style={{ y: reduce ? 0 : bandY }}>
          <SmartImg
            src={EXPERIENCE_IMAGES[0]}
            fallbacks={EXPERIENCE_IMAGES.slice(1)}
            alt={lang === 'tr' ? 'Restoran atmosferi' : 'Restaurant atmosphere'}
            className="h-full w-full scale-110 object-cover"
            loading="eager"
            width={1800}
          />
        </motion.div>
        <div className="absolute inset-0 bg-deep/72" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(10,29,51,0.25),rgba(10,29,51,0.9))]" />

        <div className="relative z-10 max-w-3xl px-6 py-28 text-center">
          <Reveal>
            <blockquote className="font-display text-[clamp(1.9rem,5vw,3.5rem)] font-medium italic leading-tight text-ivory">
              “Denize karşı bir sofra…
              <br />
              Gerisi <span className="text-terra2">günün tazeliğine</span> kalır.”
            </blockquote>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-7 text-[11.5px] uppercase tracking-[0.26em] text-ivory/65">
              — {lang === 'tr' ? 'Giritli Mutfağı' : 'The Giritli Kitchen'}
            </p>
          </Reveal>
        </div>
      </div>

      {/* mekanın hikayesi */}
      <div className="container-x grid items-center gap-16 py-28 lg:grid-cols-[0.95fr_1.05fr] lg:gap-24 lg:py-40">
        <Reveal className="order-2 lg:order-1">
          <div className="group relative overflow-hidden rounded-2xl shadow-card">
            <SmartImg
              src={EXPERIENCE_IMAGES[1]}
              fallbacks={EXPERIENCE_IMAGES.slice(2)}
              alt={lang === 'tr' ? 'Butik restoran salonu' : 'Boutique dining room'}
              className="aspect-[4/5] w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.05]"
              width={1000}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep/35 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-4 rounded-full bg-white/92 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-deep shadow-chip backdrop-blur">
              {lang === 'tr' ? 'Butik Salon' : 'Boutique Hall'}
            </span>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <span className="kicker">{lang === 'tr' ? 'Deneyim & Mekan' : 'Experience & Venue'}</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-display text-[clamp(2.2rem,5vw,3.3rem)] leading-tight text-deep">
              Mudanya Kıyısında,
              <br />
              <span className="italic text-terra">Zarif Bir Akşam</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 text-[15.5px] leading-[1.9] text-body">
              {lang === 'tr'
                ? 'Giritli, kalabalık sofralardan öte bir anlayışla kuruldu: mevsiminde ürün, sabırla hazırlanan tabak ve misafire ayrılmış gerçek zaman. Balığınızı sofranızda seçin, şefin önerisini dinleyin, denize karşı o akşamın size kalsın.'
                : 'Giritli was built beyond the crowded tables: seasonal produce, plates prepared with patience, and real time set aside for every guest. Choose your fish at the table, follow the chef’s advice, and let the evening by the sea belong to you.'}
            </p>
          </Reveal>

          <div className="mt-12">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title.tr} delay={0.12 + i * 0.06}>
                <div className="flex items-baseline gap-6 border-t border-deep/10 py-5 last:border-b">
                  <span className="grid h-10 w-10 flex-none place-items-center rounded-full border border-deep/12 text-navy">
                    <f.icon className="h-4 w-4" strokeWidth={1.7} />
                  </span>
                  <span className="w-52 flex-none text-[15px] font-semibold text-deep">{L(f.title)}</span>
                  <span className="hidden text-[13.5px] text-body sm:block">{L(f.text)}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
