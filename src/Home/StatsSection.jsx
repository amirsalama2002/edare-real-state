import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import en from '../i18n/en.json';
import ar from '../i18n/ar.json';

const stats = [
  { id: 1, number: '5+', labelKey: 'statYears' },
  { id: 2, number: '150+', labelKey: 'statProjects' },
  { id: 3, number: '1K+', labelKey: 'statFamilies' },
  { id: 4, number: '03', labelKey: 'statCities' },
];

const StatsSection = () => {
  const [lang, setLang] = useState(() => localStorage.getItem('appLang') || 'en');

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

  return (
    <section
      aria-labelledby="stats-section-heading"
      className="relative bg-[#070707] text-white py-28 md:py-32 overflow-hidden border-t border-white/10"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <h2 id="stats-section-heading" className="sr-only">
        {isRtl ? 'إحصائيات وأرقام إدارة العقارية' : 'Edara Real Estate Key Statistics'}
      </h2>

      {/* Subtle Watermark Background */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none opacity-[0.03] text-[11vw] lg:text-[9vw] font-serif whitespace-nowrap text-white uppercase tracking-widest"
      >
        {isRtl ? t.excellence : 'EXCELLENCE'}
      </div>

      <div className="max-w-[1600px] mx-auto px-6 md:px-16 relative z-10">
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 lg:gap-16">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.12, duration: 0.7 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center group"
            >
              <dd className="text-5xl sm:text-6xl md:text-7xl font-serif text-white mb-4 tracking-tight group-hover:text-amber-400 transition-colors duration-300">
                {stat.number}
              </dd>

              <div
                aria-hidden="true"
                className="w-8 h-[1.5px] bg-amber-500/50 mb-5 group-hover:w-16 group-hover:bg-amber-400 transition-all duration-400"
              />

              <dt
                className={`text-[10px] md:text-xs text-gray-400 uppercase font-bold leading-relaxed ${
                  isRtl ? 'tracking-[0.12em]' : 'tracking-[0.3em]'
                }`}
              >
                {t[stat.labelKey]}
              </dt>
            </motion.div>
          ))}
        </dl>

        {/* Section Footer */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="mt-24 pt-14 border-t border-white/10 text-center max-w-2xl mx-auto"
        >
          <p className="text-gray-400 font-light text-base md:text-lg mb-8 italic leading-relaxed">
            {t.statsLegacyNote}
          </p>

          <Link
            to="/services-edara"
            className={`group inline-flex items-center gap-4 text-amber-400 hover:text-white text-[10px] font-bold uppercase transition-colors cursor-pointer ${
              isRtl ? 'tracking-[0.15em]' : 'tracking-[0.35em]'
            }`}
          >
            <span>{t.exploreBtn}</span>
            <span
              aria-hidden="true"
              className="h-[1px] w-10 bg-amber-500/60 group-hover:w-16 group-hover:bg-white transition-all duration-300"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default StatsSection;