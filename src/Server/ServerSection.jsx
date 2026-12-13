import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ShieldCheck, Zap, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import en from '../i18n/en.json';
import ar from '../i18n/ar.json';

const ServerSection = () => {
  const [lang, setLang] = useState(() => localStorage.getItem('appLang') || 'en');
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-24, 24]);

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

  const features = [
    {
      id: 'secure',
      icon: <ShieldCheck size={22} aria-hidden="true" />,
      title: t.secureTitle,
      desc: t.secureDesc,
    },
    {
      id: 'speed',
      icon: <Zap size={22} aria-hidden="true" />,
      title: t.speedTitle,
      desc: t.speedDesc,
    },
  ];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="server-section-heading"
      className="relative bg-[#070707] text-white py-24 md:py-36 overflow-hidden border-t border-white/10"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Subtle Gold Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 end-0 -translate-y-1/2 w-[450px] h-[450px] bg-amber-500/10 rounded-full blur-[150px] pointer-events-none"
      />

      <div className="max-w-[1600px] mx-auto px-6 md:px-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16">
          {/* الجانب البصري */}
          <div className="lg:col-span-6 relative">
            <div className="relative h-[440px] sm:h-[520px] md:h-[580px] overflow-hidden rounded-sm shadow-2xl bg-neutral-950 border border-white/10 hover:border-amber-500/40 transition-colors duration-500 group">
              <motion.img
                style={{ y }}
                src="/imgse/edara18.webp"
                // srcSet="https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=800 800w, https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=1260 1260w"
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover scale-105 transition-transform duration-1000 ease-out group-hover:scale-110"
                alt={isRtl ? 'إدارة عقارية ذكية وموثوقة في عجمان' : 'Smart Real Estate Management in Ajman'}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/15 pointer-events-none"
              />
            </div>

            {/* المربع العائم الموحد بالهوية الذهبية والداكنة */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65 }}
              className={`mt-4 md:mt-0 md:absolute md:-bottom-6 ${
                isRtl ? 'md:-left-6 text-right' : 'md:-right-6 text-left'
              } bg-[#0e0e0e] border border-amber-500/35 px-7 py-6 md:px-8 md:py-7 rounded-sm shadow-2xl z-20 max-w-md`}
            >
              <div className="flex items-center gap-3 mb-2">
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 bg-amber-400 rounded-full animate-pulse shrink-0"
                />
                <p
                  className={`text-amber-400 text-[10px] uppercase font-bold ${
                    isRtl ? 'tracking-[0.12em]' : 'tracking-[0.25em]'
                  }`}
                >
                  {t.serverStatus}
                </p>
              </div>
              <p className="text-white font-serif text-xl md:text-2xl italic leading-snug">
                “{t.serverMotto}”
              </p>
            </motion.div>
          </div>

          {/* الجانب النصي */}
          <div className={`lg:col-span-6 ${isRtl ? 'text-right' : 'text-left'}`}>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.7 }}
            >
              <span
                className={`text-[10px] text-amber-400 uppercase mb-4 block font-bold ${
                  isRtl ? 'tracking-[0.14em]' : 'tracking-[0.35em]'
                }`}
              >
                {t.serverTag}
              </span>

              <h2
                id="server-section-heading"
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-8 leading-tight"
              >
                {t.serverTitle}
              </h2>

              <ul role="list" className="space-y-6">
                {features.map((feat) => (
                  <li
                    key={feat.id}
                    className="flex gap-5 items-start bg-[#0d0d0d] border border-white/10 hover:border-amber-500/40 p-6 rounded-sm transition-colors duration-300 group"
                  >
                    <div
                      aria-hidden="true"
                      className="w-11 h-11 rounded-sm border border-amber-500/35 bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-amber-500 group-hover:text-black transition-colors duration-300"
                    >
                      {feat.icon}
                    </div>
                    <div>
                      <h3
                        className={`text-white text-sm uppercase font-bold mb-1.5 ${
                          isRtl ? 'tracking-[0.08em]' : 'tracking-[0.2em]'
                        }`}
                      >
                        {feat.title}
                      </h3>
                      <p className="text-gray-300 text-sm font-light leading-relaxed">
                        {feat.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              {/* زر التواصل */}
              <div className="mt-10 flex items-center gap-4">
                <span aria-hidden="true" className="h-[1.5px] w-12 bg-amber-500/60" />
                <Link
                  to="/properties/ajman"
                  className={`group inline-flex items-center gap-2 text-amber-400 hover:text-white text-[10px] font-bold uppercase transition-colors cursor-pointer ${
                    isRtl ? 'tracking-[0.14em]' : 'tracking-[0.3em]'
                  }`}
                >
                  <span>{t.serverContact}</span>
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServerSection;