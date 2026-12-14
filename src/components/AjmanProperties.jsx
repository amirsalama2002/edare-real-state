import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Maximize2,
  BedDouble,
  Bath,
  MapPin,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
  Images,
  Sparkles,
} from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, EffectFade } from 'swiper/modules';

// استيراد تنسيقات Swiper
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

import en from '../i18n/en.json';
import ar from '../i18n/ar.json';

const AjmanProperties = () => {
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
      { key: 'all', label: isRtl ? 'الكل' : 'All Ajman' },
      { key: 'towers', label: isRtl ? 'أبراج وسكن' : 'Towers & Residences' },
      { key: 'villas', label: isRtl ? 'فلل وبنتهاوس' : 'Villas & Penthouses' },
    ],
    [isRtl]
  );

  const ajmanStats = useMemo(
    () => [
      {
        value: '100%',
        label: isRtl ? 'تملك حر' : 'Freehold',
      },
      {
        value: '8.5%',
        label: isRtl ? 'عائد إيجاري' : 'Rental Yield',
      },
      {
        value: 'UAE',
        label: isRtl ? 'إمارة عجمان' : 'Ajman Emirate',
      },
    ],
    [isRtl]
  );

  const properties = useMemo(
    () => [
      {
        id: 1,
        category: 'towers',
        tag: isRtl ? 'إطلالة بحرية • عجمان' : 'SEAFRONT • AJMAN',
        title: t.prop_title_1,
        location: t.prop_loc_1,
        price: '1,150,000',
        beds: 3,
        baths: 3,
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
        tag: isRtl ? 'تصميم خاص • عجمان' : 'BESPOKE • AJMAN',
        title: t.prop_title_2,
        location: t.prop_loc_2,
        price: '1,100,000',
        beds: 3,
        baths: 4,
        area: '2,250',
        images: [
          '/imgse/ajman5.webp',
          '/imgse/ajman6.webp',
          '/imgse/ajman7.webp',
          '/imgse/ajman8.webp',
        ],
      },
      {
        id: 3,
        category: 'towers',
        tag: isRtl ? 'سكن عصري • عجمان' : 'URBAN LIVING • AJMAN',
        title: t.prop_title_3,
        location: t.prop_loc_3,
        price: '980,000',
        beds: 2,
        baths: 2,
        area: '1,250',
        images: [
          '/imgse/ajman9.webp',
          '/imgse/ajman10.webp',
          '/imgse/ajman11.webp',
          '/imgse/ajman12.webp',
        ],
      },
      {
        id: 4,
        category: 'towers',
        tag: isRtl ? 'موقع مميز • عجمان' : 'PRIME VIEW • AJMAN',
        title: t.prop_title_4,
        location: t.prop_loc_4,
        price: '1,100,000',
        beds: 3,
        baths: 3,
        area: '1,780',
        images: [
          '/imgse/ajman13.webp',
          '/imgse/ajman14.webp',
          '/imgse/ajman15.webp',
          '/imgse/ajman16.webp',
        ],
      },
      {
        id: 5,
        category: 'villas',
        tag: isRtl ? 'مساحات رحبة • عجمان' : 'ESTATE • AJMAN',
        title: t.prop_title_5,
        location: t.prop_loc_5,
        price: '1,650,000',
        beds: 4,
        baths: 4,
        area: '2,650',
        images: [
          '/imgse/ajman17.webp',
          '/imgse/ajman18.webp',
          '/imgse/ajman19.webp',
          '/imgse/ajman20.webp',
        ],
      },
      {
        id: 6,
        category: 'towers',
        tag: isRtl ? 'استثمار ذكي • عجمان' : 'SMART ROI • AJMAN',
        title: t.prop_title_6,
        location: t.prop_loc_6,
        price: '680,000',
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
    return properties.filter((item) => item.category === selectedCategory);
  }, [properties, selectedCategory]);

  return (
    <section
      aria-labelledby="ajman-properties-heading"
      className="bg-[#050505] min-h-screen text-white pt-32 pb-24 px-6 md:px-16 relative overflow-hidden"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Ambient Gold Glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-[460px] bg-gradient-to-b from-yellow-500/[0.07] to-transparent pointer-events-none"
      />

      {/* Lightbox / Luxury Full-Bleed Gallery Overlay */}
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
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col justify-between w-screen h-screen overflow-hidden"
            dir={isRtl ? 'rtl' : 'ltr'}
          >
            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative z-[120] px-6 sm:px-12 pt-6 pb-4 flex justify-between items-center gap-4 bg-gradient-to-b from-black/90 to-transparent"
            >
              <div className={isRtl ? 'text-right' : 'text-left'}>
                <span className="inline-block text-yellow-500 text-[10px] font-bold uppercase tracking-[0.28em] mb-1">
                  {activeGallery.tag}
                </span>
                <div className="text-white font-serif text-xl sm:text-2xl">
                  {activeGallery.title}
                </div>
                <div className="text-yellow-500 text-[10px] sm:text-xs uppercase tracking-widest mt-1">
                  {activeGallery.location} • {activeGallery.price}{' '}
                  {isRtl ? 'درهم' : 'AED'}
                </div>
              </div>

              <div className="flex items-center gap-3 sm:gap-4 shrink-0">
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
                  className="p-3 bg-white/10 border border-white/15 rounded-full hover:bg-white hover:text-black transition-all cursor-pointer"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Main Large Image Stage */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex-1 w-full px-4 sm:px-12 md:px-20 flex items-center justify-center min-h-0"
            >
              <Swiper
                key={`gallery-${activeGallery.id}-${isRtl ? 'rtl' : 'ltr'}`}
                dir={isRtl ? 'rtl' : 'ltr'}
                modules={[Navigation]}
                navigation={{
                  nextEl: '.lightbox-next',
                  prevEl: '.lightbox-prev',
                }}
                onSwiper={setGallerySwiper}
                onSlideChange={(swiper) => setActiveSlideIndex(swiper.activeIndex)}
                className="h-full w-full rounded-sm overflow-hidden border border-white/10 bg-[#0a0a0a] shadow-2xl"
              >
                {activeGallery.images.map((img, idx) => (
                  <SwiperSlide key={idx} className="!w-full !h-full">
                    <img
                      src={img}
                      loading="eager"
                      decoding="async"
                      className="w-full h-full object-cover select-none"
                      alt={
                        isRtl
                          ? `تصميم داخلي لشقة ${activeGallery.title} في عجمان - لقطة ${idx + 1}`
                          : `${activeGallery.title} apartment interior in Ajman - shot ${idx + 1}`
                      }
                    />
                  </SwiperSlide>
                ))}
              </Swiper>

              <button
                type="button"
                aria-label={isRtl ? 'الصورة السابقة' : 'Previous image'}
                className={`lightbox-prev hidden sm:flex items-center justify-center w-12 h-12 rounded-full bg-black/70 hover:bg-white hover:text-black border border-white/20 text-white transition-all cursor-pointer z-[115] absolute top-1/2 -translate-y-1/2 ${
                  isRtl ? 'right-6 md:right-8' : 'left-6 md:left-8'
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
                aria-label={isRtl ? 'الصورة التالية' : 'Next image'}
                className={`lightbox-next hidden sm:flex items-center justify-center w-12 h-12 rounded-full bg-black/70 hover:bg-white hover:text-black border border-white/20 text-white transition-all cursor-pointer z-[115] absolute top-1/2 -translate-y-1/2 ${
                  isRtl ? 'left-6 md:left-8' : 'right-6 md:right-8'
                }`}
              >
                {isRtl ? (
                  <ChevronLeft size={20} aria-hidden="true" />
                ) : (
                  <ChevronRight size={20} aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Bottom Thumbnails Strip */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative z-[120] px-6 py-5 bg-gradient-to-t from-black/95 to-transparent"
            >
              <div className="flex items-center justify-center gap-2.5 sm:gap-3 overflow-x-auto pb-1">
                {activeGallery.images.map((thumb, idx) => {
                  const isActive = idx === activeSlideIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => gallerySwiper?.slideTo(idx)}
                      aria-label={
                        isRtl ? `الانتقال إلى الصورة ${idx + 1}` : `Go to image ${idx + 1}`
                      }
                      className={`relative w-16 h-11 sm:w-20 sm:h-14 rounded-sm overflow-hidden border transition-all shrink-0 cursor-pointer ${
                        isActive
                          ? 'border-yellow-500 ring-2 ring-yellow-500/40 scale-105 opacity-100'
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
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Section */}
      <div className="max-w-[1800px] mx-auto mb-14 relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 text-yellow-600 uppercase tracking-[0.45em] text-[10px] font-bold mb-4"
          >
            <Sparkles size={13} aria-hidden="true" />
            <span>
              {isRtl ? 'مجموعة عجمان العقارية العالمية' : 'AJMAN GLOBAL REAL ESTATE'}
            </span>
          </motion.div>
          <motion.h1
            id="ajman-properties-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif tracking-tighter"
          >
            {isRtl ? 'عقارات عجمان' : 'Ajman Properties'} <br />
            <span className="text-gray-500 italic font-light text-3xl md:text-5xl">
              {isRtl ? 'التميز في كل زاوية' : 'Defining Luxury'}
            </span>
          </motion.h1>
        </div>

        {/* Global Ajman Highlights Strip */}
        <div className="grid grid-cols-3 gap-4 sm:gap-6 border-t lg:border-t-0 lg:border-s border-white/10 pt-6 lg:pt-0 lg:ps-8">
          {ajmanStats.map((stat, idx) => (
            <div key={idx} className="text-start">
              <div className="text-2xl sm:text-3xl font-serif text-yellow-500 tracking-tight">
                {stat.value}
              </div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-gray-400 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="max-w-[1800px] mx-auto mb-12 relative z-10 flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.2em] font-semibold border transition-all cursor-pointer ${
                  active
                    ? 'bg-yellow-500 text-black border-yellow-500'
                    : 'bg-white/[0.02] text-gray-300 border-white/10 hover:border-yellow-500/40 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="text-xs font-mono text-gray-400 tracking-widest">
          {filteredProperties.length}{' '}
          {isRtl
            ? 'وحدة في عجمان'
            : filteredProperties.length === 1
            ? 'Ajman Residence'
            : 'Ajman Residences'}
        </div>
      </div>

      {/* Grid Section - Luxury Ajman Residences */}
      <ul
        role="list"
        className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 relative z-10"
      >
        {filteredProperties.map((item, idx) => (
          <motion.li
            key={item.id}
            layout
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="group relative bg-[#0a0a0a] border border-white/5 hover:border-yellow-600/35 transition-colors duration-500 overflow-hidden"
          >
            {/* Slider Area */}
            <div
              className="relative h-[400px] md:h-[450px] w-full group/slider overflow-hidden cursor-pointer"
              onClick={() => setActiveGallery(item)}
            >
              <Swiper
                key={`prop-${item.id}-${isRtl ? 'rtl' : 'ltr'}`}
                dir={isRtl ? 'rtl' : 'ltr'}
                modules={[Navigation, Pagination, EffectFade]}
                navigation={{
                  nextEl: `.sn-${item.id}`,
                  prevEl: `.sp-${item.id}`,
                }}
                pagination={{ clickable: true, dynamicBullets: true }}
                effect="fade"
                loop={true}
                className="h-full w-full"
              >
                {item.images.map((img, index) => (
                  <SwiperSlide key={index}>
                    <img
                      src={img}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      alt={
                        isRtl
                          ? `تصميم داخلي لشقة ${item.title} - ${item.location}`
                          : `${item.title} apartment interior - ${item.location}`
                      }
                    />
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Navigation Buttons */}
              <button
                type="button"
                onClick={(e) => e.stopPropagation()}
                aria-label={isRtl ? 'الصورة السابقة' : 'Previous image'}
                className={`sp-${item.id} absolute top-1/2 left-4 z-30 -translate-y-1/2 bg-black/40 backdrop-blur-md p-2 rounded-full opacity-0 group-hover/slider:opacity-100 transition-all text-white cursor-pointer`}
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={(e) => e.stopPropagation()}
                aria-label={isRtl ? 'الصورة التالية' : 'Next image'}
                className={`sn-${item.id} absolute top-1/2 right-4 z-30 -translate-y-1/2 bg-black/40 backdrop-blur-md p-2 rounded-full opacity-0 group-hover/slider:opacity-100 transition-all text-white cursor-pointer`}
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent z-10 pointer-events-none"
              />

              {/* شارة عدد الصور الداخلية */}
              <div
                className={`absolute top-6 ${
                  isRtl ? 'right-6' : 'left-6'
                } z-20 bg-black/70 backdrop-blur-md border border-white/15 text-white px-3 py-1.5 text-[10px] font-bold tracking-widest inline-flex items-center gap-1.5`}
              >
                <Images size={12} className="text-yellow-500" aria-hidden="true" />
                <span>{item.images.length}</span>
              </div>

              {/* شارة السعر */}
              <div
                className={`absolute top-6 ${
                  isRtl ? 'left-6' : 'right-6'
                } z-20 bg-white text-black px-4 py-2 text-[11px] font-black tracking-widest`}
              >
                {item.price} <span className="text-[9px]">{isRtl ? 'درهم' : 'AED'}</span>
              </div>
            </div>

            {/* Content Area */}
            <div className="p-8">
              <div className="flex items-center justify-between gap-2 text-gray-400 text-[10px] uppercase tracking-widest mb-3">
                <span className="inline-flex items-center gap-2">
                  <MapPin size={12} className="text-yellow-600 shrink-0" aria-hidden="true" />
                  {item.location}
                </span>
                <span className="text-yellow-500/90 font-bold">{item.tag}</span>
              </div>
              <h2 className="text-2xl font-serif mb-6 group-hover:text-yellow-600 transition-colors h-16">
                {item.title}
              </h2>

              <div className="flex items-center gap-6 border-t border-white/5 pt-6 text-gray-400 text-xs">
                <div className="flex items-center gap-2">
                  <BedDouble size={16} aria-hidden="true" /> <span>{item.beds}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Bath size={16} aria-hidden="true" /> <span>{item.baths}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Maximize2 size={16} aria-hidden="true" /> <span>{item.area}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveGallery(item)}
                  aria-label={isRtl ? `عرض صور ${item.title}` : `View ${item.title} gallery`}
                  className="ms-auto p-3 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all duration-500 cursor-pointer"
                >
                  <ArrowUpRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default AjmanProperties;