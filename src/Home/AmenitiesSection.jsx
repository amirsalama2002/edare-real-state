import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Palmtree, Waves, ShieldCheck, Coffee } from 'lucide-react';
import en from '../i18n/en.json';
import ar from '../i18n/ar.json';

const amenitiesData = [
  { id: 1, icon: <Waves size={26} aria-hidden="true" />, titleKey: 'amenity1Title', descKey: 'amenity1Desc' },
  { id: 2, icon: <Palmtree size={26} aria-hidden="true" />, titleKey: 'amenity2Title', descKey: 'amenity2Desc' },
  { id: 3, icon: <ShieldCheck size={26} aria-hidden="true" />, titleKey: 'amenity3Title', descKey: 'amenity3Desc' },
  { id: 4, icon: <Coffee size={26} aria-hidden="true" />, titleKey: 'amenity4Title', descKey: 'amenity4Desc' },
];

const AmenitiesSection = () => {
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
      aria-labelledby="amenities-section-heading"
      className="relative bg-[#070707] text-white py-24 md:py-32 overflow-hidden border-t border-white/10"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Subtle Gold Glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 end-0 w-[450px] h-[450px] bg-amber-500/10 blur-[150px] rounded-full pointer-events-none"
      />

      <div className="max-w-[1600px] mx-auto px-6 md:px-16 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 gap-8">
          <div className={isRtl ? 'text-right' : 'text-left'}>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`text-amber-400 text-[10px] uppercase font-bold mb-3 ${
                isRtl ? 'tracking-[0.14em]' : 'tracking-[0.35em]'
              }`}
            >
              {t.amenitiesTag}
            </motion.p>

            <motion.h2
              id="amenities-section-heading"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl md:text-6xl font-serif text-white leading-tight"
            >
              {t.amenitiesTitle}
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className={`text-gray-300 max-w-md font-light text-sm md:text-base leading-relaxed ${
              isRtl ? 'text-right' : 'text-left'
            }`}
          >
            {t.amenitiesDesc}
          </motion.p>
        </div>

        {/* Cards Grid */}
        <ul role="list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {amenitiesData.map((item, idx) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.6 }}
              whileHover={{ y: -6 }}
              className={`bg-[#0d0d0d] border border-white/10 hover:border-amber-500/45 p-8 rounded-sm transition-all duration-300 group flex flex-col justify-between ${
                isRtl ? 'text-right' : 'text-left'
              }`}
            >
              <div>
                <div
                  aria-hidden="true"
                  className="w-12 h-12 rounded-sm border border-amber-500/35 bg-amber-500/10 text-amber-400 flex items-center justify-center mb-7 group-hover:bg-amber-500 group-hover:text-black transition-colors duration-300"
                >
                  {item.icon}
                </div>

                <h3 className="text-xl md:text-2xl font-serif text-white mb-3">
                  {t[item.titleKey]}
                </h3>

                <p className="text-gray-300 text-sm font-light leading-relaxed">
                  {t[item.descKey]}
                </p>
              </div>

              <div
                aria-hidden="true"
                className="w-8 h-[1.5px] bg-amber-500/50 mt-7 group-hover:w-16 group-hover:bg-amber-400 transition-all duration-300"
              />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default AmenitiesSection;