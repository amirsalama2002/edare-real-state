import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import en from '../i18n/en.json';
import ar from '../i18n/ar.json';

const UltraModernSection = () => {
  const [lang, setLang] = useState(() => localStorage.getItem('appLang') || 'en');

  // استخدام MotionValue بدلاً من useState لمنع إعادة الريندر عند تحريك الماوس
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springX = useSpring(rawX, { stiffness: 60, damping: 28 });
  const springY = useSpring(rawY, { stiffness: 60, damping: 28 });

  useEffect(() => {
    const handleStorageChange = () => {
      const currentLang = localStorage.getItem('appLang') || 'en';
      setLang((prev) => (prev !== currentLang ? currentLang : prev));
    };

    const handleMouseMove = (e) => {
      rawX.set((e.clientX / window.innerWidth - 0.5) * 16);
      rawY.set((e.clientY / window.innerHeight - 0.5) * 16);
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    const interval = setInterval(handleStorageChange, 500);

    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [rawX, rawY]);

  const t = lang === 'en' ? en : ar;
  const isRtl = lang === 'ar';

  const steps = [
    { num: '01', label: t.ultraStep1 },
    { num: '02', label: t.ultraStep2 },
    { num: '03', label: t.ultraStep3 },
  ];

  return (
    <section
      aria-labelledby="ultra-modern-heading"
      className="relative bg-[#050505] text-white py-28 md:py-36 overflow-hidden border-t border-white/10"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Subtle Gold Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-amber-500/5 rounded-full blur-[150px] pointer-events-none"
      />

      {/* Watermark Logo Background */}
      <motion.div
        aria-hidden="true"
        style={{ x: springX, y: springY }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.02] select-none"
      >
        <span className="text-[28vw] font-serif whitespace-nowrap uppercase text-white">
          {t.company}
        </span>
      </motion.div>

      <div className="max-w-[1600px] mx-auto px-6 md:px-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-center">
          {/* الجانب الأول: معرض الصور */}
          <div className="lg:col-span-6 relative">
            <div className="relative h-[460px] sm:h-[540px] md:h-[620px] rounded-sm overflow-hidden border border-white/10 bg-neutral-950 shadow-2xl">
              <motion.div
                initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full"
              >
                <img
                  src="/imgse/edara18.avif"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                  alt={isRtl ? 'فرص عقارية متميزة في عجمان' : 'Prime Real Estate Opportunities'}
                />
              </motion.div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15 pointer-events-none"
              />
            </div>

            {/* الصورة الصغيرة العائمة */}
            <motion.div
              style={{ x: springX, y: springY }}
              className={`hidden md:block absolute -bottom-8 ${
                isRtl ? '-left-8' : '-right-8'
              } w-56 h-72 rounded-sm overflow-hidden z-20 border-4 border-[#050505] ring-1 ring-amber-500/35 shadow-2xl bg-neutral-900`}
            >
              <img
                src="/imgse/edara19.avif"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
                alt={isRtl ? 'تصميم عقاري فاخر' : 'Luxury Property Detail'}
              />
            </motion.div>
          </div>

          {/* الجانب الثاني: المحتوى */}
          <div className={`lg:col-span-6 ${isRtl ? 'text-right' : 'text-left'}`}>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2
                id="ultra-modern-heading"
                className="text-4xl sm:text-5xl md:text-7xl font-serif leading-tight mb-8 tracking-tight text-white"
              >
                {t.ultraCrafting} <br />
                <span className="text-amber-400 italic">{t.ultraImpossible}</span>
              </h2>

              <div className="flex items-start gap-6 mb-10">
                <div aria-hidden="true" className="w-[1.5px] min-h-[72px] bg-amber-500/50 shrink-0 mt-1" />
                <p className="text-base sm:text-lg md:text-xl font-light text-gray-300 leading-relaxed max-w-xl">
                  {t.ultraDescription}
                </p>
              </div>

              {/* الزر */}
              <Link
                to="/discover-Luxury-edara"
                className="group relative inline-flex items-center justify-center px-9 py-4 bg-white text-black overflow-hidden rounded-sm transition-all duration-300 shadow-lg border border-white/15 cursor-pointer mb-12"
              >
                <span
                  className={`relative z-10 text-[10px] font-black uppercase transition-colors duration-300 group-hover:text-black ${
                    isRtl ? 'tracking-[0.14em]' : 'tracking-[0.32em]'
                  }`}
                >
                  {t.ultraDiscoverBtn}
                </span>

                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-amber-400 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"
                />
              </Link>

              {/* الأرقام التسلسلية (01 / 02 / 03) */}
              <ol className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-lg">
                {steps.map((step, idx) => (
                  <li
                    key={step.num}
                    className={`flex flex-col gap-1 ${
                      idx === 1 ? 'text-amber-400' : 'text-gray-400'
                    }`}
                  >
                    <span className="text-xs font-serif font-bold">{step.num}</span>
                    <span
                      className={`text-[10px] font-bold uppercase ${
                        isRtl ? 'tracking-[0.08em]' : 'tracking-[0.2em]'
                      }`}
                    >
                      {step.label}
                    </span>
                  </li>
                ))}
              </ol>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UltraModernSection;