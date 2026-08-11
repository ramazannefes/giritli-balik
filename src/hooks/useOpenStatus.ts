import { useEffect, useState } from 'react';
import { SITE } from '../data/site';

function parse(h: string): number {
  const [hh, mm] = h.split(':').map(Number);
  return hh * 60 + mm;
}

// Giritli 11:00 – 02:00 arası açıktır (gece yarısını aşar).
export function useOpenStatus() {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const check = () => {
      const now = new Date();
      const mins = now.getHours() * 60 + now.getMinutes();
      const openMin = parse(SITE.hours.open);
      const closeMin = parse(SITE.hours.close);
      let isOpen = false;
      if (closeMin > openMin) {
        isOpen = mins >= openMin && mins < closeMin;
      } else {
        // gece yarısını aşan kapanış
        isOpen = mins >= openMin || mins < closeMin;
      }
      setOpen(isOpen);
    };
    check();
    const id = setInterval(check, 60_000);
    return () => clearInterval(id);
  }, []);

  return { open };
}

export function useIstanbulClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1_000);
    return () => clearInterval(id);
  }, []);

  const fmt = new Intl.DateTimeFormat('tr-TR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZone: 'Europe/Istanbul',
    hour12: false,
  }).format(now);

  return fmt;
}
