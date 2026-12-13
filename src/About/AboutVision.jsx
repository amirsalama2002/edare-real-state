import React from 'react';
import { motion } from 'framer-motion';

const AboutVision = ({ t, isRtl }) => {
  return (
    <section
      aria-labelledby="about-vision-heading"
      dir={isRtl ? 'rtl' : 'ltr'}
      className="relative py-24 md:py-36 bg-[#070707] text-white overflow-hidden border-t border-white/10"
    >
      {/* Subtle Gold Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 end-0 w-[450px] h-[450px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none"
      />

      {/* Subtle Watermark Background */}
      <div
        aria-hidden="true"
        className="hidden md:flex absolute inset-0 items-center justify-center opacity-[0.025] select-none pointer-events-none overflow-hidden"
      >
        <span className="text-[14vw] lg:text-[11vw] font-serif italic leading-none whitespace-nowrap text-white">
          {isRtl ? 'رؤيتنا' : 'Vision'}
        </span>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 md:px-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* الجانب البصري: صورة القيادة + بطاقة الاسم */}
          <div className="lg:col-span-5 relative group">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[3/4] overflow-hidden rounded-sm border border-white/10 bg-neutral-950 shadow-2xl"
            >
              <img
                src="../../public/imgse/edara20.jpg"
                // srcSet="https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=600 600w, https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200 1200w"
                sizes="(max-width: 1024px) 100vw, 42vw"
                loading="lazy"
                decoding="async"
                alt={isRtl ? 'القيادة التنفيذية لإدارة العقارات' : 'EDARA Leadership'}
                className="w-full h-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-3 border border-amber-500/25 pointer-events-none rounded-sm"
              />
            </motion.div>

            {/* بطاقة الاسم */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ delay: 0.15, duration: 0.65 }}
              className={`mt-4 sm:mt-0 sm:absolute sm:-bottom-6 ${
                isRtl ? 'sm:-left-6 text-right' : 'sm:-right-6 text-left'
              } bg-[#0e0e0e] border border-amber-500/35 px-6 py-5 md:px-7 md:py-6 rounded-sm text-white min-w-[240px] shadow-2xl z-20`}
            >
              <p
                className={`text-amber-400 font-mono text-[10px] mb-1.5 uppercase font-bold ${
                  isRtl ? 'tracking-[0.1em]' : 'tracking-[0.24em]'
                }`}
              >
                {isRtl ? 'رئيس مجلس الإدارة' : 'Chairman & Founder'}
              </p>
              <h3 className="text-xl md:text-2xl font-serif tracking-tight leading-snug text-white">
                {isRtl ? 'سعادة / راشد' : 'H.E. Rashid'}
              </h3>
            </motion.div>
          </div>

          {/* الجانب النصي: كلمة القيادة */}
          <div className={`lg:col-span-7 space-y-8 ${isRtl ? 'text-right' : 'text-left'}`}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.7 }}
            >
              <span
                className={`text-amber-400 text-[10px] font-black uppercase mb-4 block ${
                  isRtl ? 'tracking-[0.14em]' : 'tracking-[0.35em]'
                }`}
              >
                {isRtl ? 'كلمة القيادة' : 'LEADERSHIP NOTE'}
              </span>

              <h2
                id="about-vision-heading"
                className="text-3xl sm:text-4xl md:text-6xl font-serif leading-tight mb-7 text-white"
              >
                {isRtl
                  ? 'نحن لا نبني عقارات، بل نصيغ مستقبلاً يليق بإرث عجمان.'
                  : "We don't build properties; we craft a legacy for Ajman's future."}
              </h2>

              <div
                className={`space-y-5 text-gray-300 text-base md:text-lg font-light leading-relaxed italic border-amber-500/45 ${
                  isRtl ? 'border-r-2 pr-6' : 'border-l-2 pl-6'
                }`}
              >
                <p>
                  {isRtl
                    ? "في 'إدارة'، نؤمن أن الفخامة ليست مجرد مظهر، بل هي تجربة تبدأ من الفكرة وتنتهي بالابتسامة على وجوه عملائنا."
                    : "At Edara, we believe luxury isn't just an appearance; it’s an experience that starts with a vision and ends with a smile on our clients' faces."}
                </p>
                <p>
                  {isRtl
                    ? 'التزامنا نحو عجمان والإمارات يتجاوز الاستثمار؛ إنه انتماء حقيقي لكل زاوية في هذا الوطن.'
                    : 'Our commitment to Ajman and the UAE goes beyond investment; it’s a true belonging to every corner of this nation.'}
                </p>
              </div>

              {/* التوقيع */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="mt-10 pt-7 border-t border-white/10 flex items-center gap-5"
              >
                <div
                  aria-hidden="true"
                  className="h-14 w-14 rounded-full border border-amber-500/35 bg-amber-500/10 flex items-center justify-center italic font-serif text-xl text-amber-400 shrink-0"
                >
                  M.A
                </div>
                <div>
                  <p
                    className={`text-[10px] text-gray-400 font-bold uppercase ${
                      isRtl ? 'tracking-[0.12em]' : 'tracking-[0.28em]'
                    }`}
                  >
                    {isRtl ? 'توقيع معتمد' : 'Authorized Signature'}
                  </p>
                  <div
                    aria-hidden="true"
                    className="h-[1px] w-28 bg-gradient-to-r from-amber-500/60 to-transparent mt-2"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutVision;