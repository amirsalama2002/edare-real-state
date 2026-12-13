import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import en from '../i18n/en.json';
import ar from '../i18n/ar.json';

const VisionSection = () => {
  const [lang, setLang] = useState(() => localStorage.getItem('appLang') || 'en');
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-35, 35]);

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

  const visionAlt = isRtl
    ? 'عمارة فاخرة في عجمان - إدارة العقارية'
    : 'Luxury Architecture in Ajman - Edara Real Estate';

  return (
    <section
      ref={sectionRef}
      aria-label={t.visionTitle || 'Vision'}
      className="relative bg-[#050505] text-white py-28 md:py-36 overflow-hidden border-t border-white/10"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-16">
        <div className="flex flex-col lg:flex-row items-center gap-14 lg:gap-24">
          {/* الجانب البصري: الصورة + المربع العائم */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative h-[460px] md:h-[620px] overflow-hidden rounded-sm border border-white/10 bg-neutral-950 shadow-2xl">
              <motion.img
                style={{ y }}
                src="/imgse/edara8.webp"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover scale-110 will-change-transform"
                alt={visionAlt}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none"
              />
            </div>

            {/* المربع العائم */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`mt-4 md:mt-0 md:absolute md:-bottom-6 ${
                isRtl ? 'md:-left-6 text-right' : 'md:-right-6 text-left'
              } bg-[#0e0e0e] border border-amber-500/35 px-7 py-6 md:px-9 md:py-7 rounded-sm shadow-2xl z-20`}
            >
              <p
                className={`text-amber-400 text-[10px] font-bold uppercase mb-1.5 ${
                  isRtl ? 'tracking-[0.12em]' : 'tracking-[0.28em]'
                }`}
              >
                {t.mottoTag}
              </p>
              <p className="text-white font-serif text-xl md:text-2xl italic">
                {t.mottoText}
              </p>
            </motion.div>
          </div>

          {/* الجانب النصي */}
          <div className={`w-full lg:w-1/2 ${isRtl ? 'text-right' : 'text-left'}`}>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span
                className={`text-[10px] font-bold uppercase text-amber-400/90 mb-4 block ${
                  isRtl ? 'tracking-[0.14em]' : 'tracking-[0.35em]'
                }`}
              >
                {t.visionTag}
              </span>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white mb-7 leading-tight">
                {t.visionTitle}
              </h2>

              <div className="space-y-5 text-gray-300 font-light text-base md:text-lg leading-relaxed">
                <p>{t.visionPara1}</p>
                <p>{t.visionPara2}</p>
              </div>

              {/* زر الانتقال لصفحة من نحن */}
              <div className="mt-10 flex items-center gap-5">
                <span aria-hidden="true" className="h-[1px] w-12 bg-amber-500/60" />
                <Link
                  to="/about-edara"
                  className={`text-amber-400 hover:text-white text-[10px] font-bold uppercase transition-colors cursor-pointer ${
                    isRtl ? 'tracking-[0.15em]' : 'tracking-[0.3em]'
                  }`}
                >
                  {t.about}
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;