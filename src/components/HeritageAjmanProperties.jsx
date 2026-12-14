import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Maximize2,
  BedDouble,
  Bath,
  MapPin,
  ArrowUpRight,
  X,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Images,
  SlidersHorizontal,
} from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectFade, Autoplay } from 'swiper/modules';

// استيراد تنسيقات Swiper
import 'swiper/css';
import 'swiper/css/effect-fade';

import en from '../i18n/en.json';
import ar from '../i18n/ar.json';

const HeritageAjmanProperties = () => {
  const [lang, setLang] = useState(() => localStorage.getItem('appLang') || 'en');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeGallery, setActiveGallery] = useState(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [gallerySwiper, setGallerySwiper] = useState(null);

  useEffect(() => {
    const syncLang = () => {
      const currentLang = localStorage.getItem('appLang') || 'en';
      setLang((prev) => (prev !== currentLang ? currentLang : prev));
    };

    window.addEventListener('storage', syncLang);
    const interval = setInterval(syncLang, 500);

    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', syncLang);
    };
  }, []);

  useEffect(() => {
    if (!activeGallery) return;
    setActiveSlideIndex(0);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveGallery(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeGallery]);

  const t = lang === 'en' ? en : ar;
  const isRtl = lang === 'ar';

  const categories = useMemo(
    () => [
      { key: 'all', label: isRtl ? 'الكل' : 'All Collection' },
      { key: 'towers', label: isRtl ? 'أبراج وبنتهاوس' : 'Towers & Penthouses' },
      { key: 'villas', label: isRtl ? 'فلل فاخرة' : 'Signature Villas' },
      { key: 'residences', label: isRtl ? 'شقق سكنية' : 'Residences' },
    ],
    [isRtl]
  );

  const properties = useMemo(
    () => [
      {
        id: 1,
        category: 'towers',
        badge: isRtl ? 'واجهة بحرية' : 'WATERFRONT TOWER',
        title: t.prop_title_1,
        location: t.prop_loc_1,
        price: '1,200,000',
        beds: 3,
        baths: 2,
        area: '1,850',
        images: [
          '/imgse/ajman1.webp',
          '/imgse/ajman2.webp',
          '/imgse/ajman3.webp',
          '/imgse/ajman4.webp',
        ],
      },
      {
        id: 2,
        category: 'villas',
        badge: isRtl ? 'فيلا نخبة' : 'ROYAL VILLA',
        title: t.prop_title_2,
        location: t.prop_loc_2,
        price: '5,800,000',
        beds: 6,
        baths: 5,
        area: '5,400',
        images: [
          '/imgse/ajman9.webp',
          '/imgse/ajman10.webp',
          '/imgse/ajman11.webp',
          '/imgse/ajman12.webp',
        ],
      },
      {
        id: 3,
        category: 'residences',
        badge: isRtl ? 'إطلالة بحرية' : 'SEA VIEW',
        title: t.prop_title_3,
        location: t.prop_loc_3,
        price: '950,000',
        beds: 2,
        baths: 1,
        area: '1,250',
        images: [
          '/imgse/ajman17.webp',
          '/imgse/ajman18.webp',
          '/imgse/ajman19.webp',
          '/imgse/ajman20.webp',
        ],
      },
      {
        id: 4,
        category: 'towers',
        badge: isRtl ? 'موقع استراتيجي' : 'PRIME TOWER',
        title: t.prop_title_4,
        location: t.prop_loc_4,
        price: '1,100,000',
        beds: 3,
        baths: 2,
        area: '2,100',
        images: [
          '/imgse/ajman5.webp',
          '/imgse/ajman6.webp',
          '/imgse/ajman7.webp',
          '/imgse/ajman8.webp',
        ],
      },
      {
        id: 5,
        category: 'villas',
        badge: isRtl ? 'تصميم معاصر' : 'MODERN ESTATE',
        title: t.prop_title_5,
        location: t.prop_loc_5,
        price: '3,200,000',
        beds: 4,
        baths: 4,
        area: '3,800',
        images: [
          '/imgse/ajman13.webp',
          '/imgse/ajman14.webp',
          '/imgse/ajman15.webp',
          '/imgse/ajman16.webp',
        ],
      },
      {
        id: 6,
        category: 'residences',
        badge: isRtl ? 'عائد مرتفع' : 'HIGH ROI',
        title: t.prop_title_6,
        location: t.prop_loc_6,
        price: '750,000',
        beds: 1,
        baths: 1,
        area: '980',
        images: [
          '/imgse/ajman21.webp',
          '/imgse/ajman22.webp',
          '/imgse/ajman23.webp',
          '/imgse/ajman24.webp',
        ],
      },
    ],
    [t, isRtl]
  );

  const filteredProperties = useMemo(() => {
    if (selectedCategory === 'all') return properties;
    return properties.filter((p) => p.category === selectedCategory);
  }, [properties, selectedCategory]);

  return (
    <section
      aria-labelledby="heritage-ajman-heading"
      className="bg-[#050505] min-h-screen text-white pt-24 md:pt-40 pb-20 px-4 sm:px-6 md:px-16 font-sans overflow-hidden relative"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* 🌌 الخلفية السينمائية */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 w-full h-[520px] bg-gradient-to-b from-[#c5a059]/12 to-transparent pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-40 left-[-10%] opacity-[0.02] pointer-events-none hidden lg:block select-none"
      >
        <span className="text-[400px] font-black leading-none uppercase">Ajman</span>
      </div>

      {/* 🖼️ Fullscreen Gallery (تجربة عرض عالمية) */}
      <AnimatePresence>
        {activeGallery && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeGallery.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveGallery(null)}
            className="fixed inset-0 z-[500] bg-black/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-8 md:p-10"
            dir={isRtl ? 'rtl' : 'ltr'}
          >
            {/* Top Header */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between gap-4 z-[510] pb-4 border-b border-white/10"
            >
              <div className={isRtl ? 'text-right' : 'text-left'}>
                <span className="inline-block text-[#c5a059] text-[10px] font-black uppercase tracking-[0.25em] mb-1">
                  {activeGallery.badge}
                </span>
                <h3 className="text-white font-bold text-lg sm:text-2xl tracking-tight">
                  {activeGallery.title}
                </h3>
                <p className="text-white/60 text-xs uppercase tracking-widest mt-1">
                  {activeGallery.location} •{' '}
                  <span className="text-[#c5a059] font-bold">
                    {activeGallery.price} AED
                  </span>
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span
                  dir="ltr"
                  className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-mono tracking-widest text-white"
                >
                  {activeSlideIndex + 1} / {activeGallery.images.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveGallery(null)}
                  aria-label={isRtl ? 'إغلاق المعرض' : 'Close gallery'}
                  className="text-white/80 hover:text-black hover:bg-[#c5a059] transition-all p-2.5 bg-white/10 border border-white/15 rounded-full cursor-pointer"
                >
                  <X size={22} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Main Stage */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex-1 min-h-0 my-4 flex items-center justify-center"
            >
              <div className="w-full h-full max-w-6xl rounded-2xl overflow-hidden border border-white/15 bg-[#0a0a0a] shadow-2xl relative">
                <div
                  aria-hidden="true"
                  className="absolute inset-3 rounded-xl border border-[#c5a059]/25 pointer-events-none z-10"
                />
                <Swiper
                  key={`gallery-${activeGallery.id}-${isRtl ? 'rtl' : 'ltr'}`}
                  dir={isRtl ? 'rtl' : 'ltr'}
                  onSwiper={setGallerySwiper}
                  onSlideChange={(swiper) => setActiveSlideIndex(swiper.activeIndex)}
                  loop
                  className="w-full h-full"
                >
                  {activeGallery.images.map((img, i) => (
                    <SwiperSlide key={i} className="!w-full !h-full">
                      <img
                        src={img}
                        loading="eager"
                        decoding="async"
                        className="w-full h-full object-contain md:object-cover select-none"
                        alt={
                          isRtl
                            ? `${activeGallery.title} - صورة ${i + 1}`
                            : `${activeGallery.title} - image ${i + 1}`
                        }
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>

              {activeGallery.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => gallerySwiper?.slidePrev()}
                    aria-label={isRtl ? 'الصورة السابقة' : 'Previous image'}
                    className={`hidden sm:flex items-center justify-center w-11 h-11 rounded-full bg-black/75 hover:bg-[#c5a059] hover:text-black border border-white/20 text-white transition-all cursor-pointer absolute top-1/2 -translate-y-1/2 z-[515] ${
                      isRtl ? 'right-2 md:right-6' : 'left-2 md:left-6'
                    }`}
                  >
                    {isRtl ? (
                      <ChevronRight size={20} aria-hidden="true" />
                    ) : (
                      <ChevronLeft size={20} aria-hidden="true" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => gallerySwiper?.slideNext()}
                    aria-label={isRtl ? 'الصورة التالية' : 'Next image'}
                    className={`hidden sm:flex items-center justify-center w-11 h-11 rounded-full bg-black/75 hover:bg-[#c5a059] hover:text-black border border-white/20 text-white transition-all cursor-pointer absolute top-1/2 -translate-y-1/2 z-[515] ${
                      isRtl ? 'left-2 md:left-6' : 'right-2 md:right-6'
                    }`}
                  >
                    {isRtl ? (
                      <ChevronLeft size={20} aria-hidden="true" />
                    ) : (
                      <ChevronRight size={20} aria-hidden="true" />
                    )}
                  </button>
                </>
              )}
            </div>

            {/* Thumbnails Strip */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-center gap-3 z-[510] pt-2"
            >
              {activeGallery.images.map((thumb, i) => {
                const isActive = i === activeSlideIndex;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => gallerySwiper?.slideToLoop(i)}
                    aria-label={
                      isRtl ? `عرض الصورة ${i + 1}` : `Show image ${i + 1}`
                    }
                    className={`w-16 h-12 sm:w-20 sm:h-14 rounded-lg overflow-hidden border transition-all cursor-pointer ${
                      isActive
                        ? 'border-[#c5a059] ring-2 ring-[#c5a059]/40 opacity-100 scale-105'
                        : 'border-white/15 opacity-55 hover:opacity-90'
                    }`}
                  >
                    <img
                      src={thumb}
                      loading="lazy"
                      decoding="async"
                      alt=""
                      aria-hidden="true"
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 📜 المقدمة (Responsive Header) */}
      <div className="max-w-[1400px] mx-auto mb-12 md:mb-20 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="inline-flex items-center gap-3 mb-6 px-4 py-1.5 border border-[#c5a059]/35 rounded-full bg-[#c5a059]/10">
            <ShieldCheck size={16} className="text-[#c5a059]" aria-hidden="true" />
            <span className="text-[#c5a059] uppercase tracking-[0.3em] text-[10px] font-bold">
              {isRtl ? 'مجموعة النخبة' : 'THE ELITE COLLECTION'}
            </span>
          </div>
          <h1
            id="heritage-ajman-heading"
            className="text-4xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-6"
          >
            {isRtl ? 'عقارات عجمان' : 'Ajman Heritage'} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c5a059] via-[#f1d28c] to-[#c5a059] italic font-light text-2xl md:text-6xl lowercase tracking-normal">
              {isRtl ? 'حيث تبدأ الحكايات' : 'where luxury meets legacy'}
            </span>
          </h1>
        </motion.div>
      </div>

      {/* 🎛️ شريط التصفية العالمي (Category Filter Bar) */}
      <div className="max-w-[1400px] mx-auto mb-16 md:mb-24 relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.25em] text-white/60 font-bold">
          <SlidersHorizontal size={14} className="text-[#c5a059]" aria-hidden="true" />
          <span>{isRtl ? 'تصفية المجموعة العقارية' : 'Filter Portfolio'}</span>
        </div>

        <div
          role="tablist"
          aria-label={isRtl ? 'تصنيفات العقارات' : 'Property Categories'}
          className="flex flex-wrap items-center justify-center gap-2"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                  active
                    ? 'bg-[#c5a059] text-black border-[#c5a059] shadow-[0_0_24px_rgba(197,160,89,0.28)]'
                    : 'bg-white/[0.03] text-white/70 border-white/10 hover:border-white/25 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="text-xs font-mono text-white/50">
          {filteredProperties.length}{' '}
          {isRtl ? 'عقارات متاحة' : filteredProperties.length === 1 ? 'Property' : 'Properties'}
        </div>
      </div>

      {/* 🏆 الشبكة (Modern Responsive Grid) */}
      <ul
        role="list"
        className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-x-12 md:gap-y-24 relative z-10"
      >
        {filteredProperties.map((item, idx) => (
          <motion.li
            key={item.id}
            layout
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: idx * 0.08 }}
            viewport={{ once: true, amount: 'some' }}
            className="flex flex-col group relative rounded-3xl p-4 sm:p-5 bg-white/[0.015] border border-white/[0.07] hover:border-[#c5a059]/35 transition-colors"
          >
            {/* الصورة بتصميم "Card" عالمي */}
            <div
              className="relative h-[380px] md:h-[470px] mb-6 overflow-hidden cursor-pointer rounded-2xl"
              onClick={() => setActiveGallery(item)}
            >
              <Swiper
                key={`card-${item.id}-${isRtl ? 'rtl' : 'ltr'}`}
                dir={isRtl ? 'rtl' : 'ltr'}
                modules={[Autoplay, EffectFade]}
                effect="fade"
                autoplay={{ delay: 4000 + idx * 500 }}
                loop
                className="h-full"
              >
                {item.images.map((img, i) => (
                  <SwiperSlide key={i}>
                    <img
                      src={img}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover grayscale-[0.35] group-hover:grayscale-0 transition-all duration-[1.5s] group-hover:scale-110"
                      alt={
                        isRtl
                          ? `${item.title} - ${item.location}`
                          : `${item.title} - ${item.location}`
                      }
                    />
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* السعر وشارة الفئة - عائم */}
              <div className="absolute top-4 inset-x-4 z-20 flex items-center justify-between gap-2 pointer-events-none">
                <div className="bg-white text-black px-4 py-2 rounded-lg text-xs font-black tracking-widest shadow-2xl">
                  {item.price} <span className="text-[10px] opacity-65 italic">AED</span>
                </div>

                <span className="px-3 py-1.5 rounded-lg bg-black/65 backdrop-blur-md border border-white/15 text-[#c5a059] text-[10px] font-black tracking-wider uppercase">
                  {item.badge}
                </span>
              </div>

              {/* عداد الصور في الركن السفلي */}
              <div className="absolute bottom-4 end-4 z-20 pointer-events-none">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-white/90 text-[11px] font-mono">
                  <Images size={12} className="text-[#c5a059]" aria-hidden="true" />
                  <span>{item.images.length}</span>
                </span>
              </div>

              {/* طبقة تظليل ذكية */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/25 opacity-75 group-hover:opacity-50 transition-opacity pointer-events-none"
              />
            </div>

            {/* تفاصيل العقار */}
            <div className="px-1 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-[#c5a059] text-[10px] uppercase tracking-[0.3em] mb-3 font-bold">
                  <MapPin size={12} strokeWidth={3} aria-hidden="true" /> {item.location}
                </div>
                <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tighter text-white mb-6 group-hover:text-[#c5a059] transition-colors leading-tight">
                  {item.title}
                </h2>
              </div>

              <div>
                {/* أيقونات المواصفات (Grid 3 columns) */}
                <div className="flex justify-between items-center border-y border-white/10 py-5 mb-6">
                  <div className="flex flex-col items-center flex-1">
                    <BedDouble
                      size={18}
                      className="mb-1 text-[#c5a059] opacity-85"
                      aria-hidden="true"
                    />
                    <span className="text-[10px] uppercase tracking-widest font-medium text-white/60">
                      {item.beds} {isRtl ? 'غرفة' : 'Beds'}
                    </span>
                  </div>
                  <div aria-hidden="true" className="h-8 w-[1px] bg-white/10" />
                  <div className="flex flex-col items-center flex-1">
                    <Bath
                      size={18}
                      className="mb-1 text-[#c5a059] opacity-85"
                      aria-hidden="true"
                    />
                    <span className="text-[10px] uppercase tracking-widest font-medium text-white/60">
                      {item.baths} {isRtl ? 'حمام' : 'Baths'}
                    </span>
                  </div>
                  <div aria-hidden="true" className="h-8 w-[1px] bg-white/10" />
                  <div className="flex flex-col items-center flex-1">
                    <Maximize2
                      size={18}
                      className="mb-1 text-[#c5a059] opacity-85"
                      aria-hidden="true"
                    />
                    <span className="text-[10px] uppercase tracking-widest font-medium text-white/60">
                      {item.area} <span className="text-[8px]">ft²</span>
                    </span>
                  </div>
                </div>

                {/* زر تفاعلي عصري */}
                <motion.button
                  type="button"
                  onClick={() => setActiveGallery(item)}
                  whileHover={{ gap: '20px' }}
                  aria-label={
                    isRtl ? `استكشف صور ${item.title}` : `Explore ${item.title} gallery`
                  }
                  className="flex items-center gap-4 text-white font-black text-[10px] uppercase tracking-[0.4em] transition-all cursor-pointer"
                >
                  {isRtl ? 'استكشف الآن' : 'Explore Now'}
                  <div
                    aria-hidden="true"
                    className="h-[1px] w-8 bg-[#c5a059] group-hover:w-16 transition-all duration-500"
                  />
                  <ArrowUpRight size={16} className="text-[#c5a059]" aria-hidden="true" />
                </motion.button>
              </div>
            </div>
          </motion.li>
        ))}
      </ul>

      {/* 🏺 التذييل (Minimalist Footer) */}
      <div className="mt-40 py-20 border-t border-white/5 text-center relative z-10">
        <div className="max-w-2xl mx-auto px-4">
          <p className="text-[#c5a059] text-xl md:text-3xl italic mb-6">
            {isRtl ? 'حيث تبدأ الحكايات العظيمة' : 'Where Great Stories Begin'}
          </p>
          <p className="text-[10px] md:text-xs text-white/40 tracking-[0.3em] leading-loose uppercase">
            {isRtl
              ? 'نقدم لك أرقى العقارات التي تليق بمقامك في إمارة عجمان العريقة'
              : 'Exquisite properties curated for those who appreciate the finer things in life.'}
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeritageAjmanProperties;