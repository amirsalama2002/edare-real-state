import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import en from '../i18n/en.json';
import ar from '../i18n/ar.json';

const sliderData = [
  { id: 1, image: '/imgse/edara1.avif', typeKey: 'standaloneVillas', projectKey: 'mividaGardens', titleKey: 'vistaSprings' },
  { id: 2, image: '/imgse/edara2.avif', typeKey: 'apartments', projectKey: 'marassiRedSea', titleKey: 'marinaViews' },
  { id: 3, image: '/imgse/edara3.jpg', typeKey: 'townhouses', projectKey: 'soulLuxury', titleKey: 'theCliff' },
  { id: 4, image: '/imgse/edara4.jpeg', typeKey: 'apartments', projectKey: 'marassiRedSea', titleKey: 'marinaViews' },
  { id: 5, image: '/imgse/edara5.jpeg', typeKey: 'standaloneVillas', projectKey: 'mividaGardens', titleKey: 'vistaSprings' },
  { id: 6, image: '/imgse/edara6.jpeg', typeKey: 'townhouses', projectKey: 'soulLuxury', titleKey: 'theCliff' },
  { id: 7, image: '/imgse/edara7.jpeg', typeKey: 'apartments', projectKey: 'marassiRedSea', titleKey: 'marinaViews' },
];

function ImageSlider() {
  const [lang, setLang] = useState(() => localStorage.getItem('appLang') || 'en');
  const [index, setIndex] = useState(0);
  const [itemsToShow, setItemsToShow] = useState(3);

  useEffect(() => {
    const handleStorageChange = () => {
      setLang(localStorage.getItem('appLang') || 'en');
    };
    window.addEventListener('storage', handleStorageChange);

    const updateItems = () => {
      if (window.innerWidth < 768) setItemsToShow(1);
      else if (window.innerWidth < 1100) setItemsToShow(2);
      else setItemsToShow(3);
    };
    updateItems();
    window.addEventListener('resize', updateItems);

    const interval = setInterval(handleStorageChange, 500);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('resize', updateItems);
      clearInterval(interval);
    };
  }, []);

  const t = lang === 'en' ? en : ar;
  const isRtl = lang === 'ar';

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % sliderData.length);
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + sliderData.length) % sliderData.length);
  };

  useEffect(() => {
    const timer = setInterval(handleNext, 5000);
    return () => clearInterval(timer);
  }, []);

  const getVisibleItems = () => {
    const items = [];
    for (let i = 0; i < itemsToShow; i++) {
      items.push(sliderData[(index + i) % sliderData.length]);
    }
    return items;
  };

  return (
    <section className="bg-[#070707] text-white py-24 md:py-28 overflow-hidden" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Header Section */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 text-center mb-14 md:mb-16">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-[10px] font-bold uppercase text-amber-500/90 mb-3 block ${
            isRtl ? 'tracking-[0.15em]' : 'tracking-[0.35em]'
          }`}
        >
          {t.communities}
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-serif text-white tracking-tight mb-6"
        >
          {t.launches}
        </motion.h2>

        <div className="w-16 h-[1px] bg-amber-500/40 mx-auto" />
      </div>

      {/* Cards Grid / Slider Area */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <AnimatePresence mode="popLayout" initial={false}>
            {getVisibleItems().map((item, idx) => (
              <motion.article
                key={`${item.id}-${idx}`}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="group relative h-[440px] md:h-[520px] rounded-sm overflow-hidden border border-white/10 hover:border-amber-500/40 transition-colors duration-500 cursor-pointer bg-neutral-950"
              >
                {/* Property Image */}
                <img
                  src={item.image}
                  alt={t[item.titleKey] || 'Property'}
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />

                {/* Top Badge */}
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
                    {t[item.typeKey] || 'PROPERTIES'}
                  </span>
                </div>

                {/* Dark Bottom Gradient for Crystal-Clear Text Contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent z-10" />

                {/* Bottom Content */}
                <div
                  className={`absolute inset-x-0 bottom-0 p-6 md:p-8 z-20 ${
                    isRtl ? 'text-right' : 'text-left'
                  }`}
                >
                  <p
                    className={`text-[10px] font-semibold uppercase text-gray-300 mb-2 ${
                      isRtl ? 'tracking-[0.08em]' : 'tracking-[0.25em]'
                    }`}
                  >
                    {t[item.projectKey] || 'AJMAN'}
                  </p>

                  <h3 className="text-2xl md:text-3xl font-serif text-white leading-snug mb-4">
                    {t[item.titleKey] || 'Luxury Property'}
                  </h3>

                  <div className="w-10 h-[1.5px] bg-amber-500/70 group-hover:w-20 transition-all duration-500" />
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Controls: Arrows + Indicators */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6" dir="ltr">
          {/* Indicators */}
          <div className="flex items-center gap-2.5">
            {sliderData.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-[3px] rounded-full cursor-pointer transition-all duration-400 ${
                  index === i ? 'w-12 bg-amber-500' : 'w-5 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>

          {/* Prev / Next Buttons */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:border-amber-500/60 hover:bg-amber-500/10 text-white flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:border-amber-500/60 hover:bg-amber-500/10 text-white flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ImageSlider;