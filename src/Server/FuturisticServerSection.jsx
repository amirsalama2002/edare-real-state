import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import en from '../i18n/en.json';
import ar from '../i18n/ar.json';

const FuturisticServerSection = () => {
  const [lang, setLang] = useState(() => localStorage.getItem('appLang') || 'en');
  const spotlightRef = useRef(null);

  useEffect(() => {
    const updateLang = () => {
      const currentLang = localStorage.getItem('appLang') || 'en';
      setLang((prev) => (prev !== currentLang ? currentLang : prev));
    };

    const handleMouseMove = (e) => {
      if (spotlightRef.current) {
        spotlightRef.current.style.background = `radial-gradient(600px at ${e.clientX}px ${e.clientY}px, rgba(245, 158, 11, 0.1), transparent 80%)`;
      }
    };

    window.addEventListener('storage', updateLang);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    const interval = setInterval(updateLang, 500);

    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', updateLang);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const t = lang === 'en' ? en : ar;
  const isRtl = lang === 'ar';

  const pillars = [
    { num: '01', titleKey: 'ultraFeatureTitle1', descKey: 'ultraFeatureDesc1' },
    { num: '02', titleKey: 'ultraFeatureTitle2', descKey: 'ultraFeatureDesc2' },
    { num: '03', titleKey: 'ultraFeatureTitle3', descKey: 'ultraFeatureDesc3' },
  ];

  const highlights = isRtl
    ? ['سوق عجمان العقاري', 'عقود موثقة', 'عوائد مدروسة', 'استشارات متخصصة']
    : ['AJMAN_MARKET', 'VERIFIED_DEALS', 'HIGH_ROI', 'DEDICATED_ADVISORY'];

  return (
    <section
      aria-labelledby="futuristic-server-heading"
      className="relative min-h-screen bg-[#070707] text-white py-24 md:py-36 flex items-center justify-center overflow-hidden border-t border-white/10"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Subtle Interactive Gold Spotlight */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute inset-0 z-0 opacity-40 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(600px at 0px 0px, rgba(245, 158, 11, 0.1), transparent 80%)',
        }}
      />

      {/* Subtle Ambient Gold Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 start-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-amber-500/5 blur-[150px] rounded-full pointer-events-none"
      />

      <div className="max-w-[1600px] mx-auto px-6 md:px-16 w-full relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65 }}
            className="inline-block px-4 py-2 mb-6 border border-amber-500/35 rounded-sm bg-[#0d0d0d]"
          >
            <span
              className={`text-amber-400 text-[10px] font-bold uppercase ${
                isRtl ? 'tracking-[0.14em]' : 'tracking-[0.35em]'
              }`}
            >
              {t.ultraTag}
            </span>
          </motion.div>

          <motion.h2
            id="futuristic-server-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight uppercase"
          >
            {t.ultraTitle}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="text-gray-300 text-base sm:text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed"
          >
            {t.ultraDesc}
          </motion.p>
        </div>

        {/* Cards Grid */}
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {pillars.map((item, idx) => (
            <motion.li
              key={item.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className={`relative p-8 rounded-sm bg-[#0d0d0d] border border-white/10 hover:border-amber-500/45 transition-all duration-300 group overflow-hidden flex flex-col justify-between ${
                isRtl ? 'text-right' : 'text-left'
              }`}
            >
              <div className="relative z-10">
                <div
                  aria-hidden="true"
                  className="w-12 h-12 mb-6 rounded-sm border border-amber-500/35 bg-amber-500/10 flex items-center justify-center text-amber-400 group-hover:bg-amber-500 group-hover:text-black transition-colors duration-300"
                >
                  <span className="font-mono text-base font-bold">{item.num}</span>
                </div>

                <h3 className="text-white text-xl md:text-2xl font-serif mb-3">
                  {t[item.titleKey]}
                </h3>

                <p className="text-gray-300 text-sm font-light leading-relaxed">
                  {t[item.descKey]}
                </p>
              </div>

              <div
                aria-hidden="true"
                className="w-10 h-[1.5px] bg-amber-500/50 mt-8 group-hover:w-20 group-hover:bg-amber-400 transition-all duration-300"
              />
            </motion.li>
          ))}
        </ol>

        {/* Bottom Highlights Strip */}
        <motion.ul
          role="list"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="mt-14 bg-[#0d0d0d] border border-white/10 rounded-sm py-4 px-6 md:px-10 flex flex-wrap justify-center items-center gap-6 md:gap-12"
        >
          {highlights.map((label) => (
            <li
              key={label}
              className={`text-[10px] font-bold text-gray-300 hover:text-amber-400 transition-colors uppercase ${
                isRtl ? 'tracking-[0.1em]' : 'tracking-[0.24em]'
              }`}
            >
              {label}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
};

export default FuturisticServerSection;