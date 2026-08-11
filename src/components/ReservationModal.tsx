import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Calendar, Check, Clock, Phone, Send, Users, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLang } from '../context/LangContext';
import { SITE } from '../data/site';

type Props = { open: boolean; onClose: () => void };

const inputCls =
  'w-full rounded-xl border border-deep/15 bg-white px-4 py-3 text-[14.5px] text-deep outline-none transition-all duration-200 placeholder:text-sand3 focus:border-terra focus:shadow-[0_0_0_3px_rgba(188,106,65,0.15)]';

export default function ReservationModal({ open, onClose }: Props) {
  const { lang } = useLang();
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name: '', tel: '', people: '2 Kişi', date: '', time: '', note: '' });

  useEffect(() => {
    if (!open) return;
    document.body.classList.add('no-scroll');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const today = new Date();
    const iso = today.toISOString().split('T')[0];
    setForm((f) => ({ ...f, date: f.date || iso }));
    return () => {
      document.body.classList.remove('no-scroll');
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg =
      `${lang === 'tr' ? 'Merhaba, Giritli Balık Restaurant\'tan rezervasyon yapmak istiyorum.%0A' : 'Hello, I would like to reserve at Giritli Balık Restaurant.%0A'}` +
      `${lang === 'tr' ? 'Ad' : 'Name'}: ${encodeURIComponent(form.name)}%0A` +
      `${lang === 'tr' ? 'Telefon' : 'Phone'}: ${encodeURIComponent(form.tel)}%0A` +
      `${lang === 'tr' ? 'Tarih' : 'Date'}: ${form.date} ${form.time}%0A` +
      `${lang === 'tr' ? 'Kişi' : 'Party'}: ${encodeURIComponent(form.people)}` +
      (form.note ? `%0A${lang === 'tr' ? 'Not' : 'Note'}: ${encodeURIComponent(form.note)}` : '');
    window.open(`https://wa.me/${SITE.whatsapp}?text=${msg}`, '_blank', 'noopener');
    setDone(true);
  };

  const resetAndClose = () => {
    setDone(false);
    setForm({ name: '', tel: '', people: '2 Kişi', date: '', time: '', note: '' });
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[1800] flex items-center justify-center overflow-y-auto p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={resetAndClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="reserve-title"
        >
          <div className="absolute inset-0 bg-deep/80 backdrop-blur-lg" />
          <motion.div
            className="relative z-10 my-auto w-full max-w-[560px] overflow-hidden rounded-3xl bg-ivory shadow-card"
            initial={{ opacity: 0, y: 34, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.2, 0.65, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-deep px-7 pb-8 pt-7 sm:px-9">
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(ellipse_at_center,rgba(46,91,147,0.25),transparent_70%)]" />
              <button
                onClick={resetAndClose}
                className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-ivory/20 text-ivory transition-colors hover:border-terra2 hover:text-terra2"
                aria-label={lang === 'tr' ? 'Kapat' : 'Close'}
              >
                <X className="h-5 w-5" />
              </button>
              <span className="kicker kicker--light relative">{lang === 'tr' ? 'Rezervasyon' : 'Reservation'}</span>
              <h2 id="reserve-title" className="relative mt-3 font-display text-[32px] text-ivory">
                {lang === 'tr' ? (
                  <>Masanız <span className="italic text-terra2">Denize Karşı</span></>
                ) : (
                  <>Your Table <span className="italic text-terra2">by the Sea</span></>
                )}
              </h2>
              <p className="relative mt-2 text-[13.5px] leading-relaxed text-mist">
                {lang === 'tr'
                  ? 'Online rezervasyon için yalnızca bir tık; WhatsApp için formu doldurmanız yeterli.'
                  : 'Online booking takes one click; for WhatsApp, just fill the form.'}
              </p>
            </div>

            <div className="p-7 sm:p-9">
              {!done ? (
                <>
                  <a
                    href={SITE.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-deep/12 bg-white px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-terra/60 hover:shadow-chip"
                  >
                    <span className="flex items-center gap-3.5">
                      <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-terra text-ivory">
                        <Calendar className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <span>
                        <span className="block text-[15px] font-semibold text-deep">
                          {lang === 'tr' ? 'Online Rezervasyon' : 'Online Booking'}
                        </span>
                        <span className="block text-[12.5px] text-sand3">prte.io · {lang === 'tr' ? 'Anında onay' : 'Instant confirmation'}</span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 flex-none text-terra transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>

                  <div className="my-6 flex items-center gap-4">
                    <span className="h-px flex-1 bg-deep/10" />
                    <span className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-sand3">
                      {lang === 'tr' ? 'veya' : 'or'}
                    </span>
                    <span className="h-px flex-1 bg-deep/10" />
                  </div>

                  <form onSubmit={submit}>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-sand3" htmlFor="r-name">
                      {lang === 'tr' ? 'Ad Soyad *' : 'Full name *'}
                    </label>
                    <input
                      id="r-name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder={lang === 'tr' ? 'Adınız Soyadınız' : 'Your name'}
                      className={inputCls}
                    />

                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-sand3" htmlFor="r-tel">
                          {lang === 'tr' ? 'Telefon *' : 'Phone *'}
                        </label>
                        <input
                          id="r-tel"
                          required
                          type="tel"
                          value={form.tel}
                          onChange={(e) => setForm({ ...form, tel: e.target.value })}
                          placeholder="05xx xxx xx xx"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-sand3" htmlFor="r-people">
                          {lang === 'tr' ? 'Kişi Sayısı' : 'Party size'}
                        </label>
                        <div className="relative">
                          <select
                            id="r-people"
                            value={form.people}
                            onChange={(e) => setForm({ ...form, people: e.target.value })}
                            className={`${inputCls} appearance-none pr-10`}
                          >
                            {['1 Kişi', '2 Kişi', '3 Kişi', '4 Kişi', '5 Kişi', '6+ Kişi'].map((p) => (
                              <option key={p}>{p}</option>
                            ))}
                          </select>
                          <Users className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sand3" />
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-sand3" htmlFor="r-date">
                          {lang === 'tr' ? 'Tarih *' : 'Date *'}
                        </label>
                        <div className="relative">
                          <input
                            id="r-date"
                            required
                            type="date"
                            value={form.date}
                            onChange={(e) => setForm({ ...form, date: e.target.value })}
                            className={`${inputCls} pr-10`}
                          />
                          <Calendar className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sand3" />
                        </div>
                      </div>
                      <div>
                        <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-sand3" htmlFor="r-time">
                          {lang === 'tr' ? 'Saat *' : 'Time *'}
                        </label>
                        <div className="relative">
                          <input
                            id="r-time"
                            required
                            type="time"
                            value={form.time}
                            onChange={(e) => setForm({ ...form, time: e.target.value })}
                            className={`${inputCls} pr-10`}
                          />
                          <Clock className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sand3" />
                        </div>
                      </div>
                    </div>

                    <label className="mb-1.5 mt-4 block text-[11px] font-semibold uppercase tracking-[0.1em] text-sand3" htmlFor="r-note">
                      {lang === 'tr' ? 'Not (İsteğe bağlı)' : 'Note (optional)'}
                    </label>
                    <textarea
                      id="r-note"
                      rows={2}
                      value={form.note}
                      onChange={(e) => setForm({ ...form, note: e.target.value })}
                      placeholder={lang === 'tr' ? 'Özel istekleriniz…' : 'Special requests…'}
                      className={`${inputCls} resize-none`}
                    />

                    <button type="submit" className="btn btn--navy mt-6 w-full py-4">
                      <Send className="h-4 w-4" />
                      {lang === 'tr' ? 'WhatsApp’tan Gönder' : 'Send via WhatsApp'}
                    </button>
                    <p className="mt-3.5 text-center text-[12px] leading-relaxed text-sand3">
                      {lang === 'tr' ? 'Gönderime tıklayınca WhatsApp açılır; mesajı iletmeniz yeterli.' : 'WhatsApp will open after you click; just send the message.'}{' '}
                      <a href={`tel:${SITE.phoneTel}`} className="text-terra">
                        {SITE.phoneDisplay}
                      </a>
                    </p>
                  </form>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center"
                >
                  <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-terra text-ivory shadow-terra-lg">
                    <Check className="h-9 w-9" strokeWidth={3} />
                  </span>
                  <h2 className="mt-6 font-display text-[30px] text-deep">
                    {lang === 'tr' ? 'Teşekkürler!' : 'Thank you!'}
                  </h2>
                  <p className="mx-auto mt-3 max-w-sm text-[14px] leading-relaxed text-body">
                    {lang === 'tr'
                      ? 'Rezervasyon isteğiniz WhatsApp’ta sizi bekliyor. Mesajı göndermeniz yeterli, en kısa sürede dönüş yapacağız.'
                      : 'Your reservation request awaits you on WhatsApp. Just send it — we will reply as soon as possible.'}
                  </p>
                  <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <button onClick={resetAndClose} className="btn btn--navy px-8 py-3.5">
                      {lang === 'tr' ? 'Kapat' : 'Close'}
                    </button>
                    <a href={`tel:${SITE.phoneTel}`} className="btn btn--line px-8 py-3.5">
                      <Phone className="h-4 w-4" />
                      {SITE.phoneDisplay}
                    </a>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
