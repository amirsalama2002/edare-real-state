import React, { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  MapPin,
  ArrowUpRight,
  Compass,
  Building2,
  TrendingUp,
  Waves,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const OurCommunities = () => {
  const [lang, setLang] = useState(() => localStorage.getItem('appLang') || 'en');
  const isRtl = lang === 'ar';

  useEffect(() => {
    const handleStorageChange = () => {
      const currentLang = localStorage.getItem('appLang') || 'en';
      setLang((prev) => (prev !== currentLang ? currentLang : prev));
    };

    window.addEventListener('storage', handleStorageChange);
    const interval = setInterval(handleStorageChange, 500);

    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  // إحصائيات استراتيجية عالمية عن إمارة عجمان
  const ajmanHighlights = useMemo(
    () => [
      {
        value: '100%',
        label: isRtl ? 'تملك حر لجميع الجنسيات' : 'Freehold Ownership',
        sub: isRtl ? 'استثمار عقاري آمن ومستدام' : 'For all nationalities',
      },
      {
        value: '8.5%',
        label: isRtl ? 'متوسط العائد الاستثماري' : 'Average Rental Yield',
        sub: isRtl ? 'من الأعلى في دولة الإمارات' : 'Among highest in the UAE',
      },
      {
        value: '25 MIN',
        label: isRtl ? 'إلى مطار دبي الدولي' : 'To Dubai Intl. Airport',
        sub: isRtl ? 'اتصال مباشر بشارع الشيخ محمد بن زايد' : 'Direct E311 & E11 access',
      },
      {
        value: '16 KM',
        label: isRtl ? 'شواطئ وواجهات بحرية' : 'Pristine Coastline',
        sub: isRtl ? 'إطلالات خلابة على الخليج العربي' : 'Arabian Gulf waterfronts',
      },
    ],
    [isRtl]
  );

  // أبرز الوجهات والمجتمعات في عجمان
  const communities = useMemo(
    () => [
      {
        id: '01',
        category: isRtl ? 'واجهة بحرية ومحمية' : 'Waterfront & Nature',
        name: isRtl ? 'مدينة الزوراء' : 'Al Zorah City',
        location: isRtl ? 'ساحل عجمان الشمالي' : 'Northern Ajman Coast',
        tagline: isRtl
          ? 'حيث تلتقي محميات القرم الطبيعية بالرفاهية المعمارية'
          : 'Where Natural Mangroves Meet Architectural Luxury',
        description: isRtl
          ? 'وجهة عالمية متكاملة تضم ملعب غولف بطولة من 18 حفرة، مرسى لليخوت، ومنتجعات شاطئية فاخرة وسط مليون متر مربع من غابات القرم الطبيعية.'
          : 'A world-class coastal sanctuary featuring an 18-hole championship golf course, yacht marina, and ultra-luxury beachfront residences framed by 1 million sqm of natural mangroves.',
        image: '/imgse/edara2.webp',
        metrics: {
          area: isRtl ? '5.4 مليون م²' : '5.4M SQ.M',
          roi: '8.2% ROI',
          type: isRtl ? 'فلل وشقق شاطئية' : 'Beachfront Villas & Residences',
        },
        features: isRtl
          ? ['ملعب غولف عالمي', 'مرسى لليخوت', 'شاطئ خاص 1.6 كم']
          : ['Championship Golf', 'Yacht Marina', '1.6km Private Beach'],
        accent: '#c5a059',
      },
      {
        id: '02',
        category: isRtl ? 'إطلالة بحرية مباشرة' : 'Seafront Living',
        name: isRtl ? 'كورنيش عجمان' : 'Ajman Corniche',
        location: isRtl ? 'الواجهة البحرية المركزية' : 'Central Waterfront',
        tagline: isRtl
          ? 'نبض الحياة العصرية على ضفاف الخليج العربي'
          : 'The Vibrant Pulse of Arabian Gulf Living',
        description: isRtl
          ? 'أبراج سكنية شاهقة بإطلالات بانورامية مفتوحة على البحر، محاطة بأرقى المطاعم العالمية والممشى البحري والفنادق ذات الخمس نجوم.'
          : 'Soaring residential towers offering uninterrupted panoramic sea views, steps away from fine dining, a landscaped promenade, and five-star hospitality.',
        image: '/imgse/edara15.webp',
        metrics: {
          area: isRtl ? 'واجهة 4 كم' : '4KM Promenade',
          roi: '8.8% ROI',
          type: isRtl ? 'أبراج وبنتهاوس' : 'Sky Towers & Penthouses',
        },
        features: isRtl
          ? ['إطلالة بحرية بانورامية', 'ممشى رياضي وبحري', 'خدمات فندقية متكاملة']
          : ['Panoramic Sea Views', 'Waterfront Promenade', '5-Star Amenities'],
        accent: '#d4af37',
      },
      {
        id: '03',
        category: isRtl ? 'قلب المدينة الحيوي' : 'Urban Core',
        name: isRtl ? 'الراشدية وأبراج عجمان ون' : 'Al Rashidiya & Ajman One',
        location: isRtl ? 'وسط إمارة عجمان' : 'Downtown Ajman',
        tagline: isRtl
          ? 'استثمار ذكي في قلب الحركة التجارية والسكنية'
          : 'Smart Urban Investment in the Heart of the Emirate',
        description: isRtl
          ? 'مجمعات سكنية متكاملة الخدمات تتميز بقربها من المراكز التجارية والمدارس والمستشفيات مع سهولة الوصول المباشر إلى دبي والشارقة.'
          : 'Integrated urban residences offering unmatched proximity to shopping destinations, international schools, and direct highway links to Dubai and Sharjah.',
        image: '/imgse/edara16.webp',
        metrics: {
          area: isRtl ? '12 برجاً سكنياً' : '12 Iconic Towers',
          roi: '9.1% ROI',
          type: isRtl ? 'شقق عائلية وتاون هاوس' : 'Family Apartments & Townhouses',
        },
        features: isRtl
          ? ['عائد إيجاري مرتفع', 'أمن وحراسة 24/7', 'نوادي صحية ومسابح']
          : ['High Rental Demand', '24/7 Concierge & Security', 'Health Clubs & Pools'],
        accent: '#b8924a',
      },
      {
        id: '04',
        category: isRtl ? 'مجتمعات الفلل الراقية' : 'Villa Sanctuaries',
        name: isRtl ? 'الياسمين والحليو' : 'Al Yasmeen & Al Helio',
        location: isRtl ? 'شرق عجمان — طريق الشيخ محمد بن زايد' : 'East Ajman — E311 Corridor',
        tagline: isRtl
          ? 'خصوصية العائلة ومساحات رحبة بتصاميم معاصرة'
          : 'Family Privacy & Expansive Contemporary Architecture',
        description: isRtl
          ? 'أرقى مناطق الفلل السكنية الحديثة في عجمان، مصممة للعائلات الباحثة عن الهدوء والمساحات الواسعة والقرب من المحاور الرئيسية للإمارات.'
          : 'Ajman’s premier modern villa districts, thoughtfully master-planned for families seeking tranquility, generous living spaces, and seamless inter-emirate connectivity.',
        image: '/imgse/edara17.webp',
        metrics: {
          area: isRtl ? 'مجتمعات متكاملة' : 'Master-Planned',
          roi: '7.9% ROI',
          type: isRtl ? 'فلل مستقلة وتاون هاوس' : 'Detached Villas & Townhouses',
        },
        features: isRtl
          ? ['حدائق ومساحات خضراء', 'مدارس وجامعات قريبة', 'دقيقتان إلى E311']
          : ['Landscaped Parks', 'Nearby Universities', '2 Mins to E311 Highway'],
        accent: '#c5a059',
      },
    ],
    [isRtl]
  );

  const [activeTab, setActiveTab] = useState(0);
  const current = communities[activeTab] || communities[0];

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  return (
    <section
      ref={containerRef}
      aria-labelledby="ajman-world-heading"
      className="relative bg-[#050505] text-white py-28 md:py-40 px-5 sm:px-8 md:px-16 overflow-hidden border-t border-white/5"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Ambient Architectural Glow */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className={`absolute -top-40 ${
            isRtl ? '-right-40' : '-left-40'
          } w-[650px] h-[650px] rounded-full bg-[#c5a059]/[0.06] blur-[160px]`}
        />
        <div
          className={`absolute bottom-0 ${
            isRtl ? '-left-40' : '-right-40'
          } w-[500px] h-[500px] rounded-full bg-[#c5a059]/[0.04] blur-[150px]`}
        />
      </div>

      <div className="max-w-[1440px] mx-auto relative z-10">
        {/* 1. Editorial Header — About Ajman */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end mb-20 md:mb-28">
          <div className="lg:col-span-7 text-start">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              className="inline-flex items-center gap-3 mb-6"
            >
              <span aria-hidden="true" className="w-10 h-[1px] bg-[#c5a059]" />
              <span className="text-[#c5a059] text-[11px] font-black uppercase tracking-[0.45em]">
                {isRtl ? 'إمارة عجمان • وجهة المستقبل' : 'EMIRATE OF AJMAN • THE RIVIERA OF THE GULF'}
              </span>
            </motion.div>

            <motion.h2
              id="ajman-world-heading"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.75 }}
              className="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.95]"
            >
              {isRtl ? 'اكتشف' : 'Discover'}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c5a059] via-[#f0d48f] to-[#c5a059]">
                {isRtl ? 'عجمان' : 'Ajman'}
              </span>
              <span className="block text-white/35 font-light italic text-2xl sm:text-4xl md:text-5xl mt-3 tracking-normal normal-case">
                {isRtl
                  ? 'لؤلؤة الخليج العربي ووجهة الاستثمار العقاري الذكي'
                  : 'Where coastal serenity meets high-yield real estate'}
              </span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ delay: 0.15 }}
            className={`lg:col-span-5 text-start border-[#c5a059] ${
              isRtl ? 'border-r-2 pr-6' : 'border-l-2 pl-6'
            }`}
          >
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
              {isRtl
                ? 'تتمتع إمارة عجمان بموقع استراتيجي فريد في قلب دولة الإمارات العربية المتحدة، وتجمع بين الشواطئ الذهبية الهادئة والبنية التحتية المتطورة والقوانين الاستثمارية المرنة، مما يجعلها الخيار الأول للسكن الراقي والاستثمار طويل الأمد.'
                : 'Strategically positioned in the heart of the United Arab Emirates, Ajman blends serene Arabian Gulf beaches, modern infrastructure, and investor-friendly regulations—making it a premier destination for luxury living and sustainable capital growth.'}
            </p>
            <Link
              to="/properties/ajman"
              className="inline-flex items-center gap-3 text-xs font-black uppercase tracking-[0.28em] text-[#c5a059] hover:text-white transition-colors group"
            >
              <span>
                {isRtl ? 'تصفح جميع عقارات عجمان' : 'Explore All Ajman Properties'}
              </span>
              <span className="w-9 h-9 rounded-full border border-[#c5a059]/40 flex items-center justify-center group-hover:bg-[#c5a059] group-hover:text-black transition-all">
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </Link>
          </motion.div>
        </div>

        {/* 2. Global Key Metrics Strip */}
        <ul
          role="list"
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-24 md:mb-32"
        >
          {ajmanHighlights.map((stat, idx) => (
            <motion.li
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ delay: idx * 0.08 }}
              className="p-6 sm:p-8 rounded-2xl bg-white/[0.025] border border-white/10 hover:border-[#c5a059]/40 transition-colors text-start"
            >
              <div
                dir="ltr"
                className={`text-3xl sm:text-4xl md:text-5xl font-black text-[#c5a059] tracking-tight mb-2 ${
                  isRtl ? 'text-right' : 'text-left'
                }`}
              >
                {stat.value}
              </div>
              <div className="text-white font-bold text-xs sm:text-sm uppercase tracking-wider mb-1">
                {stat.label}
              </div>
              <div className="text-gray-500 text-xs">{stat.sub}</div>
            </motion.li>
          ))}
        </ul>

        {/* 3. District Selector Tabs */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div className="flex items-center gap-2.5 text-xs font-black uppercase tracking-[0.3em] text-white/70">
            <Compass size={16} className="text-[#c5a059]" aria-hidden="true" />
            <span>{isRtl ? 'أبرز مناطق ومجتمعات عجمان' : 'Signature Districts of Ajman'}</span>
          </div>

          <nav
            aria-label={isRtl ? 'مناطق عجمان' : 'Ajman Districts'}
            className="flex flex-wrap gap-2.5"
          >
            {communities.map((item, idx) => {
              const active = idx === activeTab;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#c5a059] text-black border-[#c5a059] shadow-[0_0_30px_rgba(197,160,89,0.3)]'
                      : 'bg-white/[0.03] text-white/70 border-white/10 hover:border-white/30 hover:text-white'
                  }`}
                >
                  <span className="opacity-60 mx-1.5 font-mono">{item.id}</span>
                  {item.name}
                </button>
              );
            })}
          </nav>
        </div>

        {/* 4. Master Interactive Showcase (Image + Architectural Dossier) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Visual Stage (7 Columns) */}
          <div className="lg:col-span-7 relative min-h-[420px] sm:min-h-[540px] lg:min-h-[640px] rounded-[28px] md:rounded-[40px] overflow-hidden border border-white/10 bg-[#0b0b0b] shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <motion.img
                  style={{ y: imageY }}
                  src={current.image}
                  loading="lazy"
                  decoding="async"
                  alt={`${current.name} - ${current.location}`}
                  className="w-full h-[116%] object-cover"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/30 pointer-events-none"
                />

                {/* Top Floating Badges */}
                <div className="absolute top-6 inset-x-6 sm:inset-x-8 flex items-center justify-between gap-3 z-20">
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[#c5a059] text-[10px] font-black uppercase tracking-[0.22em]">
                    <Sparkles size={12} aria-hidden="true" />
                    {current.category}
                  </span>

                  <span
                    dir="ltr"
                    className="px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white font-mono text-xs"
                  >
                    {current.id} / 0{communities.length}
                  </span>
                </div>

                {/* Bottom Glass Overlay */}
                <div className="absolute bottom-6 inset-x-6 sm:bottom-8 sm:inset-x-8 z-20">
                  <div className="p-5 sm:p-7 rounded-2xl bg-black/60 backdrop-blur-xl border border-white/15 flex flex-wrap items-center justify-between gap-4">
                    <div className="text-start">
                      <div className="flex items-center gap-2 text-[#c5a059] text-[11px] font-bold uppercase tracking-widest mb-1">
                        <MapPin size={14} aria-hidden="true" />
                        <span>{current.location}</span>
                      </div>
                      <div className="text-xl sm:text-3xl font-black uppercase tracking-tight text-white">
                        {current.name}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        dir="ltr"
                        className="px-4 py-2 rounded-xl bg-[#c5a059] text-black font-black text-xs tracking-wider"
                      >
                        {current.metrics.roi}
                      </span>
                      <span className="px-4 py-2 rounded-xl bg-white/10 border border-white/15 text-white font-bold text-xs">
                        {current.metrics.area}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Architectural Dossier Card (5 Columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between p-7 sm:p-10 md:p-12 rounded-[28px] md:rounded-[40px] bg-white/[0.03] border border-white/10 text-start">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[#c5a059] font-mono text-sm tracking-[0.3em]">
                    AJMAN • {current.id}
                  </span>
                  <Waves size={20} className="text-[#c5a059]/70" aria-hidden="true" />
                </div>

                <h3 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white mb-3">
                  {current.name}
                </h3>

                <p className="text-[#c5a059] text-xs sm:text-sm font-semibold mb-6">
                  {current.tagline}
                </p>

                <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-8">
                  {current.description}
                </p>

                {/* Property Classification & Yield Box */}
                <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-black/50 border border-white/10 mb-8">
                  <div>
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-gray-400 mb-1">
                      <Building2 size={13} className="text-[#c5a059]" aria-hidden="true" />
                      <span>{isRtl ? 'نوع الوحدات' : 'Asset Class'}</span>
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-white">
                      {current.metrics.type}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-gray-400 mb-1">
                      <TrendingUp size={13} className="text-[#c5a059]" aria-hidden="true" />
                      <span>{isRtl ? 'العائد المتوقع' : 'Expected Yield'}</span>
                    </div>
                    <div dir="ltr" className={`text-xs sm:text-sm font-bold text-[#c5a059] ${isRtl ? 'text-right' : 'text-left'}`}>
                      {current.metrics.roi}
                    </div>
                  </div>
                </div>

                {/* Key Lifestyle Highlights */}
                <ul role="list" className="space-y-3 mb-10">
                  {current.features.map((feat, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-3 text-xs sm:text-sm text-gray-200"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-[#c5a059] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            {/* Bottom CTA */}
            <div className="pt-6 border-t border-white/10 flex items-center justify-between gap-4">
              <Link
                to="/properties/ajman"
                className="w-full inline-flex items-center justify-center gap-3 px-6 py-4 rounded-full bg-white text-black hover:bg-[#c5a059] transition-colors font-black text-xs uppercase tracking-[0.22em]"
              >
                <span>
                  {isRtl
                    ? `استكشف عقارات ${current.name}`
                    : `Explore ${current.name} Units`}
                </span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurCommunities;