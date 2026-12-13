import React from 'react';
import { motion } from 'framer-motion';

const AboutAjman = ({ t, isRtl }) => {
  const points = [
    { title: t?.ajmanPoint1, desc: t?.ajmanPoint1Desc },
    { title: t?.ajmanPoint2, desc: t?.ajmanPoint2Desc },
  ];

  const mainImageAlt = isRtl
    ? 'أفق عجمان الحديث - إدارة العقارية'
    : 'Ajman Modern Horizon - Edara Real Estate';

  const detailImageAlt = isRtl
    ? 'تفاصيل معمارية فاخرة في عجمان'
    : 'Luxury Architectural Detail in Ajman';

  return (
    <section
      aria-labelledby="about-ajman-heading"
      dir={isRtl ? 'rtl' : 'ltr'}
      className="py-24 md:py-32 bg-[#070707] text-white overflow-hidden relative border-t border-white/10"
    >
      {/* Subtle Background Watermark */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-10 inset-x-0 overflow-hidden pointer-events-none opacity-[0.025] select-none text-center"
      >
        <span className="text-[11vw] lg:text-[9vw] font-serif uppercase leading-none tracking-wider whitespace-nowrap">
          Heritage & Future
        </span>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 md:px-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* الجانب البصري */}
          <div className="lg:col-span-6 relative">
            <div className="relative h-[440px] sm:h-[520px] md:h-[560px] w-full group">
              {/* الصورة الرئيسية */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full h-full rounded-sm overflow-hidden border border-white/10 bg-neutral-950 shadow-2xl"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25 z-10 pointer-events-none"
                />
                <img
                  src="/imgse/edara11.webp"
                  loading="lazy"
                  decoding="async"
                  alt={mainImageAlt}
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />
              </motion.div>

              {/* الصورة الصغيرة الأمامية */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ delay: 0.15, duration: 0.75 }}
                className={`hidden sm:block absolute -bottom-6 ${
                  isRtl ? '-left-6' : '-right-6'
                } w-48 md:w-56 h-56 md:h-64 border-4 border-[#070707] ring-1 ring-amber-500/35 shadow-2xl overflow-hidden z-20 rounded-sm bg-neutral-900`}
              >
                <img
                  src="/imgse/edara10.webp"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  alt={detailImageAlt}
                />
              </motion.div>

              {/* شارة التأسيس */}
              <div
                className={`absolute top-5 ${
                  isRtl ? 'right-5 text-right' : 'left-5 text-left'
                } z-30 border border-amber-500/40 bg-black/80 backdrop-blur-md px-4 py-2.5 rounded-sm`}
              >
                <p
                  className={`text-amber-400 font-mono text-[10px] uppercase leading-tight ${
                    isRtl ? 'tracking-[0.08em]' : 'tracking-[0.2em]'
                  }`}
                >
                  {isRtl ? 'تأسست في' : 'Established in'}
                </p>
                <p className="text-white font-serif text-xl md:text-2xl leading-tight">
                  {isRtl ? 'عجمان' : 'AJMAN'}
                </p>
              </div>
            </div>
          </div>

          {/* الجانب النصي */}
          <div className={`lg:col-span-6 space-y-8 ${isRtl ? 'text-right' : 'text-left'}`}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span aria-hidden="true" className="h-[1.5px] w-10 bg-amber-500/70" />
                <span
                  className={`text-amber-400 text-[10px] font-bold uppercase ${
                    isRtl ? 'tracking-[0.14em]' : 'tracking-[0.35em]'
                  }`}
                >
                  {t?.ajmanTag}
                </span>
              </div>

              <h2
                id="about-ajman-heading"
                className="text-white text-3xl sm:text-4xl md:text-6xl font-serif leading-tight mb-5"
              >
                {t?.ajmanTitle}
              </h2>

              <p className="text-gray-300 text-base md:text-lg font-light leading-relaxed max-w-xl">
                {t?.ajmanDesc}
              </p>
            </motion.div>

            {/* نقاط القوة */}
            <ul role="list" className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {points.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ delay: 0.1 * i, duration: 0.6 }}
                  className="group p-6 md:p-7 border border-white/10 bg-[#0d0d0d] hover:border-amber-500/45 transition-all duration-300 rounded-sm"
                >
                  <h3 className="text-white font-bold text-base md:text-lg mb-2.5 group-hover:text-amber-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-300 text-sm font-light leading-relaxed">
                    {item.desc}
                  </p>
                </motion.li>
              ))}
            </ul>

            {/* إحداثيات المقر في عجمان */}
            <div className="pt-4 border-t border-white/10">
              <p
                dir="ltr"
                className="text-amber-400/75 font-mono text-[10px] sm:text-xs tracking-[0.2em] uppercase"
              >
                25.4052° N, 55.5136° E — EDARA HEADQUARTERS AJMAN
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutAjman;