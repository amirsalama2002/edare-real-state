import React, { useState, useEffect, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import en from '../i18n/en.json';
import ar from '../i18n/ar.json';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const RegisterModal = lazy(() => import('../components/RegisterModal'));

const LuxuryHero = () => {
  const [lang, setLang] = useState(() => localStorage.getItem('appLang') || 'en');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleStorageChange = () => {
      const currentLang = localStorage.getItem('appLang') || 'en';
      setLang((prev) => (prev !== currentLang ? currentLang : prev));
    };
    window.addEventListener('storage', handleStorageChange);
    const interval = setInterval(handleStorageChange, 500);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  const t = lang === 'en' ? en : ar;
  const isRtl = lang === 'ar';

  const highlights = [
    { num: '01', label: isRtl ? 'موقع استراتيجي' : 'Prime Location' },
    { num: '02', label: isRtl ? 'تصميم عصري' : 'Modern Design' },
    { num: '03', label: isRtl ? 'عائد مرتفع' : 'High ROI' },
  ];

  return (
    <section
      aria-label={t.heroTitleLine1 || 'Luxury Real Estate'}
      className="relative min-h-screen w-full bg-[#070707] text-white overflow-hidden flex items-center pt-24 pb-16 border-b border-white/10"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Subtle Ambient Gold Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 start-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-[160px] bg-amber-500/10 pointer-events-none"
      />

      {/* Subtle Architectural Grid Pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.25) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 max-w-[1600px] mx-auto w-full px-6 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16">
          {/* Primary Hero Column */}
          <div className={`lg:col-span-8 ${isRtl ? 'text-right' : 'text-left'}`}>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="inline-flex items-center gap-3 bg-[#0d0d0d] border border-amber-500/35 px-4 py-2 rounded-sm mb-6"
            >
              <span aria-hidden="true" className="w-2 h-2 rounded-full bg-amber-400" />
              <span
                className={`text-amber-400 font-bold text-[10px] uppercase ${
                  isRtl ? 'tracking-[0.12em]' : 'tracking-[0.28em]'
                }`}
              >
                {t.heroTag}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2 }}
              className="text-white font-serif leading-[1.03] text-4xl sm:text-6xl md:text-7xl uppercase"
            >
              <span className="block">{t.heroTitleLine1}</span>
              <span className="block text-amber-400 italic mt-2">
                {t.heroTitleLine2}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-7 max-w-2xl text-gray-300 font-light text-base sm:text-lg md:text-xl leading-relaxed"
            >
              {t.heroDesc}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/properties/ajman"
                className={`group inline-flex items-center gap-2.5 px-7 py-4 bg-amber-500 text-black hover:bg-amber-400 text-[10px] font-black uppercase rounded-sm transition-all duration-300 cursor-pointer ${
                  isRtl ? 'tracking-[0.12em]' : 'tracking-[0.28em]'
                }`}
              >
                <span>{t.discoverBtn}</span>
                <ArrowUpRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>

              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className={`px-7 py-4 border border-white/20 bg-[#0d0d0d] text-white hover:border-amber-400 hover:text-amber-400 text-[10px] font-bold uppercase rounded-sm transition-all duration-300 cursor-pointer ${
                  isRtl ? 'tracking-[0.12em]' : 'tracking-[0.28em]'
                }`}
              >
                {t.contactBtn}
              </button>
            </motion.div>
          </div>

          {/* Side Pillars Column */}
          <ol className="lg:col-span-4 flex flex-col gap-5">
            {highlights.map((item, idx) => (
              <motion.li
                key={item.num}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + idx * 0.1, duration: 0.6 }}
                className={`bg-[#0d0d0d] border border-white/10 hover:border-amber-500/45 px-6 py-6 rounded-sm flex items-center justify-between gap-4 transition-colors duration-300 group ${
                  isRtl ? 'text-right' : 'text-left'
                }`}
              >
                <div>
                  <span className="text-amber-400 font-serif font-bold text-2xl block mb-1">
                    {item.num}
                  </span>
                  <span
                    className={`text-gray-200 text-xs font-bold uppercase group-hover:text-white transition-colors ${
                      isRtl ? 'tracking-[0.08em]' : 'tracking-[0.2em]'
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="w-8 h-[1.5px] bg-amber-500/50 group-hover:w-12 group-hover:bg-amber-400 transition-all duration-300 shrink-0"
                />
              </motion.li>
            ))}
          </ol>
        </div>
      </div>

      {/* Bottom Gold Accent */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-amber-500/70 via-amber-500/20 to-transparent pointer-events-none"
      />

      {isModalOpen && (
        <Suspense fallback={null}>
          <RegisterModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </Suspense>
      )}
    </section>
  );
};

export default LuxuryHero;