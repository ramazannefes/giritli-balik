import { useEffect, useState } from 'react';

// Navbar'ın görünürlük durumunu paylaşan hook — sticky menü
// çubuğu bunu kullanarak navbar yüksekliğine göre hizalanır.
export function useNavbarHide() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 40);
        setHidden(y > 300 && y > lastY + 6 && y < document.documentElement.scrollHeight - window.innerHeight - 300);
        lastY = y;
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return { scrolled, hidden };
}
