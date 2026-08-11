import { motion, useReducedMotion } from 'framer-motion';

const LETTERS = 'GİRİTLİ'.split('');

export default function Loader() {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className="fixed inset-0 z-[2000] flex flex-col items-center justify-center bg-ivory"
      exit={{
        y: '-100%',
        transition: { duration: reduce ? 0.05 : 0.8, ease: [0.76, 0, 0.24, 1] },
      }}
      aria-hidden="true"
    >
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(ellipse_at_center,rgba(23,56,95,0.08),transparent_62%)]" />

      {/* dalga işareti */}
      <svg width="64" height="40" viewBox="0 0 64 40" fill="none" className="relative mb-7">
        <path
          d="M2 28 C 8 16, 14 16, 20 24 C 26 32, 32 32, 38 24 C 44 16, 50 16, 62 26"
          stroke="#17385f"
          strokeWidth="2.2"
          strokeLinecap="round"
        >
          <animate attributeName="stroke-dashoffset" values="0;-120" dur="1.6s" repeatCount="indefinite" />
          <animate attributeName="stroke-dasharray" values="40 80;40 80" dur="1.6s" repeatCount="indefinite" />
        </path>
        <path
          d="M2 14 C 8 2, 14 2, 20 10 C 26 18, 32 18, 38 10 C 44 2, 50 2, 62 12"
          stroke="#bc6a41"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.7"
        >
          <animate attributeName="stroke-dashoffset" values="-120;0" dur="1.6s" repeatCount="indefinite" />
          <animate attributeName="stroke-dasharray" values="40 80;40 80" dur="1.6s" repeatCount="indefinite" />
        </path>
      </svg>

      <div className="flex overflow-hidden">
        {LETTERS.map((ch, i) => (
          <motion.span
            key={i}
            className="font-display text-5xl font-semibold tracking-wide text-deep sm:text-6xl"
            initial={reduce ? undefined : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 + i * 0.05, ease: [0.2, 0.65, 0.3, 1] }}
          >
            {ch}
          </motion.span>
        ))}
      </div>

      <motion.p
        className="mt-3 text-[11px] font-semibold uppercase tracking-[0.6em] text-terra"
        initial={reduce ? undefined : { opacity: 0, letterSpacing: '0.2em' }}
        animate={{ opacity: 1, letterSpacing: '0.6em' }}
        transition={{ duration: 0.9, delay: 0.5, ease: 'easeOut' }}
      >
        Balık Restaurant
      </motion.p>

      <div className="relative mt-8 h-[3px] w-52 overflow-hidden rounded-full bg-sand">
        <motion.div
          className="h-full bg-gradient-to-r from-navy to-terra"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.5, delay: 0.22, ease: 'easeInOut' }}
        />
      </div>

      <motion.span
        className="absolute bottom-8 text-[10px] uppercase tracking-[0.35em] text-sand3"
        initial={reduce ? undefined : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.65, duration: 0.8 }}
      >
        Mudanya · Bursa
      </motion.span>
    </motion.div>
  );
}
