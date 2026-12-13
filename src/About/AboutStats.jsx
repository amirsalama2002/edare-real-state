import React, { useEffect, useRef, useState, memo } from 'react';
import { motion, useMotionValue, useSpring, useInView } from 'framer-motion';

const Counter = memo(({ value }) => {
  const num = parseInt(value.replace(/\D/g, ''), 10) || 0;
  const suffix = value.replace(/[0-9]/g, '');
  const ref = useRef(null);
  const numberRef = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const [settled, setSettled] = useState(false);

  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { damping: 30, stiffness: 100 });

  useEffect(() => {
    if (!isInView) return;
    motionValue.set(num);

    const unsubscribeChange = springValue.on('change', (latest) => {
      if (numberRef.current) {
        numberRef.current.textContent = String(Math.floor(latest));
      }
    });

    const unsubscribeFinish = springValue.on('animationComplete', () => {
      setSettled(true);
    });

    return () => {
      unsubscribeChange();
      unsubscribeFinish();
    };
  }, [isInView, num, motionValue, springValue]);

  return (
    <span ref={ref} dir="ltr" className="inline-block">
      <span ref={numberRef}>{settled ? num : 0}</span>
      {suffix}
    </span>
  );
});

Counter.displayName = 'Counter';

const AboutStats = ({ t, isRtl }) => {
  const stats = [
    { number: '5+', label: t?.statYears || 'Years of Experience' },
    { number: '150+', label: t?.statProjects || 'Luxury Projects' },
    { number: '1k+', label: t?.statFamilies || 'Happy Families' },
    { number: '03', label: t?.statCities || 'Prime Areas' },
  ];

  return (
    <section
      aria-labelledby="about-stats-heading"
      dir={isRtl ? 'rtl' : 'ltr'}
      className="py-20 md:py-28 lg:py-32 bg-[#070707] text-white relative overflow-hidden border-y border-white/10"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-25 pointer-events-none"
      >
        <div className="absolute top-0 start-1/4 w-56 h-56 md:w-96 md:h-96 bg-amber-500/10 blur-[100px] md:blur-[130px] rounded-full" />
        <div className="absolute bottom-0 end-1/4 w-56 h-56 md:w-96 md:h-96 bg-amber-600/5 blur-[100px] md:blur-[130px] rounded-full" />
      </div>

      {/* Subtle Watermark Background */}
      <div
        aria-hidden="true"
        className="hidden md:flex absolute inset-0 items-center justify-center pointer-events-none overflow-hidden select-none"
      >
        <span className="text-[14vw] lg:text-[11vw] font-serif uppercase text-transparent about-stroke-text opacity-[0.03] whitespace-nowrap">
          {t?.excellence || 'EXCELLENCE'}
        </span>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 md:px-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-center lg:items-start">
          {/* الجانب النصي: الهوية والإرث */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.7 }}
            className={`lg:col-span-5 space-y-6 ${
              isRtl ? 'text-center lg:text-right' : 'text-center lg:text-left'
            }`}
          >
            <div className="flex items-center justify-center lg:justify-start gap-3.5">
              <span aria-hidden="true" className="h-[1.5px] w-10 bg-amber-500/60" />
              <span
                className={`text-amber-400 text-[10px] font-bold uppercase ${
                  isRtl ? 'tracking-[0.14em]' : 'tracking-[0.35em]'
                }`}
              >
                {t?.excellence || 'EXCELLENCE'}
              </span>
            </div>

            <h2
              id="about-stats-heading"
              className={`text-white text-3xl sm:text-4xl md:text-5xl font-serif leading-tight font-light ${
                isRtl ? 'leading-[1.35]' : ''
              }`}
            >
              <span className="text-amber-400/90 italic block mb-2 text-lg md:text-2xl">
                {t?.statsLegacyTitle || 'Our Legacy,'}
              </span>
              {t?.statsLegacyNote || 'Building a legacy for generations.'}
            </h2>
          </motion.div>

          {/* الجانب العدّاد: الأرقام */}
          <dl className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-y-10 gap-x-8 md:gap-x-12">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className={`${
                  isRtl ? 'text-center sm:text-right' : 'text-center sm:text-left'
                } group cursor-default bg-[#0d0d0d]/70 border border-white/10 hover:border-amber-500/40 p-7 rounded-sm transition-colors duration-300`}
              >
                <dd className="text-white text-4xl sm:text-5xl md:text-6xl font-serif mb-3 group-hover:text-amber-400 transition-colors duration-300">
                  <Counter value={stat.number} />
                </dd>

                <dt
                  className={`text-gray-300 text-[10px] md:text-xs uppercase font-bold group-hover:text-white transition-colors duration-300 ${
                    isRtl ? 'tracking-[0.1em]' : 'tracking-[0.25em]'
                  }`}
                >
                  {stat.label}
                </dt>

                <div
                  aria-hidden="true"
                  className={`relative mt-5 h-[1.5px] w-10 bg-amber-500/50 overflow-hidden ${
                    isRtl ? 'mx-auto sm:mx-0' : 'mx-auto sm:mx-0'
                  } group-hover:w-20 transition-all duration-300`}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-400 to-transparent about-shimmer" />
                </div>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>

      <style>{`
        .about-stroke-text {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.8);
        }
        @keyframes aboutShimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .about-shimmer {
          animation: aboutShimmer 3s infinite;
        }
      `}</style>
    </section>
  );
};

export default AboutStats;