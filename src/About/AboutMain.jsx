import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import en from '../i18n/en.json';
import ar from '../i18n/ar.json';

const AboutMain = () => {
  // قراءة اللغة الابتدائية
  const [lang, setLang] = useState(() => localStorage.getItem('appLang') || 'en');

  useEffect(() => {
    // وظيفة لتحديث اللغة عند تغيرها فقط
    const updateLang = () => {
      const currentLang = localStorage.getItem('appLang') || 'en';
      setLang((prev) => (prev !== currentLang ? currentLang : prev));
    };

    // 1. مراقبة التغييرات من تبويبات أخرى
    window.addEventListener('storage', updateLang);

    // 2. مراقبة التغيير في نفس التبويب دون إعادة ريندر زائدة
    const interval = setInterval(updateLang, 500);

    return () => {
      window.removeEventListener('storage', updateLang);
      clearInterval(interval);
    };
  }, []);

  const t = lang === 'en' ? en : ar;
  const isRtl = lang === 'ar';

  const aboutImageAlt = t.aboutMainTitle
    ? `${t.aboutMainTitle} - ${t.company || 'Edara'}`
    : isRtl
      ? 'عقارات فاخرة - إدارة العقارية'
      : 'Luxury Real Estate - Edara';

  return (
    <main
      className={`bg-black text-white min-h-screen ${isRtl ? 'font-serif-ar' : 'font-sans'}`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <section
        aria-labelledby="about-main-heading"
        className="py-24 px-6 md:px-20 max-w-7xl mx-auto"
      >
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            key={lang}
            initial={{ opacity: 0, x: isRtl ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <span className="text-amber-500 tracking-[0.4em] text-xs font-bold uppercase block">
              {t.aboutSectionTag}
            </span>
            <h2
              id="about-main-heading"
              className={`text-4xl md:text-7xl leading-[1.1] ${isRtl ? 'font-bold' : 'font-serif'}`}
            >
              {t.aboutMainTitle}
            </h2>
            <p className="text-gray-400 text-lg font-light leading-relaxed">
              {t.aboutDescription}
            </p>

            <div className="grid md:grid-cols-2 gap-8 pt-8 border-t border-white/10">
              <div>
                <h3 className="text-white font-bold mb-2">{t.aboutMissionTitle}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{t.aboutMissionDesc}</p>
              </div>
              <div>
                <h3 className="text-white font-bold mb-2">{t.aboutVisionTitle}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{t.aboutVisionDesc}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 'some' }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-neutral-900 rounded-sm overflow-hidden">
              <img
                src="/imgse/edara9.avif"
                loading="eager"
                decoding="async"
                alt={aboutImageAlt}
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              />
            </div>
            <div
              aria-hidden="true"
              className={`absolute bottom-10 ${isRtl ? 'left-10' : 'right-10'} bg-white text-black p-8 hidden md:block shadow-2xl`}
            >
              <p className={`text-2xl italic ${isRtl ? 'font-bold' : 'font-serif'}`}>
                "{t.mottoText}"
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default AboutMain;