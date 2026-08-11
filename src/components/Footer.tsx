import { ArrowUp, Heart, MapPin, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLang } from '../context/LangContext';
import { useModal } from '../context/ModalContext';
import { NAV_LINKS, SITE } from '../data/site';
import Logo from './Logo';

export default function Footer() {
  const { openReserve } = useModal();
  const { lang, L } = useLang();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const el = document.querySelector(href);
    if (el) {
      e.preventDefault();
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 76, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-deep2 pb-10 pt-20 text-ivory">
      <svg
        aria-hidden
        className="absolute inset-x-0 top-0 w-full text-deep"
        viewBox="0 0 1440 48"
        fill="currentColor"
        preserveAspectRatio="none"
      >
        <path d="M0 0 L1440 0 L1440 20 Q 1350 44 1260 30 Q 1170 16 1080 28 Q 990 40 900 30 Q 810 20 720 32 Q 630 44 540 28 Q 450 12 360 26 Q 270 40 180 24 Q 90 8 0 26 Z" />
      </svg>

      <div className="container-x relative">
        <div className="grid gap-12 pb-14 pt-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.1fr_1.1fr]">
          <div>
            <a href="#anasayfa" onClick={(e) => go(e, '#anasayfa')} aria-label={`${SITE.name} — ${lang === 'tr' ? 'ana sayfa' : 'home'}`}>
              <Logo tone="dark" />
            </a>
            <p className="mt-6 max-w-xs text-[14px] leading-relaxed text-mist">
              {lang === 'tr'
                ? 'Mudanya kıyısında Girit mirası ve Ege tazeliğiyle butik bir deniz sofra deneyimi.'
                : 'A boutique seaside dining experience on the Mudanya coast, where Giritli heritage meets Aegean freshness.'}
            </p>
            <a
              href={SITE.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2.5 rounded-xl border border-ivory/15 px-4 py-2.5 text-[13.5px] font-medium text-ivory/90 transition-all duration-300 hover:-translate-y-0.5 hover:border-terra2/60 hover:text-terra2"
            >
              {lang === 'tr' ? 'Online Rezervasyon' : 'Online Reservation'}
              <span className="text-terra2">prte.io</span>
            </a>
          </div>

          <nav aria-label={lang === 'tr' ? 'Hızlı linkler' : 'Quick links'}>
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-ivory">{lang === 'tr' ? 'Hızlı Linkler' : 'Quick Links'}</p>
            <ul className="mt-5 space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => go(e, l.href)}
                    className="text-[14px] text-mist transition-all duration-200 hover:pl-1.5 hover:text-terra2"
                  >
                    {L(l.label)}
                  </a>
                </li>
              ))}
              <li>
                <button onClick={openReserve} className="text-[14px] text-mist transition-all duration-200 hover:pl-1.5 hover:text-terra2">
                  {lang === 'tr' ? 'WhatsApp Rezervasyon' : 'WhatsApp Booking'}
                </button>
              </li>
            </ul>
          </nav>

          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-ivory">{lang === 'tr' ? 'İletişim' : 'Contact'}</p>
            <ul className="mt-5 space-y-3.5 text-[14px]">
              <li className="flex items-start gap-2.5 text-mist">
                <MapPin className="mt-0.5 h-4 w-4 flex-none text-terra2" />
                {SITE.address}
              </li>
              <li>
                <a href={`tel:${SITE.phoneTel}`} className="flex items-center gap-2.5 text-mist transition-colors hover:text-terra2">
                  <Phone className="h-4 w-4 flex-none text-terra2" />
                  {SITE.phoneDisplay}
                </a>
              </li>
            </ul>
            <button onClick={openReserve} className="btn btn--terra mt-6 px-6 py-3 text-[12.5px]">
              {lang === 'tr' ? 'Rezervasyon Yap' : 'Reserve a Table'}
            </button>
          </div>

          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-ivory">{lang === 'tr' ? 'Çalışma Saatleri' : 'Opening Hours'}</p>
            <div className="mt-5 space-y-2 text-[13.5px]">
              <p className="flex items-center justify-between text-mist">
                <span>{lang === 'tr' ? 'Her gün' : 'Every day'}</span>
                <b className="font-semibold text-ivory">
                  {SITE.hours.open} – {SITE.hours.close}
                </b>
              </p>
              <p className="mt-4 flex items-start gap-2 border-t border-ivory/10 pt-4 text-[12.5px] leading-relaxed text-mist">
                <Heart className="mt-0.5 h-3.5 w-3.5 flex-none text-terra2" />
                {lang === 'tr'
                  ? 'Türk Eğitim Vakfı (TEV) ile genç kızların eğitimde fırsat eşitliği için birlikteyiz.'
                  : 'Together with the Turkish Education Foundation (TEV) for equal opportunities in education.'}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-ivory/10 pt-7 text-[12.5px] text-mist sm:flex-row">
          <p>© {new Date().getFullYear()} Giritli Balık Restaurant — {lang === 'tr' ? 'Tüm hakları saklıdır.' : 'All rights reserved.'}</p>
          <p>
            Mudanya · Bursa{' '}
            <a href={SITE.website} target="_blank" rel="noopener noreferrer" className="text-terra2 hover:underline">
              giritlibalik.com.tr
            </a>
          </p>
        </div>
      </div>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-6 right-6 z-[90] grid h-12 w-12 place-items-center rounded-full bg-terra text-ivory shadow-terra-lg transition-all duration-300 hover:-translate-y-1 ${
          showTop ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-label={lang === 'tr' ? 'Yukarı çık' : 'Back to top'}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </footer>
  );
}
