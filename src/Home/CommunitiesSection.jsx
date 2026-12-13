import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import en from '../i18n/en.json';
import ar from '../i18n/ar.json';

const communities = [
  {
    id: 1,
    nameKey: 'Marassi',
    locationKey: 'NorthCoast',
    image: '/imgse/edara14.webp',
    imageSmall: '/imgse/edara14.avif',
  },
  {
    id: 2,
    nameKey: 'Mivida',
    locationKey: 'NewCairo',
    image: '/imgse/edara15.webp',
    imageSmall: '/imgse/edara15.avif',
  },
  {
    id: 3,
    nameKey: 'UptownCairo',
    locationKey: 'Mokattam',
    image: '/imgse/edara16.webp',
    imageSmall: '/imgse/edara16.avif',
  },
  {
    id: 4,
    nameKey: 'Soul',
    locationKey: 'NorthCoast',
    image: '../imgse/edara17.webp',
    imageSmall: '../imgse/edara17.avif',
  },
];

const CommunitiesSection = () => {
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
      aria-label={t.exploreTitle || 'Communities'}
      className="bg-[#0a0a0a] text-white py-24 md:py-28 px-6 md:px-16"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between lg:items-end mb-14 gap-8">
          <div className="max-w-2xl text-start">
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-6xl font-serif text-white mb-5 leading-tight"
            >
              {t.exploreTitle}
            </motion.h2>
            <p className="text-gray-400 text-base md:text-lg font-light leading-relaxed">
              {t.exploreDesc}
            </p>
          </div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="shrink-0 self-start lg:self-auto"
          >
            <Link
              to="/communities"
              className={`border border-amber-500/45 bg-amber-500/5 px-7 py-3.5 text-[10px] font-bold uppercase text-amber-400 hover:bg-amber-500 hover:text-black transition-all duration-300 inline-flex items-center justify-center rounded-sm ${
                isRtl ? 'tracking-[0.12em]' : 'tracking-[0.28em]'
              }`}
            >
              {t.communities}
            </Link>
          </motion.div>
        </div>

        {/* Clean Symmetrical 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {communities.map((item, idx) => {
            const communityName = t[item.nameKey] || item.nameKey;
            const communityLocation = t[item.locationKey] || item.locationKey;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="group relative overflow-hidden rounded-sm h-[360px] md:h-[420px] border border-white/10 hover:border-amber-500/45 transition-colors duration-500 bg-neutral-950"
              >
                <Link
                  to="/communities"
                  aria-label={`${communityName} - ${communityLocation}`}
                  className="block w-full h-full relative"
                >
                  {/* Image */}
                  <img
                    src={item.image}
                    srcSet={`${item.imageSmall} 800w, ${item.image} 1260w`}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    alt={`${communityName} - ${communityLocation}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  />

                  {/* Top Location Pill */}
                  <div
                    className={`absolute top-4 ${
                      isRtl ? 'right-4' : 'left-4'
                    } z-20 bg-black/75 backdrop-blur-md border border-white/15 px-3.5 py-1.5 rounded-sm`}
                  >
                    <span
                      className={`text-[10px] font-bold uppercase text-amber-400 block ${
                        isRtl ? 'tracking-[0.08em]' : 'tracking-[0.2em]'
                      }`}
                    >
                      {communityLocation}
                    </span>
                  </div>

                  {/* Strong Dark Overlay for Crisp Readability */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/15 z-10"
                  />

                  {/* Bottom Content */}
                  <div
                    className={`absolute inset-x-0 bottom-0 p-6 md:p-8 z-20 ${
                      isRtl ? 'text-right' : 'text-left'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-2xl md:text-3xl font-serif text-white drop-shadow">
                        {communityName}
                      </h3>
                      <span
                        aria-hidden="true"
                        className="w-10 h-10 rounded-full border border-white/20 bg-black/50 flex items-center justify-center text-amber-400 group-hover:bg-amber-500 group-hover:text-black group-hover:border-amber-500 transition-all duration-300 shrink-0"
                      >
                        <ArrowUpRight size={18} />
                      </span>
                    </div>

                    <div
                      aria-hidden="true"
                      className="w-12 h-[1.5px] bg-amber-500/60 mt-4 group-hover:w-24 transition-all duration-500"
                    />
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CommunitiesSection;