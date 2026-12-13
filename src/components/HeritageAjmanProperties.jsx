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

  const properties = useMemo(
    () => [
      {
        id: 1,
        title: t.prop_title_1,
        location: t.prop_loc_1,
        price: '1,200,000',
        beds: 3,
        baths: 2,
        area: '1,850',
        images: [
          'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000',
          'https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1000',
        ],
      },
      {
        id: 2,
        title: t.prop_title_2,
        location: t.prop_loc_2,
        price: '5,800,000',
        beds: 6,
        baths: 5,
        area: '5,400',
        images: [
          'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1000',
          'https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1000',
        ],
      },
      {
        id: 3,
        title: t.prop_title_3,
        location: t.prop_loc_3,
        price: '950,000',
        beds: 2,
        baths: 2,
        area: '1,250',
        images: [
          'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000',
          'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1000',
        ],
      },
      {
        id: 4,
        title: t.prop_title_4,
        location: t.prop_loc_4,
        price: '1,100,000',
        beds: 3,
        baths: 3,
        area: '2,100',
        images: [
          'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000',
          'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000',
        ],
      },
      {
        id: 5,
        title: t.prop_title_5,
        location: t.prop_loc_5,
        price: '3,200,000',
        beds: 4,
        baths: 4,
        area: '3,800',
        images: [
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1000',
          'https://images.unsplash.com/photo-1600607687940-c52af036999b?q=80&w=1000',
        ],
      },
      {
        id: 6,
        title: t.prop_title_6,
        location: t.prop_loc_6,
        price: '750,000',
        beds: 1,
        baths: 1,
        area: '980',
        images: [
          'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?q=80&w=1000',
          'https://images.unsplash.com/photo-1515263487990-61b07816b324?q=80&w=1000',
        ],
      },
    ],
    [t]
  );

  return (
    <section
      aria-labelledby="heritage-ajman-heading"
      className="bg-[#050505] min-h-screen text-white pt-24 md:pt-40 pb-20 px-4 md:px-16 font-sans overflow-hidden relative"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* 🌌 الخلفية السينمائية */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-[#c5a059]/10 to-transparent pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-40 left-[-10%] opacity-[0.02] pointer-events-none hidden lg:block select-none"
      >
        <span className="text-[400px] font-black leading-none uppercase">Ajman</span>
      </div>

      {/* 🖼️ Fullscreen Gallery (تجربة عرض راقية وواضحة) */}
      <AnimatePresence>
        {activeGallery && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeGallery.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[500] bg-black/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-8 md:p-10"
            dir={isRtl ? 'rtl' : 'ltr'}
          >
            {/* Top Header */}
            <div className="flex items-center justify-between gap-4 z-[510] pb-3 border-b border-white/10">
              <div className={isRtl ? 'text-right' : 'text-left'}>
                <h3 className="text-white font-bold text-lg sm:text-2xl tracking-tight">
                  {activeGallery.title}
                </h3>
                <p className="text-[#c5a059] text-[10px] sm:text-xs uppercase tracking-widest mt-1">
                  {activeGallery.location} • {activeGallery.price} AED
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
            <div className="relative flex-1 min-h-0 my-4 flex items-center justify-center">
              <div className="w-full h-full max-w-6xl rounded-2xl overflow-hidden border border-white/10 bg-[#0a0a0a] shadow-2xl">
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
            <div className="flex items-center justify-center gap-3 z-[510] pt-2">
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
      <div className="max-w-[1400px] mx-auto mb-16 md:mb-32 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="inline-flex items-center gap-3 mb-6 px-4 py-1 border border-[#c5a059]/30 rounded-full bg-[#c5a059]/5">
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

      {/* 🏆 الشبكة (Modern Responsive Grid) */}
      <ul
        role="list"
        className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-x-12 md:gap-y-24"
      >
        {properties.map((item, idx) => (
          <motion.li
            key={item.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: idx * 0.1 }}
            viewport={{ once: true, amount: 'some' }}
            className="flex flex-col group relative"
          >
            {/* الصورة بتصميم "Card" عالمي */}
            <div
              className="relative h-[400px] md:h-[500px] mb-6 overflow-hidden cursor-pointer rounded-2xl md:rounded-none"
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
                      className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-[1.5s] group-hover:scale-110"
                      alt={
                        isRtl
                          ? `${item.title} - ${item.location}`
                          : `${item.title} - ${item.location}`
                      }
                    />
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* السعر - عائم (Floating) */}
              <div className="absolute top-4 start-4 z-20">
                <div className="bg-white text-black px-4 py-2 text-xs font-black tracking-widest shadow-2xl">
                  {item.price} <span className="text-[10px] opacity-60 italic">AED</span>
                </div>
              </div>

              {/* طبقة تظليل ذكية */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity pointer-events-none"
              />
            </div>

            {/* تفاصيل العقار */}
            <div className="px-2">
              <div className="flex items-center gap-2 text-[#c5a059] text-[10px] uppercase tracking-[0.3em] mb-3 font-bold">
                <MapPin size={12} strokeWidth={3} aria-hidden="true" /> {item.location}
              </div>
              <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tighter text-white mb-6 group-hover:text-[#c5a059] transition-colors leading-tight">
                {item.title}
              </h2>

              {/* أيقونات المواصفات (Grid 3 columns) */}
              <div className="flex justify-between items-center border-y border-white/10 py-5 mb-6">
                <div className="flex flex-col items-center flex-1">
                  <BedDouble
                    size={18}
                    className="mb-1 text-[#c5a059] opacity-80"
                    aria-hidden="true"
                  />
                  <span className="text-[10px] uppercase tracking-widest font-medium text-white/50">
                    {item.beds} {isRtl ? 'غرفة' : 'Beds'}
                  </span>
                </div>
                <div aria-hidden="true" className="h-8 w-[1px] bg-white/10" />
                <div className="flex flex-col items-center flex-1">
                  <Bath
                    size={18}
                    className="mb-1 text-[#c5a059] opacity-80"
                    aria-hidden="true"
                  />
                  <span className="text-[10px] uppercase tracking-widest font-medium text-white/50">
                    {item.baths} {isRtl ? 'حمام' : 'Baths'}
                  </span>
                </div>
                <div aria-hidden="true" className="h-8 w-[1px] bg-white/10" />
                <div className="flex flex-col items-center flex-1">
                  <Maximize2
                    size={18}
                    className="mb-1 text-[#c5a059] opacity-80"
                    aria-hidden="true"
                  />
                  <span className="text-[10px] uppercase tracking-widest font-medium text-white/50">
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
          </motion.li>
        ))}
      </ul>

      {/* 🏺 التذييل (Minimalist Footer) */}
      <div className="mt-40 py-20 border-t border-white/5 text-center">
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