import { AnimatePresence, motion, useReducedMotion, useScroll } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Gallery from './components/Gallery';
import Hero from './components/Hero';
import Loader from './components/Loader';
import Location from './components/Location';
import MenuSection from './components/MenuSection';
import Navbar from './components/Navbar';
import Reservation from './components/Reservation';
import ReservationModal from './components/ReservationModal';
import Story from './components/Story';
import { ModalContext } from './context/ModalContext';

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      style={{ scaleX: scrollYProgress }}
      className="fixed inset-x-0 top-0 z-[1700] h-[2px] origin-left bg-gradient-to-r from-navy via-navy3 to-terra"
      aria-hidden="true"
    />
  );
}

export default function App() {
  const reduce = useReducedMotion();
  const [loading, setLoading] = useState(true);
  const [reserveOpen, setReserveOpen] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), reduce ? 120 : 1900);
    return () => clearTimeout(t);
  }, [reduce]);

  const openReserve = useCallback(() => setReserveOpen(true), []);
  const closeReserve = useCallback(() => setReserveOpen(false), []);

  return (
    <ModalContext.Provider value={{ openReserve }}>
      <div className="grain relative">
        <ScrollProgress />
        <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>
        <Navbar />
        <main>
          <Hero started={!loading} />
          <Story />
          <Experience />
          <MenuSection />
          <Gallery />
          <Reservation />
          <Location />
        </main>
        <Footer />
        <ReservationModal open={reserveOpen} onClose={closeReserve} />
      </div>
    </ModalContext.Provider>
  );
}
