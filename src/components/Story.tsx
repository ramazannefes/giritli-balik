import { Droplets, Fish, Leaf, Waves } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { STORY_IMAGES } from '../data/site';
import SmartImg from '../lib/media';
import Reveal from './Reveal';

const STEPS = [
  {
    icon: Leaf,
    y: '1924',
    title: { tr: 'Giritli Zeytinyağı Mirası', en: 'The Giritli Olive Oil Legacy' },
    text: {
      tr: 'Trilye meralarından erken hasat, soğuk sıkım sızma zeytinyağı — sofralarımızın temeli.',
      en: 'Cold-pressed early harvest olive oil from the Trilye pastures — the foundation of our table.',
    },
  },
  {
    icon: Waves,
    y: 'Girit',
    title: { tr: 'Girit’in Zarafeti', en: 'The Grace of Crete' },
    text: {
      tr: 'Girit göçmenlerinin sofrası: mezeler, sinkonta, zeytinyağlılar ve denizle kurulan o özel bağ.',
      en: 'The Giritli table: meze, sinkonta, olive-oil classics and that special bond with the sea.',
    },
  },
  {
    icon: Fish,
    y: 'Marmara',
    title: { tr: 'Marmara’nın Balığı', en: 'Fish of the Marmara' },
    text: {
      tr: 'Mudanya limanından her sabah gelen taze balık; mevsiminde, yerelden, günün tazeliğiyle.',
      en: 'Fish from the Mudanya quay each morning — seasonal, local, at the peak of freshness.',
    },
  },
  {
    icon: Droplets,
    y: 'Mudanya',
    title: { tr: 'Denize Karşı Sofra', en: 'A Table by the Sea' },
    text: {
      tr: 'Butik bir salon, rakı ve şarap kültürü, denize karşı uzun bir akşam vadeden bir adres.',
      en: 'A boutique dining room, rakı and wine culture, and the promise of a long evening by the water.',
    },
  },
];

export default function Story() {
  const { lang, L } = useLang();
  return (
    <section id="hikaye" className="bg-ivory2 py-28 lg:py-40">
      <div className="container-x">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.6fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <span className="kicker">{lang === 'tr' ? 'Hikayemiz' : 'Our Story'}</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-display text-[clamp(2.1rem,4.5vw,3.3rem)] leading-tight text-deep">
                Girit’ten Mudanya’ya,
                <br />
                <span className="italic text-terra">Denizden Sofraya</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-sm text-[15px] leading-[1.9] text-body">
                {lang === 'tr'
                  ? 'Bir Girit sofrasının, Mudanya kıyısına taşınmış hali. Yerel ve mevsiminde ürünler; yalnızca yemek değil, topraklarımızı ve köklerimizi yansıtan bir deneyim.'
                  : 'A Giritli table, carried to the shores of Mudanya. Local and seasonal ingredients — not just a meal, but an experience that mirrors our land and roots.'}
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="group relative mt-10 overflow-hidden rounded-2xl shadow-card">
                <SmartImg
                  src={STORY_IMAGES.sea[0]}
                  fallbacks={STORY_IMAGES.sea.slice(1)}
                  alt={lang === 'tr' ? 'Mudanya kıyısı' : 'The coast of Mudanya'}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.05]"
                  width={1000}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep/40 to-transparent" />
                <span className="absolute bottom-4 left-4 rounded-full bg-white/92 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-deep shadow-chip backdrop-blur">
                  Mudanya · 1924
                </span>
              </div>
            </Reveal>
          </div>

          <ol className="divide-y divide-deep/10 border-b border-deep/10">
            {STEPS.map((s, i) => (
              <li key={s.y}>
                <Reveal delay={i * 0.08}>
                  <div className="group flex flex-col gap-5 py-10 first:pt-0 sm:flex-row sm:items-start sm:gap-9">
                    <span className="font-display text-[15px] italic text-terra">{s.y}</span>
                    <span className="grid h-12 w-12 flex-none place-items-center rounded-full border border-deep/12 bg-white/70 text-navy transition-colors duration-300 group-hover:border-terra/50 group-hover:text-terra">
                      <s.icon className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                    <div>
                      <h3 className="font-display text-[26px] text-deep transition-colors duration-300 group-hover:text-terra">
                        {L(s.title)}
                      </h3>
                      <p className="mt-2 max-w-md text-[14.5px] leading-relaxed text-body">{L(s.text)}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
