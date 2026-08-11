import { AnimatePresence, motion } from 'framer-motion';
import { Clock, MapPin, Menu, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLang } from '../context/LangContext';
import { useModal } from '../context/ModalContext';
import { NAV_LINKS, SITE } from '../data/site';
import { useIstanbulClock, useOpenStatus } from '../hooks/useOpenStatus';
import { useNavbarHide } from '../hooks/useScrollState';
import Logo from './Logo';

export default function Navbar() {
  const { openReserve } = useModal();
  const { lang, setLang, L } = useLang();
  const { open } = useOpenStatus();
  const clock = useIstanbulClock();
  const { scrolled, hidden } = useNavbarHide();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', menuOpen);
    return () => document.body.classList.remove('no-scroll');
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const el = document.querySelector(href);
    if (el) {
      e.preventDefault();
      setMenuOpen(false);
      const y = el.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const onDark = !scrolled && !menuOpen;

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[100]">
        {/* topbar */}
        <div
          className={`relative z-[102] flex items-center justify-between gap-4 px-4 py-2 text-[12.5px] transition-colors duration-500 sm:px-8 ${
            onDark ? 'border-b border-ivory/10 bg-deep/85 text-mist backdrop-blur-md' : 'border-b border-deep/8 bg-navy text-ivory'
          }`}
        >
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex items-center gap-2">
              <span
                className={`h-2 w-2 flex-none rounded-full ${open ? 'bg-[#5fbf6a] shadow-[0_0_8px_#5fbf6a]' : 'bg-[#e2725b] shadow-[0_0_8px_#e2725b]'} animate-pulse`}
              />
              {open
                ? lang === 'tr'
                  ? 'Şu anda açığız'
                  : 'Open now'
                : lang === 'tr'
                  ? 'Şu anda kapalıyız'
                  : 'Closed now'}
            </span>
            <span className="hidden items-center gap-1.5 tabular-nums text-terra2 md:flex">
              <Clock className="h-3.5 w-3.5" />
              {clock}
            </span>
          </div>
          <div className="flex min-w-0 items-center gap-4">
            <a href={`tel:${SITE.phoneTel}`} className="flex items-center gap-1.5 font-semibold text-ivory transition-colors hover:text-terra2">
              <Phone className="h-3.5 w-3.5 text-terra2" />
              {SITE.phoneDisplay}
            </a>
            <span className="hidden items-center gap-1.5 lg:flex">
              <MapPin className="h-3.5 w-3.5 text-terra2" />
              {SITE.addressShort}
            </span>
            <div className="flex items-center rounded-full border border-ivory/20 p-0.5 text-[10.5px] font-bold uppercase tracking-[0.16em]">
              {(['tr', 'en'] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={`rounded-full px-3 py-1 transition-colors duration-300 ${
                    lang === l ? 'bg-terra text-ivory' : 'text-ivory/70 hover:text-ivory'
                  }`}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* nav */}
        <header
          className={`relative z-[101] transition-all duration-300 ${
            scrolled ? 'glass-light py-2.5 shadow-[0_10px_30px_-24px_rgba(10,29,51,.4)]' : 'bg-transparent py-3.5'
          } ${hidden ? '-translate-y-full' : 'translate-y-0'}`}
        >
          <nav className="container-x flex items-center justify-between gap-6" aria-label={lang === 'tr' ? 'Ana menü' : 'Main menu'}>
            <a
              href="#anasayfa"
              onClick={(e) => go(e, '#anasayfa')}
              className="relative z-[102] shrink-0"
              aria-label={`${SITE.name} — ${lang === 'tr' ? 'ana sayfa' : 'home'}`}
            >
              <Logo tone={onDark ? 'dark' : 'light'} />
            </a>

            <ul className="hidden items-center gap-8 lg:flex">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => go(e, l.href)}
                    className={`group relative py-2 text-sm font-medium transition-colors ${
                      onDark ? 'text-ivory/85 hover:text-ivory' : 'text-deep/75 hover:text-deep'
                    }`}
                  >
                    {L(l.label)}
                    <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-terra transition-transform duration-300 group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3">
              <button
                onClick={openReserve}
                className="btn btn--terra hidden px-6 py-2.5 text-[13px] sm:inline-flex"
              >
                {lang === 'tr' ? 'Rezervasyon' : 'Reserve'}
              </button>
              <button
                onClick={() => setMenuOpen(true)}
                className={`grid h-11 w-11 place-items-center rounded-xl border transition-colors lg:hidden ${
                  onDark ? 'border-ivory/25 text-ivory hover:border-terra2' : 'border-deep/20 text-deep hover:border-terra'
                }`}
                aria-label={lang === 'tr' ? 'Menüyü aç' : 'Open menu'}
                aria-expanded={menuOpen}
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </nav>
        </header>
      </div>

      {/* mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-ivory backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-xl border border-deep/15 text-deep transition-colors hover:border-terra hover:text-terra"
              aria-label={lang === 'tr' ? 'Menüyü kapat' : 'Close menu'}
            >
              <X className="h-6 w-6" />
            </button>
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(ellipse_at_center,rgba(23,56,95,0.06),transparent_62%)]" />
            <div className="relative flex flex-col items-center gap-1">
              {NAV_LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => go(e, l.href)}
                  className="px-6 py-2 font-display text-4xl font-semibold text-deep transition-colors hover:text-terra"
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.5, ease: [0.2, 0.65, 0.3, 1] }}
                >
                  {L(l.label)}
                </motion.a>
              ))}
              <motion.button
                onClick={() => {
                  setMenuOpen(false);
                  openReserve();
                }}
                className="btn btn--terra mt-7 px-9 py-3.5"
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + NAV_LINKS.length * 0.06, duration: 0.5 }}
              >
                {lang === 'tr' ? 'Rezervasyon Yap' : 'Make a Reservation'}
              </motion.button>
              <motion.p
                className="mt-6 text-center text-sm text-sand3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                <a href={`tel:${SITE.phoneTel}`} className="text-terra">
                  {SITE.phoneDisplay}
                </a>
                <br />
                {SITE.addressShort}
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
