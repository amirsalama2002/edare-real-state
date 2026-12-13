import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import en from '../i18n/en.json';
import ar from '../i18n/ar.json';


const sliderData = [
  { id: 1, avif: '/imgse/edara1.avif', webp: '/imgse/edara1.webp', fallback: '/imgse/edara1.jpg', typeKey: 'standaloneVillas', projectKey: 'mividaGardens', titleKey: 'vistaSprings' },
  { id: 2, avif: '/imgse/edara2.avif', webp: '/imgse/edara2.webp', fallback: '/imgse/edara2.jpg', typeKey: 'apartments', projectKey: 'marassiRedSea', titleKey: 'marinaViews' },
  { id: 3, avif: '/imgse/edara3.avif', webp: '/imgse/edara3.webp', fallback: '/imgse/edara3.jpg', typeKey: 'townhouses', projectKey: 'soulLuxury', titleKey: 'theCliff' },
  { id: 4, avif: '/imgse/edara4.avif', webp: '/imgse/edara4.webp', fallback: '/imgse/edara4.jpg', typeKey: 'apartments', projectKey: 'marassiRedSea', titleKey: 'marinaViews' },
  { id: 5, avif: '/imgse/edara5.avif', webp: '/imgse/edara5.webp', fallback: '/imgse/edara5.jpg', typeKey: 'standaloneVillas', projectKey: 'mividaGardens', titleKey: 'vistaSprings' },
  { id: 6, avif: '/imgse/edara6.avif', webp: '/imgse/edara6.webp', fallback: '/imgse/edara6.jpg', typeKey: 'townhouses', projectKey: 'soulLuxury', titleKey: 'theCliff' },
  { id: 7, avif: '/imgse/edara7.avif', webp: '/imgse/edara7.webp', fallback: '/imgse/edara7.jpg', typeKey: 'apartments', projectKey: 'marassiRedSea', titleKey: 'marinaViews' },
];


function ImageSlider() {
  const [lang, setLang] = useState(() => localStorage.getItem('appLang') || 'en');
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredDataIndex, setHoveredDataIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false
  );

  useEffect(() => {
    const handleStorageChange = () => {
      const currentLang = localStorage.getItem('appLang') || 'en';
      setLang((prev) => (prev !== currentLang ? currentLang : prev));
    };
    window.addEventListener('storage', handleStorageChange);

    const checkViewport = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile((prev) => (prev !== mobile ? mobile : prev));
    };
    checkViewport();
    window.addEventListener('resize', checkViewport, { passive: true });

    const interval = setInterval(handleStorageChange, 500);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('resize', checkViewport);
      clearInterval(interval);
    };
  }, []);

  const t = lang === 'en' ? en : ar;
  const isRtl = lang === 'ar';

  const handleNext = useCallback(() => {
    setHoveredDataIndex(null);
    setActiveIndex((prev) => (prev + 1) % sliderData.length);
  }, []);

  const handlePrev = useCallback(() => {
    setHoveredDataIndex(null);
    setActiveIndex((prev) => (prev - 1 + sliderData.length) % sliderData.length);
  }, []);

  // إيقاف المؤقت التلقائي مؤقتاً أثناء الوقوف بالماوس على صورة
  useEffect(() => {
    if (hoveredDataIndex !== null || isMobile) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % sliderData.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [hoveredDataIndex, isMobile]);

  const getAltText = (item) => {
    const title = t[item.titleKey] || 'Luxury Property';
    const project = t[item.projectKey] ? ` - ${t[item.projectKey]}` : '';
    const type = t[item.typeKey] ? ` (${t[item.typeKey]})` : '';
    return `${title}${project}${type}`;
  };

  // البطاقة الموسّعة: لو واقف على صورة بتكبر هي، ولو مش واقف بتكون الصورة الأساسية (activeIndex)
  const featuredDataIndex = hoveredDataIndex !== null ? hoveredDataIndex : activeIndex;

  const desktopStripCount = 5;
  const visibleDesktopItems = Array.from({ length: desktopStripCount }, (_, offset) => {
    const dataIndex = (activeIndex + offset) % sliderData.length;
    return {
      ...sliderData[dataIndex],
      dataIndex,
      isFeatured: dataIndex === featuredDataIndex,
    };
  });

  const currentMobileItem = sliderData[activeIndex];

  return (
    <section
      aria-label={t.launches || 'Property Launches'}
      className="bg-[#070707] text-white py-24 md:py-28 overflow-hidden border-t border-white/10"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Header Section */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 text-center mb-14 md:mb-16">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-[10px] font-bold uppercase text-amber-400 mb-3 block ${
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

        <div aria-hidden="true" className="w-16 h-[1px] bg-amber-500/50 mx-auto" />
      </div>

      {/* Gallery Area */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        {isMobile ? (
          /* عرض الموبايل: بطاقة واضحة ومريحة بدون ضغط */
          <div className="relative">
            <motion.article
              key={currentMobileItem.id}
              initial={{ opacity: 0.45, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-[420px] sm:h-[470px] rounded-sm overflow-hidden border border-amber-500/35 bg-[#0c0c0c] shadow-2xl"
            >
              <img
                src={currentMobileItem.image}
                alt={getAltText(currentMobileItem)}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="w-full h-full object-cover"
              />

              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/15" />

              {/* شارة نوع العقار */}
              <div
                className={`absolute top-4 ${
                  isRtl ? 'right-4' : 'left-4'
                } bg-black/75 backdrop-blur-md border border-amber-500/35 px-3 py-1.5 rounded-sm`}
              >
                <span
                  className={`text-[10px] font-bold uppercase text-amber-400 block ${
                    isRtl ? 'tracking-[0.08em]' : 'tracking-[0.2em]'
                  }`}
                >
                  {t[currentMobileItem.typeKey] || 'PROPERTIES'}
                </span>
              </div>

              {/* عداد الشرائح */}
              <div
                className={`absolute top-4 ${
                  isRtl ? 'left-4' : 'right-4'
                } bg-black/75 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-sm text-[11px] font-mono text-gray-200`}
                dir="ltr"
              >
                {activeIndex + 1} / {sliderData.length}
              </div>

              {/* بيانات المشروع */}
              <div
                className={`absolute inset-x-0 bottom-0 p-6 ${
                  isRtl ? 'text-right' : 'text-left'
                }`}
              >
                <p
                  className={`text-[10px] font-semibold uppercase text-amber-400/90 mb-1.5 ${
                    isRtl ? 'tracking-[0.08em]' : 'tracking-[0.22em]'
                  }`}
                >
                  {t[currentMobileItem.projectKey] || 'AJMAN'}
                </p>

                <h3 className="text-2xl sm:text-3xl font-serif text-white leading-snug mb-3">
                  {t[currentMobileItem.titleKey] || 'Luxury Property'}
                </h3>

                <div aria-hidden="true" className="w-12 h-[1.5px] bg-amber-500/80" />
              </div>
            </motion.article>
          </div>
        ) : (
          /* عرض الديسكتوب: نفس تصميم الصورة مع وضوح عالٍ وتكبير عند الوقوف وتصغير للأساسية */
          <div
            onMouseLeave={() => setHoveredDataIndex(null)}
            className="flex items-stretch gap-3 h-[520px] xl:h-[560px]"
          >
            {visibleDesktopItems.map((item) => (
              <motion.article
                key={item.id}
                layout
                onMouseEnter={() => setHoveredDataIndex(item.dataIndex)}
                onClick={() => {
                  setActiveIndex(item.dataIndex);
                  setHoveredDataIndex(null);
                }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className={`relative rounded-sm overflow-hidden cursor-pointer border transition-colors duration-400 ${
                  item.isFeatured
                    ? 'flex-[4.2] border-amber-500/50 shadow-2xl'
                    : 'flex-[0.85] border-white/15 hover:border-amber-500/35'
                } bg-[#0c0c0c]`}
              >
                <img
                  src={item.image}
                  alt={getAltText(item)}
                  loading={item.isFeatured ? 'eager' : 'lazy'}
                  decoding="async"
                  fetchPriority={item.isFeatured ? 'high' : 'auto'}
                  className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
                    item.isFeatured ? 'scale-100' : 'scale-105 brightness-95 contrast-105'
                  }`}
                />

                {/* تدرج خفيف يحافظ على وضوح الصورة ويبرز النصوص */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    item.isFeatured
                      ? 'bg-gradient-to-t from-black/85 via-black/25 to-transparent'
                      : 'bg-gradient-to-t from-black/65 via-black/15 to-transparent'
                  }`}
                />

                {/* تفاصيل البطاقة المكبّرة فقط */}
                {item.isFeatured && (
                  <>
                    <div
                      className={`absolute top-5 ${
                        isRtl ? 'right-5' : 'left-5'
                      } bg-black/75 backdrop-blur-md border border-amber-500/35 px-3.5 py-1.5 rounded-sm`}
                    >
                      <span
                        className={`text-[10px] font-bold uppercase text-amber-400 block ${
                          isRtl ? 'tracking-[0.08em]' : 'tracking-[0.2em]'
                        }`}
                      >
                        {t[item.typeKey] || 'PROPERTIES'}
                      </span>
                    </div>

                    <div
                      className={`absolute inset-x-0 bottom-0 p-7 xl:p-9 ${
                        isRtl ? 'text-right' : 'text-left'
                      }`}
                    >
                      <p
                        className={`text-[11px] font-semibold uppercase text-amber-400/90 mb-2 ${
                          isRtl ? 'tracking-[0.1em]' : 'tracking-[0.25em]'
                        }`}
                      >
                        {t[item.projectKey] || 'AJMAN'}
                      </p>

                      <h3 className="text-3xl xl:text-4xl font-serif text-white leading-tight mb-4">
                        {t[item.titleKey] || 'Luxury Property'}
                      </h3>

                      <div aria-hidden="true" className="w-16 h-[1.5px] bg-amber-500/80" />
                    </div>
                  </>
                )}
              </motion.article>
            ))}
          </div>
        )}

        {/* Controls: Arrows + Indicators */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-6" dir="ltr">
          <div className="flex items-center gap-2.5">
            {sliderData.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => {
                  setHoveredDataIndex(null);
                  setActiveIndex(i);
                }}
                className={`h-[3px] rounded-full cursor-pointer transition-all duration-300 ${
                  activeIndex === i ? 'w-12 bg-amber-500' : 'w-5 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:border-amber-500/60 hover:bg-amber-500/10 text-white flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:border-amber-500/60 hover:bg-amber-500/10 text-white flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ImageSlider;