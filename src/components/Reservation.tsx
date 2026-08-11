import { CalendarCheck2, MessageCircle, Phone } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { SITE } from '../data/site';
import Reveal from './Reveal';

export default function Reservation() {
  const { lang } = useLang();

  const waMessage = encodeURIComponent(
    lang === 'tr'
      ? 'Merhaba, Giritli Balık Restaurant\'tan rezervasyon yapmak istiyorum.'
      : 'Hello, I would like to make a reservation at Giritli Balık Restaurant.'
  );

  return (
    <section id="rezervasyon" className="relative overflow-hidden bg-deep py-28 lg:py-36">
      {/* dekoratif ışıklar */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(820px_520px_at_88%_10%,rgba(46,91,147,0.22),transparent_60%),radial-gradient(720px_480px_at_4%_92%,rgba(188,106,65,0.14),transparent_58%)]"
      />
      <svg
        aria-hidden
        className="absolute inset-x-0 top-0 w-full text-deep2"
        viewBox="0 0 1440 60"
        fill="currentColor"
        preserveAspectRatio="none"
      >
        <path d="M0 60 L0 28 Q 90 4 180 20 Q 270 36 360 24 Q 450 12 540 26 Q 630 40 720 30 Q 810 20 900 32 Q 990 44 1080 30 Q 1170 16 1260 28 Q 1350 40 1440 24 L1440 60 Z" />
      </svg>

      <div className="container-x relative z-10 pt-6">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="kicker kicker--center kicker--light">{lang === 'tr' ? 'Rezervasyon' : 'Reservation'}</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-display text-[clamp(2.4rem,5.6vw,3.9rem)] text-ivory">
              {lang === 'tr' ? (
                <>Masanız <span className="italic text-terra2">Denize Karşı</span></>
              ) : (
                <>Your Table <span className="italic text-terra2">by the Sea</span></>
              )}
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-[1.9] text-mist">
              {lang === 'tr'
                ? 'Çevrimiçi rezervasyonu birkaç tıkla tamamlayabilir ya da WhatsApp üzerinden anında onay alabilirsiniz. Hafta sonları için önceden yer ayırtmanızı öneririz.'
                : 'Complete your online reservation in a few clicks, or get instant confirmation via WhatsApp. We recommend booking ahead for weekends.'}
            </p>
          </Reveal>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl gap-6 lg:grid-cols-2">
          <Reveal delay={0.1}>
            <a
              href={SITE.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-3xl border border-ivory/12 bg-white/6 p-8 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-terra2/50 sm:p-10"
            >
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-terra text-ivory shadow-terra">
                <CalendarCheck2 className="h-6 w-6" strokeWidth={1.8} />
              </span>
              <h3 className="mt-6 font-display text-[28px] text-ivory">{lang === 'tr' ? 'Online Rezervasyon' : 'Online Booking'}</h3>
              <p className="mt-3 flex-1 text-[14px] leading-[1.85] text-mist">
                {lang === 'tr'
                  ? 'Resy / prte.io üzerinden gün seçin, masa türünü belirleyin ve anında onaylanan rezervasyonunuzu alın.'
                  : 'Pick a date on Resy / prte.io, choose your table type and get an instantly confirmed booking.'}
              </p>
              <span className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-ivory px-6 py-3 text-[13px] font-semibold text-deep transition-colors duration-300 group-hover:bg-terra2">
                {lang === 'tr' ? 'Rezervasyon Yap' : 'Book Now'}
                <CalendarCheck2 className="h-4 w-4" />
              </span>
            </a>
          </Reveal>

          <Reveal delay={0.18}>
            <a
              href={`https://wa.me/${SITE.whatsapp}?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-3xl border border-ivory/12 bg-white/6 p-8 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-terra2/50 sm:p-10"
            >
              <span className="grid h-14 w-14 place-items-center rounded-2xl border border-terra2/40 bg-terra2/15 text-terra2">
                <MessageCircle className="h-6 w-6" strokeWidth={1.8} />
              </span>
              <h3 className="mt-6 font-display text-[28px] text-ivory">{lang === 'tr' ? 'WhatsApp Rezervasyon' : 'WhatsApp Booking'}</h3>
              <p className="mt-3 flex-1 text-[14px] leading-[1.85] text-mist">
                {lang === 'tr'
                  ? 'Ekibimize WhatsApp üzerinden yazın; tarih, saat ve kişi sayısını iletin, dönüşü anında yapalım.'
                  : 'Message our team on WhatsApp with your date, time and party size — we will reply right away.'}
              </p>
              <span className="mt-7 inline-flex w-fit items-center gap-2 rounded-full border border-ivory/30 px-6 py-3 text-[13px] font-semibold text-ivory transition-colors duration-300 group-hover:border-terra2 group-hover:text-terra2">
                {lang === 'tr' ? 'WhatsApp’tan Yaz' : 'Chat on WhatsApp'}
                <MessageCircle className="h-4 w-4" />
              </span>
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.26}>
          <div className="mx-auto mt-14 flex max-w-3xl flex-col items-center justify-center gap-x-10 gap-y-3 text-center sm:flex-row">
            <a href={`tel:${SITE.phoneTel}`} className="inline-flex items-center gap-2.5 text-[15px] font-semibold text-ivory transition-colors hover:text-terra2">
              <Phone className="h-4 w-4 text-terra2" />
              {SITE.phoneDisplay}
            </a>
            <span className="hidden h-4 w-px bg-ivory/20 sm:block" />
            <p className="text-[13.5px] text-mist">
              {lang === 'tr' ? 'Her gün' : 'Every day'} · {SITE.hours.note}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
