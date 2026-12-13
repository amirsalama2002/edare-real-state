import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import en from '../i18n/en.json';
import ar from '../i18n/ar.json';

const VisionaryTeam = () => {
  const [lang, setLang] = useState(() => localStorage.getItem('appLang') || 'en');

  useEffect(() => {
    const updateLang = () => {
      const currentLang = localStorage.getItem('appLang') || 'en';
      setLang((prev) => (prev !== currentLang ? currentLang : prev));
    };

    window.addEventListener('storage', updateLang);
    const interval = setInterval(updateLang, 500);

    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', updateLang);
    };
  }, []);

  const t = lang === 'en' ? en : ar;
  const isRtl = lang === 'ar';

  const titleWords = (t.aboutTitle || '').trim().split(/\s+/);
  const firstPart = titleWords.slice(0, 2).join(' ');
  const restPart = titleWords.slice(2).join(' ');

  const coreValues = [t.values1, t.values2, t.values3].filter(Boolean);

  return (
    <section
      aria-labelledby="visionary-team-heading"
      className="relative py-24 md:py-36 bg-[#070707] text-white overflow-hidden border-t border-white/10"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Subtle Gold Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute -top-24 start-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[150px] pointer-events-none"
      />

      <div className="max-w-[1600px] mx-auto px-6 md:px-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* الجانب الأول: فلسفة الشركة والقيم */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.75 }}
            className={`lg:col-span-6 ${isRtl ? 'text-right' : 'text-left'}`}
          >
            <span
              className={`text-amber-400 font-bold text-[10px] uppercase block mb-4 ${
                isRtl ? 'tracking-[0.14em]' : 'tracking-[0.35em]'
              }`}
            >
              {t.aboutTag}
            </span>

            <h2
              id="visionary-team-heading"
              className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-white leading-tight uppercase mb-6"
            >
              <span className="block">{firstPart}</span>
              {restPart && (
                <span className="block text-amber-400 italic mt-1">
                  {restPart}
                </span>
              )}
            </h2>

            <p className="text-gray-300 text-base md:text-lg font-light leading-relaxed max-w-xl mb-10 border-s-2 border-amber-500/50 ps-5">
              {t.aboutDesc}
            </p>

            {/* القيم الجوهرية */}
            <ul role="list" className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {coreValues.map((val, i) => (
                <li
                  key={i}
                  className="bg-[#0d0d0d] border border-white/10 hover:border-amber-500/40 p-4 rounded-sm transition-colors duration-300 group cursor-default"
                >
                  <div
                    aria-hidden="true"
                    className="h-[1.5px] w-8 bg-amber-500/60 group-hover:w-14 group-hover:bg-amber-400 transition-all duration-300 mb-3"
                  />
                  <p
                    className={`text-[10px] text-gray-200 group-hover:text-white font-bold uppercase transition-colors ${
                      isRtl ? 'tracking-[0.08em]' : 'tracking-[0.2em]'
                    }`}
                  >
                    {val}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* الجانب الثاني: كارت المستشارين وفريق العمل */}
          <motion.div
            className="lg:col-span-6 relative"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.75, delay: 0.1 }}
          >
            <div className="relative z-10 p-8 sm:p-10 md:p-12 bg-[#0d0d0d] border border-white/10 hover:border-amber-500/35 transition-colors duration-300 rounded-sm shadow-2xl">
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-4">
                {t.teamTitle}
              </h3>

              <p className="text-gray-300 font-light text-base md:text-lg leading-relaxed mb-8 italic">
                “{t.teamDesc}”
              </p>

              {/* صور أعضاء الفريق */}
              <div className="flex items-center -space-x-3 rtl:space-x-reverse">
                {[1, 2, 3, 4].map((num) => (
                  <motion.div
                    key={num}
                    whileHover={{ y: -6, scale: 1.06 }}
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-[#0d0d0d] ring-1 ring-amber-500/30 bg-neutral-800 overflow-hidden transition-transform duration-300"
                  >
                    <img
                      src={`https://i.pravatar.cc/150?u=${num + 10}`}
                      loading="lazy"
                      decoding="async"
                      alt={isRtl ? `عضو فريق ${num}` : `Team Member ${num}`}
                      className="w-full h-full object-cover transition-transform duration-300"
                    />
                  </motion.div>
                ))}

                <div
                  dir="ltr"
                  aria-label={isRtl ? 'أكثر من 25 خبيراً' : 'More than 25 experts'}
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-[#0d0d0d] bg-amber-500 flex items-center justify-center text-black font-black text-xs shadow-lg"
                >
                  +25
                </div>
              </div>

              {/* اقتباس ختامي */}
              <div
                className={`mt-10 pt-6 border-t border-white/10 text-[10px] text-amber-400/80 uppercase font-bold ${
                  isRtl ? 'tracking-[0.1em]' : 'tracking-[0.25em]'
                }`}
              >
                Excellence is not an act, but a habit.
              </div>
            </div>

            {/* إطار ديكوري خلفي متناسق مع اتجاه RTL/LTR */}
            <div
              aria-hidden="true"
              className={`hidden sm:block absolute -bottom-4 ${
                isRtl ? '-left-4' : '-right-4'
              } w-full h-full border border-amber-500/20 rounded-sm -z-0 pointer-events-none`}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VisionaryTeam;