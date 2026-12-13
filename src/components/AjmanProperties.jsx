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
  const [lang] = useState(() => localStorage.getItem('appLang') || 'en');
  const t = lang === 'en' ? en : ar;
  const isRtl = lang === 'ar';

  // حالة لتخزين بيانات الشقة المفتوحة والصورة النشطة داخل المعرض
  const [activeGallery, setActiveGallery] = useState(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [gallerySwiper, setGallerySwiper] = useState(null);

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

  const properties = useMemo(
    () => [
      {
        id: 1,
        title: t.prop_title_1,
        location: t.prop_loc_1,
        price: '1,150,000',
        beds: 3,
        baths: 3,
        area: '1,850',
        images: [
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1400',
          'https://images.unsplash.com/photo-1600607687940-c52af036999b?q=80&w=1400',
          'https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1400',
          'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1400',
          'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1400',
        ],
      },
      {
        id: 2,
        title: t.prop_title_2,
        location: t.prop_loc_2,
        price: '1,450,000',
        beds: 3,
        baths: 4,
        area: '2,250',
        images: [
          'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1400',
          'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1400',
          'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1400',
          'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1400',
          'https://images.unsplash.com/photo-1556912170-453f2c713249?q=80&w=1400',
        ],
      },
      {
        id: 3,
        title: t.prop_title_3,
        location: t.prop_loc_3,
        price: '980,000',
        beds: 2,
        baths: 2,
        area: '1,250',
        images: [
          'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1400',
          'https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1400',
          'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1400',
          'https://images.unsplash.com/photo-1556912170-453f2c713249?q=80&w=1400',
          'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?q=80&w=1400',
        ],
      },
      {
        id: 4,
        title: t.prop_title_4,
        location: t.prop_loc_4,
        price: '1,100,000',
        beds: 3,
        baths: 3,
        area: '1,780',
        images: [
          'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1400',
          'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1400',
          'https://images.unsplash.com/photo-1515263487990-61b07816b324?q=80&w=1400',
          'https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1400',
          'https://images.unsplash.com/photo-1600607687940-c52af036999b?q=80&w=1400',
        ],
      },
      {
        id: 5,
        title: t.prop_title_5,
        location: t.prop_loc_5,
        price: '1,650,000',
        beds: 4,
        baths: 4,
        area: '2,650',
        images: [
          'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1400',
          'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1400',
          'https://images.unsplash.com/photo-1556912170-453f2c713249?q=80&w=1400',
          'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?q=80&w=1400',
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1400',
        ],
      },
      {
        id: 6,
        title: t.prop_title_6,
        location: t.prop_loc_6,
        price: '680,000',
        beds: 1,
        baths: 1,
        area: '980',
        images: [
          'https://images.unsplash.com/photo-1556912170-453f2c713249?q=80&w=1400',
          'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?q=80&w=1400',
          'https://images.unsplash.com/photo-1515263487990-61b07816b324?q=80&w=1400',
          'https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1400',
          'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1400',
        ],
      },
    ],
    [t]
  );

  return (
    <section
      aria-labelledby="ajman-properties-heading"
      className="bg-[#050505] min-h-screen text-white pt-32 pb-20 px-6 md:px-16"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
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
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col justify-between w-screen h-screen overflow-hidden"
            dir={isRtl ? 'rtl' : 'ltr'}
          >
            {/* Top Bar */}
            <div className="relative z-[120] px-6 sm:px-12 pt-6 pb-4 flex justify-between items-center gap-4 bg-gradient-to-b from-black/90 to-transparent">
              <div className={isRtl ? 'text-right' : 'text-left'}>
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
            <div className="relative flex-1 w-full px-4 sm:px-12 md:px-20 flex items-center justify-center min-h-0">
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
            <div className="relative z-[120] px-6 py-5 bg-gradient-to-t from-black/95 to-transparent">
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
      <div className="max-w-[1800px] mx-auto mb-20">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-yellow-600 uppercase tracking-[0.5em] text-[10px] font-bold block mb-4"
        >
          {isRtl ? 'مجموعة حصرية' : 'Exclusive Collection'}
        </motion.span>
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

      {/* Grid Section - 6 Luxury Apartments */}
      <ul
        role="list"
        className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
      >
        {properties.map((item, idx) => (
          <motion.li
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="group relative bg-[#0a0a0a] border border-white/5 hover:border-yellow-600/30 transition-colors duration-500 overflow-hidden"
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
              <div className="flex items-center gap-2 text-gray-400 text-[10px] uppercase tracking-widest mb-3">
                <MapPin size={12} className="text-yellow-600" aria-hidden="true" />
                {item.location}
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
                  className="mr-auto p-3 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all duration-500 cursor-pointer"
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