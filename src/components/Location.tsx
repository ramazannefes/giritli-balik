import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { SITE } from '../data/site';
import Reveal from './Reveal';

export default function Location() {
  const { lang } = useLang();

  return (
    <section id="iletisim" className="bg-ivory py-28 lg:py-36">
      <div className="container-x">
        <div className="text-center">
          <Reveal>
            <span className="kicker kicker--center">{lang === 'tr' ? 'İletişim & Konum' : 'Contact & Location'}</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-display text-[clamp(2.2rem,5vw,3.4rem)] text-deep">
              Bize <span className="italic text-terra">{lang === 'tr' ? 'Ulaşın' : 'Find Us'}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-[1.9] text-body">
              {lang === 'tr'
                ? 'Mudanya ilçe merkezinde, Hükümet Konağı sokağında. Yol tarifini alın, deniz sizi bekliyor.'
                : 'In the centre of Mudanya, on the street of the Government House. Get directions — the sea is waiting.'}
            </p>
          </Reveal>
        </div>

        <div className="mx-auto mt-16 grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <article className="flex h-full flex-col rounded-2xl border border-deep/10 bg-ivory2 p-7 sm:p-9">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-navy text-ivory">
                <MapPin className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <h3 className="mt-5 font-display text-[26px] text-deep">Giritli Balık Restaurant</h3>
              <a
                href={SITE.mapsSearch}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 text-[14.5px] font-medium leading-relaxed text-body transition-colors hover:text-terra"
              >
                {SITE.address}
              </a>

              <div className="mt-8 space-y-4 border-t border-deep/10 pt-7">
                <a href={`tel:${SITE.phoneTel}`} className="flex items-center gap-3 text-[15px] font-semibold text-deep transition-colors hover:text-terra">
                  <Phone className="h-4 w-4 text-terra" />
                  {SITE.phoneDisplay}
                </a>
                <p className="flex items-center gap-3 text-[14px] text-body">
                  <Clock className="h-4 w-4 text-terra" />
                  {SITE.hours.note}
                </p>
                <p className="flex items-start gap-3 text-[13.5px] text-sand3">
                  <MapPin className="mt-0.5 h-4 w-4 flex-none text-terra" />
                  {lang === 'tr'
                    ? 'Mudanya merkez, deniz kenarına birkaç dakika.'
                    : 'Mudanya centre, a few minutes from the waterfront.'}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 pt-2">
                <a
                  href={SITE.mapsDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--navy px-5 py-3 text-[12px] uppercase tracking-[0.16em]"
                >
                  <Navigation className="h-4 w-4" />
                  {lang === 'tr' ? 'Yol Tarifi' : 'Directions'}
                </a>
                <a href={`tel:${SITE.phoneTel}`} className="btn btn--line px-5 py-3 text-[12px] uppercase tracking-[0.16em]">
                  <Phone className="h-4 w-4" />
                  {lang === 'tr' ? 'Telefon' : 'Call'}
                </a>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-deep/10 shadow-card">
              <iframe
                title={`Giritli Balık Restaurant — ${lang === 'tr' ? 'harita konumu' : 'map location'}`}
                src={SITE.mapsEmbed}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ivory/70 to-transparent" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
