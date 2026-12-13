import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import en from '../i18n/en.json';
import ar from '../i18n/ar.json';

const PhilosophySection = () => {
  const [lang, setLang] = useState(() => localStorage.getItem('appLang') || 'en');

  useEffect(() => {
    const updateLang = () => {
      const currentLang = localStorage.getItem('appLang') || 'en';
      setLang((prev) => (prev !== currentLang ? currentLang : prev));
    };

    window.addEventListener('storage', updateLang);
    const interval = setInterval(updateLang, 500);

    return () => {
      window.removeEventListener('storage', updateLang);
      clearInterval(interval);
    };
  }, []);

  const t = lang === 'en' ? en : ar;
  const isRtl = lang === 'ar';

  const titleWords = (t.philosophyTitle || '').trim().split(/\s+/);
  const firstPart = titleWords[0] || '';
  const restPart = titleWords.slice(1).join(' ');

  const stats = [
    { num: t.stat1Num, label: t.stat1Label },
    { num: t.stat2Num, label: t.stat2Label },
    { num: t.stat3Num, label: t.stat3Label },
  ];

  return (
    <section
      aria-labelledby="philosophy-section-heading"
      className="relative py-24 md:py-36 bg-[#070707] text-white overflow-hidden border-t border-white/10"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Subtle Ambient Gold Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 end-0 -translate-y-1/2 w-[450px] h-[450px] bg-amber-500/10 rounded-full blur-[150px] pointer-events-none"
      />

      {/* Subtle Watermark Background */}
      <div
        aria-hidden="true"
        className="hidden md:flex absolute inset-0 items-center justify-center overflow-hidden pointer-events-none opacity-[0.025] select-none"
      >
        <span className="text-[14vw] lg:text-[11vw] font-serif uppercase leading-none whitespace-nowrap text-white">
          {isRtl ? 'عمارة' : 'Architecture'}
        </span>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 md:px-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16">
          {/* الجانب البصري: الصور المتداخلة */}
          <div className="lg:col-span-6 relative h-[440px] sm:h-[520px] md:h-[580px]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className={`absolute top-0 ${
                isRtl ? 'right-0' : 'left-0'
              } w-4/5 h-4/5 rounded-sm overflow-hidden border border-white/10 bg-neutral-950 shadow-2xl group`}
            >
              <img
                src="/imgse/edara13.webp"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                alt={isRtl ? 'عمارة حديثة في عجمان' : 'Modern Architecture in Ajman'}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/15 pointer-events-none"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.75, delay: 0.15 }}
              className={`absolute bottom-0 ${
                isRtl ? 'left-0' : 'right-0'
              } w-3/5 h-3/5 rounded-sm overflow-hidden border-4 border-[#070707] ring-1 ring-amber-500/35 shadow-2xl z-20 bg-neutral-900 group`}
            >
              <img
                src="/imgse/edara12.webp"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                alt={isRtl ? 'تصميم داخلي عقاري فاخر' : 'Luxury Interior Design'}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none"
              />
            </motion.div>
          </div>

          {/* الجانب النصي: المحتوى والعدادات */}
          <div className={`lg:col-span-6 ${isRtl ? 'text-right' : 'text-left'}`}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.7 }}
            >
              <span
                className={`text-amber-400 font-bold text-[10px] uppercase mb-4 block ${
                  isRtl ? 'tracking-[0.14em]' : 'tracking-[0.35em]'
                }`}
              >
                {t.philosophyTag}
              </span>

              <h2
                id="philosophy-section-heading"
                className="text-3xl sm:text-5xl md:text-6xl font-serif font-bold mb-6 leading-tight text-white"
              >
                <span className="block">{firstPart}</span>
                {restPart && (
                  <span className="block text-amber-400 italic mt-1">{restPart}</span>
                )}
              </h2>

              <p
                className={`text-gray-300 text-base md:text-lg font-light leading-relaxed mb-10 max-w-xl border-amber-500/50 ${
                  isRtl ? 'border-r-2 pr-5' : 'border-l-2 pl-5'
                }`}
              >
                {t.philosophyDesc}
              </p>

              {/* العدادات */}
              <dl className="grid grid-cols-3 gap-4 sm:gap-6 pt-7 border-t border-white/10">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="bg-[#0d0d0d] border border-white/10 hover:border-amber-500/35 p-4 sm:p-5 rounded-sm transition-colors duration-300"
                  >
                    <dd
                      dir="ltr"
                      className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-white mb-1"
                    >
                      {stat.num}
                    </dd>
                    <dt
                      className={`text-[10px] text-amber-400 font-bold uppercase leading-snug ${
                        isRtl ? 'tracking-[0.06em]' : 'tracking-[0.18em]'
                      }`}
                    >
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;